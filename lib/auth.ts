import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getCurrentUser() {
  const { userId } = await auth();
  if (!userId) return null;

  let clerkUser;
  try {
    clerkUser = await currentUser();
  } catch (error) {
    console.error("Error fetching current user from Clerk:", error);
    return null;
  }

  if (!clerkUser) return null;

  // Check if user exists in our database
  let dbUser;
  try {
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    // If not, create the user
    if (!existingUser) {
      const [newUser] = await db
        .insert(users)
        .values({
          id: userId,
          email: clerkUser.emailAddresses[0]?.emailAddress || "",
          name:
            `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() ||
            null,
          imageUrl: clerkUser.imageUrl,
        })
        .returning();

      dbUser = newUser;
    } else {
      dbUser = existingUser;
    }
  } catch (error) {
    console.error("Error accessing database:", error);
    return null;
  }

  return dbUser;
}

export async function checkSubscriptionStatus() {
  try {
    const user = await getCurrentUser();
    if (!user)
      return { isPro: false, isLifetime: false, planType: "free" as const };

    const isPro =
      user.planType === "pro_monthly" || user.planType === "pro_yearly";
    const isLifetime = user.isLifetime || false;

    return {
      isPro,
      isLifetime,
      planType: user.planType,
      hasActiveSubscription: isPro || isLifetime,
    };
  } catch (error) {
    console.error("Error checking subscription status:", error);
    return { isPro: false, isLifetime: false, planType: "free" as const };
  }
}

export async function canAccessFeature(featureName: string) {
  const user = await getCurrentUser();
  if (!user) return false;

  const subscription = await checkSubscriptionStatus();

  // Define feature gates
  const proFeatures = [
    "unlimited_boards",
    "custom_colors",
    "advanced_search",
    "collaborators",
    "export_pdf",
    "export_png",
    "ai_features",
    "api_access",
  ];

  if (proFeatures.includes(featureName)) {
    return subscription.hasActiveSubscription;
  }

  return true; // Free features
}
