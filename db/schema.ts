import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";
import { createId } from "@paralleldrive/cuid2";

// Enums
export const planTypeEnum = pgEnum("plan_type", [
  "free",
  "pro_monthly",
  "pro_yearly",
  "lifetime",
]);
export const roleEnum = pgEnum("role", ["owner", "editor", "viewer"]);

// Users table (synced from Clerk)
export const users = pgTable("users", {
  id: text("id").primaryKey(), // Clerk user ID
  email: text("email").notNull().unique(),
  name: text("name"),
  imageUrl: text("image_url"),
  planType: planTypeEnum("plan_type").default("free").notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  subscriptionEndDate: timestamp("subscription_end_date"),
  isLifetime: boolean("is_lifetime").default(false),
  referralCode: text("referral_code").unique(),
  referredBy: text("referred_by"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Boards table
export const boards = pgTable("boards", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  emoji: text("emoji").default("📝"),
  backgroundColor: text("background_color").default("#ffffff"),
  isPublic: boolean("is_public").default(false),
  shareToken: text("share_token").unique(),
  position: integer("position").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Notes table
export const notes = pgTable("notes", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  boardId: text("board_id")
    .notNull()
    .references(() => boards.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  color: text("color").default("#FEF08A"), // yellow-200
  x: integer("x").default(0),
  y: integer("y").default(0),
  width: integer("width").default(200),
  height: integer("height").default(200),
  tags: text("tags").array().default([]),
  isPinned: boolean("is_pinned").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Board collaborators
export const boardCollaborators = pgTable("board_collaborators", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  boardId: text("board_id")
    .notNull()
    .references(() => boards.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  role: roleEnum("role").default("viewer").notNull(),
  invitedBy: text("invited_by").notNull(),
  acceptedAt: timestamp("accepted_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Board invitations
export const boardInvitations = pgTable("board_invitations", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  boardId: text("board_id")
    .notNull()
    .references(() => boards.id, { onDelete: "cascade" }),
  email: text("email").notNull(),
  role: roleEnum("role").default("viewer").notNull(),
  token: text("token").notNull().unique(),
  invitedBy: text("invited_by").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  acceptedAt: timestamp("accepted_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Analytics/Usage tracking
export const usageMetrics = pgTable("usage_metrics", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  boardCount: integer("board_count").default(0),
  noteCount: integer("note_count").default(0),
  collaboratorCount: integer("collaborator_count").default(0),
  lastActive: timestamp("last_active").defaultNow(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Feature flags
export const featureFlags = pgTable("feature_flags", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
  isEnabled: boolean("is_enabled").default(false),
  allowedPlans: text("allowed_plans")
    .array()
    .default(["free", "pro_monthly", "pro_yearly", "lifetime"]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Referrals
export const referrals = pgTable("referrals", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  referrerId: text("referrer_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  referredEmail: text("referred_email").notNull(),
  referredUserId: text("referred_user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  isConverted: boolean("is_converted").default(false),
  convertedAt: timestamp("converted_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Email logs
export const emailLogs = pgTable("email_logs", {
  id: text("id")
    .$defaultFn(() => createId())
    .primaryKey(),
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  email: text("email").notNull(),
  type: text("type").notNull(), // welcome, payment_success, trial_ending, invite
  status: text("status").notNull(), // sent, failed
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Stripe events (for audit trail)
export const stripeEvents = pgTable("stripe_events", {
  id: text("id").primaryKey(), // Stripe event ID
  type: text("type").notNull(),
  data: jsonb("data").notNull(),
  processed: boolean("processed").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Export types for use in the app
export type User = typeof users.$inferSelect;
export type Board = typeof boards.$inferSelect;
export type Note = typeof notes.$inferSelect;
export type BoardCollaborator = typeof boardCollaborators.$inferSelect;
export type BoardInvitation = typeof boardInvitations.$inferSelect;
export type UsageMetric = typeof usageMetrics.$inferSelect;
export type FeatureFlag = typeof featureFlags.$inferSelect;
export type Referral = typeof referrals.$inferSelect;
export type EmailLog = typeof emailLogs.$inferSelect;
export type StripeEvent = typeof stripeEvents.$inferSelect;






