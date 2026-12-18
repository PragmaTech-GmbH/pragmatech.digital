#!/bin/bash
# Based on https://github.com/anthropics/claude-code/blob/main/.devcontainer/init-firewall.sh
# Changes: allowlist for a Maven project, no open SSH port, no access to the host network,
# DNS only to the configured resolvers, IPv6 blocked.
set -euo pipefail
IFS=$'\n\t'

ALLOWED_DOMAINS=(
  api.anthropic.com
  repo.maven.apache.org
  repo1.maven.org
)

# Already active: change nothing, so a second run cannot open a gap
if iptables -S OUTPUT | grep -q "^-P OUTPUT DROP"; then
  echo "Firewall already active"
  exit 0
fi

# Fail closed: if a step fails, block all traffic
trap 'status=$?; if [ "$status" -ne 0 ]; then iptables -P INPUT DROP; iptables -P OUTPUT DROP; ip6tables -P INPUT DROP; ip6tables -P OUTPUT DROP; fi' EXIT

# Keep the internal Docker DNS rules across the flush
dockerDnsRules=$(iptables-save -t nat | grep "127\.0\.0\.11" || true)

iptables -F
iptables -X
iptables -t nat -F
iptables -t nat -X
iptables -t mangle -F
iptables -t mangle -X
ipset destroy allowed-domains 2>/dev/null || true

if [ -n "$dockerDnsRules" ]; then
  iptables -t nat -N DOCKER_OUTPUT 2>/dev/null || true
  iptables -t nat -N DOCKER_POSTROUTING 2>/dev/null || true
  echo "$dockerDnsRules" | xargs -L 1 iptables -t nat
fi

ipset create allowed-domains hash:net

# GitHub publishes its IP ranges
githubRanges=$(curl -sf https://api.github.com/meta)
while read -r cidr; do
  [[ "$cidr" =~ ^[0-9.]+/[0-9]+$ ]] || { echo "ERROR: invalid range $cidr"; exit 1; }
  ipset add -exist allowed-domains "$cidr"
done < <(echo "$githubRanges" | jq -r '(.web + .api + .git)[] | select(contains(":") | not)' | aggregate -q)

for domain in "${ALLOWED_DOMAINS[@]}"; do
  addresses=$(dig +noall +answer A "$domain" | awk '$4 == "A" {print $5}')
  [ -n "$addresses" ] || { echo "ERROR: cannot resolve $domain"; exit 1; }
  while read -r address; do
    ipset add -exist allowed-domains "$address"
  done <<< "$addresses"
  echo "Allowed: $domain"
done

# Localhost and DNS to the configured resolvers only
iptables -A INPUT -i lo -j ACCEPT
iptables -A OUTPUT -o lo -j ACCEPT
for resolver in $(awk '$1 == "nameserver" && $2 !~ /:/ {print $2}' /etc/resolv.conf); do
  iptables -A OUTPUT -d "$resolver" -p udp --dport 53 -j ACCEPT
  iptables -A OUTPUT -d "$resolver" -p tcp --dport 53 -j ACCEPT
done

iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A OUTPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A OUTPUT -m set --match-set allowed-domains dst -j ACCEPT
iptables -A OUTPUT -j REJECT --reject-with icmp-admin-prohibited

iptables -P INPUT DROP
iptables -P FORWARD DROP
iptables -P OUTPUT DROP

# No IPv6 way around the allowlist
ip6tables -P INPUT DROP
ip6tables -P FORWARD DROP
ip6tables -P OUTPUT DROP
ip6tables -A INPUT -i lo -j ACCEPT
ip6tables -A OUTPUT -o lo -j ACCEPT

if curl -s --connect-timeout 5 https://example.com >/dev/null; then
  echo "ERROR: example.com is reachable, the firewall does not work"
  exit 1
fi
echo "Firewall active"
