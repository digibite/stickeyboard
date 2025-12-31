import { db } from "./index";
import { users, boards, notes, featureFlags } from "./schema";
import { generateReferralCode } from "@/lib/utils";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create a demo user (you'll need to sign up first to get a real Clerk user ID)
  console.log(
    "Note: Create a user via sign-up first, then update this seed script with your user ID"
  );

  // Seed feature flags
  const flags = [
    {
      name: "ai_features",
      description: "AI-powered search and summaries",
      isEnabled: true,
      allowedPlans: ["pro_monthly", "pro_yearly", "lifetime"],
    },
    {
      name: "unlimited_boards",
      description: "Create unlimited boards",
      isEnabled: true,
      allowedPlans: ["pro_monthly", "pro_yearly", "lifetime"],
    },
    {
      name: "export_pdf",
      description: "Export boards as PDF",
      isEnabled: true,
      allowedPlans: ["pro_monthly", "pro_yearly", "lifetime"],
    },
    {
      name: "realtime_collaboration",
      description: "Real-time collaborative editing",
      isEnabled: true,
      allowedPlans: ["pro_monthly", "pro_yearly", "lifetime"],
    },
  ];

  for (const flag of flags) {
    await db.insert(featureFlags).values(flag).onConflictDoNothing();
  }

  console.log("✅ Feature flags seeded");

  // Example: If you have a user ID, you can seed sample boards
  // const userId = 'user_xxxxxxxxxxxxx' // Replace with real Clerk user ID
  //
  // const [board1] = await db.insert(boards).values({
  //   userId,
  //   title: 'Project Ideas',
  //   description: 'Brainstorming new features',
  //   emoji: '💡',
  // }).returning()
  //
  // await db.insert(notes).values([
  //   {
  //     boardId: board1.id,
  //     content: 'Add dark mode support',
  //     color: '#FEF08A',
  //     x: 50,
  //     y: 50,
  //   },
  //   {
  //     boardId: board1.id,
  //     content: 'Implement real-time collaboration',
  //     color: '#BFDBFE',
  //     x: 300,
  //     y: 50,
  //   },
  // ])

  console.log("✅ Database seeded successfully!");
}

seed()
  .catch((error) => {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });






