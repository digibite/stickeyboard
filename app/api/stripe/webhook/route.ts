import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { db } from "@/db";
import { users, stripeEvents } from "@/db/schema";
import { eq } from "drizzle-orm";
import Stripe from "stripe";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    console.log("✅ Webhook received:", event.type);
  } catch (err) {
    console.error("❌ Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Store event for audit trail
  await db.insert(stripeEvents).values({
    id: event.id,
    type: event.type,
    data: event.data as any,
    processed: false,
  });

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;

        console.log("💳 Checkout completed:", {
          userId,
          customerId: session.customer,
          mode: session.mode,
          plan: session.metadata?.plan,
        });

        if (!userId) {
          console.error("❌ No userId in session metadata");
          break;
        }

        if (session.mode === "subscription") {
          // Handle subscription
          const subscriptionId = session.subscription as string;
          const subscription = await stripe.subscriptions.retrieve(
            subscriptionId
          );

          const result = await db
            .update(users)
            .set({
              stripeCustomerId: session.customer as string,
              stripeSubscriptionId: subscriptionId,
              planType: session.metadata?.plan as any,
              subscriptionEndDate: new Date(
                subscription.current_period_end * 1000
              ),
            })
            .where(eq(users.id, userId))
            .returning();

          console.log(
            "✅ Updated user subscription:",
            result[0]?.email,
            "to",
            session.metadata?.plan
          );
        } else {
          // Handle lifetime payment
          const result = await db
            .update(users)
            .set({
              planType: "lifetime",
              isLifetime: true,
            })
            .where(eq(users.id, userId))
            .returning();

          console.log("✅ Updated user to lifetime:", result[0]?.email);
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        const [user] = await db
          .select()
          .from(users)
          .where(eq(users.stripeCustomerId, customerId))
          .limit(1);

        if (user) {
          await db
            .update(users)
            .set({
              subscriptionEndDate: new Date(
                subscription.current_period_end * 1000
              ),
            })
            .where(eq(users.id, user.id));
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        const [user] = await db
          .select()
          .from(users)
          .where(eq(users.stripeCustomerId, customerId))
          .limit(1);

        if (user) {
          await db
            .update(users)
            .set({
              planType: "free",
              stripeSubscriptionId: null,
              subscriptionEndDate: null,
            })
            .where(eq(users.id, user.id));
        }
        break;
      }

      case "invoice.payment_failed": {
        // Handle failed payment - could send email notification
        const invoice = event.data.object as Stripe.Invoice;
        console.log("Payment failed for invoice:", invoice.id);
        break;
      }
    }

    // Mark event as processed
    await db
      .update(stripeEvents)
      .set({ processed: true })
      .where(eq(stripeEvents.id, event.id));

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
