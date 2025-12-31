import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
  typescript: true,
});

export const STRIPE_PLANS = {
  PRO_MONTHLY: {
    priceId: process.env.STRIPE_PRICE_ID_PRO_MONTHLY!,
    amount: 399, // $3.99
    interval: "month" as const,
  },
  PRO_YEARLY: {
    priceId: process.env.STRIPE_PRICE_ID_PRO_YEARLY!,
    amount: 3999, // $39.99
    interval: "year" as const,
  },
  LIFETIME: {
    priceId: process.env.STRIPE_PRICE_ID_LIFETIME!,
    amount: 4499, // $44.99
    interval: "one_time" as const,
  },
};
