import { db } from "./db/index.ts";
import { users } from "./db/schema.ts";
import { eq } from "drizzle-orm";

const userEmail = "iguknow@gmail.com";

// Update user to pro_monthly
const result = await db
  .update(users)
  .set({
    planType: "pro_monthly",
    subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
  })
  .where(eq(users.email, userEmail))
  .returning();

console.log("Updated user:", result);
process.exit(0);
