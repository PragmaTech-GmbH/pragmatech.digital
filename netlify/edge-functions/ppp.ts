// Purchase Power Parity (PPP) endpoint for course landing pages.
// Runs only for GET /api/ppp (see `config` below). Resolves the visitor country from
// Netlify's geolocation, maps it to a discount tier and returns the coupon code for
// that tier. Coupon codes come from env vars and never live in this public repo.
import type { Config, Context } from "@netlify/edge-functions";
import { COUNTRY_TIERS } from "../shared/ppp-country-tiers.ts";

// The `Netlify` global is provided by the edge runtime; this declaration keeps the
// file type-checkable and runnable (Node unit tests stub `globalThis.Netlify`).
declare const Netlify: { env: { get(name: string): string | undefined } };

type Tier = 1 | 2 | 3 | 4;

type TierPricing = {
  discountPercentage: number;
  couponEnvVar: string | null;
};

// All percentages are off the list price, because CopeCart applies one coupon per checkout.
export const TIERS: Readonly<Record<Tier, TierPricing>> = {
  1: { discountPercentage: 0, couponEnvVar: null },
  2: { discountPercentage: 30, couponEnvVar: "PPP_COUPON_TIER_2" },
  3: { discountPercentage: 50, couponEnvVar: "PPP_COUPON_TIER_3" },
  4: { discountPercentage: 70, couponEnvVar: "PPP_COUPON_TIER_4" },
};

// Webinar attendee gift 2026-12-17: 30 % off the base price on top of Purchase Power Parity,
// from 15:45 UTC on the webinar day until 18 Dec 16:45 UTC (16:00 UTC start, deal opens 15:45 UTC for a prod check).
// CopeCart applies one coupon per checkout, so every tier needs its own combined coupon
// (PPP and gift multiplied): 1 - (1 - PPP) * (1 - 0.30). The coupons and env vars are the
// ones from the Black Friday 2026 campaign and must be valid inside this window in CopeCart.
// Remove this block after the campaign.
export const WEBINAR_GIFT = {
  name: "webinar-gift-2026-12-17",
  startsAt: "2026-12-17T15:45:00Z",
  endsAt: "2026-12-18T16:45:00Z",
  discountPercentage: 30,
} as const;

export const WEBINAR_GIFT_TIERS: Readonly<Record<Tier, TierPricing>> = {
  1: { discountPercentage: 30, couponEnvVar: "BLACK_FRIDAY_COUPON_TIER_1" },
  2: { discountPercentage: 51, couponEnvVar: "BLACK_FRIDAY_COUPON_TIER_2" },
  3: { discountPercentage: 65, couponEnvVar: "BLACK_FRIDAY_COUPON_TIER_3" },
  4: { discountPercentage: 79, couponEnvVar: "BLACK_FRIDAY_COUPON_TIER_4" },
};

const COUNTRY_CODE_PATTERN = /^[A-Z]{2}$/;

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex",
};

function countryNameFor(countryCode: string): string {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(countryCode) ?? countryCode;
  } catch {
    return countryCode;
  }
}

export function handlePppRequest(request: Request, context: Context): Response {
  if (request.method !== "GET") {
    return new Response(null, { status: 405, headers: { Allow: "GET" } });
  }

  const requestUrl = new URL(request.url);
  const warnings: string[] = [];

  let country = (context.geo?.country?.code ?? "").toUpperCase();
  let countryName = context.geo?.country?.name ?? "";
  let overridden = false;

  // `?country=xx` override for QA. Free outside production; in production it needs
  // `?token=` matching PPP_TEST_TOKEN so the coupon codes cannot be enumerated.
  const requestedCountry = (requestUrl.searchParams.get("country") ?? "").toUpperCase();
  if (requestedCountry) {
    const deployContext = context.deploy?.context ?? Netlify.env.get("CONTEXT");
    const isProduction = deployContext === "production";
    const testToken = Netlify.env.get("PPP_TEST_TOKEN");
    const overrideAllowed = !isProduction || (!!testToken && requestUrl.searchParams.get("token") === testToken);

    if (!overrideAllowed) {
      warnings.push("country override ignored");
    } else {
      if (COUNTRY_CODE_PATTERN.test(requestedCountry)) {
        country = requestedCountry;
        countryName = countryNameFor(requestedCountry);
        overridden = true;
      } else {
        warnings.push("country override invalid");
      }
    }
  }

  // `?now=<ISO date>` simulates the clock for QA, guarded like the country override.
  let currentTime = Date.now();
  const requestedNow = requestUrl.searchParams.get("now");
  if (requestedNow) {
    const deployContext = context.deploy?.context ?? Netlify.env.get("CONTEXT");
    const testToken = Netlify.env.get("PPP_TEST_TOKEN");
    const nowOverrideAllowed =
      deployContext !== "production" || (!!testToken && requestUrl.searchParams.get("token") === testToken);
    const requestedTime = Date.parse(requestedNow);
    if (!nowOverrideAllowed) {
      warnings.push("now override ignored");
    } else if (Number.isNaN(requestedTime)) {
      warnings.push("now override invalid");
    } else {
      currentTime = requestedTime;
    }
  }

  const pppTier: Tier = COUNTRY_TIERS[country] ?? 1;
  const pricing = TIERS[pppTier];

  // Never fail the page: a missing coupon env var degrades to the full price.
  let selectedTier: Tier = 1;
  let discountPercentage = 0;
  let couponCode: string | null = null;
  if (pricing.couponEnvVar) {
    const configuredCoupon = Netlify.env.get(pricing.couponEnvVar)?.trim();
    if (configuredCoupon) {
      selectedTier = pppTier;
      discountPercentage = pricing.discountPercentage;
      couponCode = configuredCoupon;
    } else {
      warnings.push(`${pricing.couponEnvVar} not set`);
    }
  }

  // Webinar gift window: the combined coupon of the visitor's tier replaces the PPP coupon.
  // A missing env var ends the campaign for that visitor, who keeps the PPP offer.
  let campaign: { name: string; endsAt: string } | null = null;
  const pppDiscountPercentage = discountPercentage;
  const isInsideWindow = currentTime >= Date.parse(WEBINAR_GIFT.startsAt) && currentTime <= Date.parse(WEBINAR_GIFT.endsAt);
  if (isInsideWindow) {
    const webinarGiftPricing = WEBINAR_GIFT_TIERS[selectedTier];
    const webinarGiftCoupon = Netlify.env.get(webinarGiftPricing.couponEnvVar ?? "")?.trim();
    if (!webinarGiftCoupon) {
      warnings.push(`${webinarGiftPricing.couponEnvVar} not set`);
    } else {
      campaign = { name: WEBINAR_GIFT.name, endsAt: WEBINAR_GIFT.endsAt };
      discountPercentage = webinarGiftPricing.discountPercentage;
      couponCode = webinarGiftCoupon;
    }
  }

  const responseBody = {
    country,
    countryName,
    tier: selectedTier,
    discountPercentage,
    pppDiscountPercentage,
    couponCode,
    campaign,
    overridden,
    warnings,
  };

  return new Response(JSON.stringify(responseBody), { status: 200, headers: JSON_HEADERS });
}

export default function handler(request: Request, context: Context): Response {
  return handlePppRequest(request, context);
}

export const config: Config = { path: "/api/ppp" };
