FROM eclipse-temurin:25-jdk

RUN apt-get update && apt-get install -y --no-install-recommends \
      aggregate curl dnsutils git iproute2 ipset iptables jq sudo unzip \
  && apt-get clean && rm -rf /var/lib/apt/lists/*

# Non-root user. It can run the firewall script as root, and nothing else.
RUN useradd --create-home --shell /bin/bash agent \
  && echo "agent ALL=(root) NOPASSWD: /usr/local/bin/init-firewall.sh" > /etc/sudoers.d/agent-firewall \
  && chmod 0440 /etc/sudoers.d/agent-firewall

COPY --chmod=0755 init-firewall.sh /usr/local/bin/init-firewall.sh

USER agent
RUN curl -fsSL https://claude.ai/install.sh | bash
ENV PATH="/home/agent/.local/bin:${PATH}"
