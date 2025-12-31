import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET subscription status
export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [user] = await db
      .select({
        planType: users.planType,
        isLifetime: users.isLifetime,
        subscriptionEndDate: users.subscriptionEndDate,
      })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const isPro =
      user.planType === "pro_monthly" || user.planType === "pro_yearly";
    const isLifetime = user.isLifetime || false;

    return NextResponse.json({
      planType: user.planType,
      isPro,
      isLifetime,
      hasActiveSubscription: isPro || isLifetime,
      subscriptionEndDate: user.subscriptionEndDate,
    });
  } catch (error) {
    console.error("Subscription API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}






