"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { boards, notes } from "@/db/schema";
import { getCurrentUser, checkSubscriptionStatus } from "@/lib/auth";
import { eq, and, desc } from "drizzle-orm";
import { generateShareToken } from "@/lib/utils";

export async function createBoard(data: {
  title: string;
  description?: string;
  emoji?: string;
}) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Check board limit for free users
    const subscription = await checkSubscriptionStatus();
    if (!subscription.hasActiveSubscription) {
      const userBoards = await db
        .select()
        .from(boards)
        .where(eq(boards.userId, user.id));

      if (userBoards.length >= 3) {
        return {
          success: false,
          error:
            "Free plan limited to 3 boards. Upgrade to Pro for unlimited boards.",
        };
      }
    }

    const [board] = await db
      .insert(boards)
      .values({
        userId: user.id,
        title: data.title,
        description: data.description,
        emoji: data.emoji || "📝",
      })
      .returning();

    revalidatePath("/dashboard");
    return { success: true, board };
  } catch (error) {
    console.error("Create board error:", error);
    return { success: false, error: "Failed to create board" };
  }
}

export async function updateBoard(
  boardId: string,
  data: Partial<{
    title: string;
    description: string;
    emoji: string;
    backgroundColor: string;
    isPublic: boolean;
  }>
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const [board] = await db
      .update(boards)
      .set({ ...data, updatedAt: new Date() })
      .where(and(eq(boards.id, boardId), eq(boards.userId, user.id)))
      .returning();

    if (!board) {
      return { success: false, error: "Board not found" };
    }

    revalidatePath("/dashboard");
    revalidatePath(`/board/${boardId}`);
    return { success: true, board };
  } catch (error) {
    console.error("Update board error:", error);
    return { success: false, error: "Failed to update board" };
  }
}

export async function deleteBoard(boardId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    await db
      .delete(boards)
      .where(and(eq(boards.id, boardId), eq(boards.userId, user.id)));

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Delete board error:", error);
    return { success: false, error: "Failed to delete board" };
  }
}

export async function generateBoardShareLink(boardId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const shareToken = generateShareToken();

    const [board] = await db
      .update(boards)
      .set({ shareToken, isPublic: true, updatedAt: new Date() })
      .where(and(eq(boards.id, boardId), eq(boards.userId, user.id)))
      .returning();

    if (!board) {
      return { success: false, error: "Board not found" };
    }

    const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL}/board/share/${shareToken}`;

    revalidatePath(`/board/${boardId}`);
    return { success: true, shareUrl, board };
  } catch (error) {
    console.error("Generate share link error:", error);
    return { success: false, error: "Failed to generate share link" };
  }
}

export async function getBoardWithNotes(boardId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const [board] = await db
      .select()
      .from(boards)
      .where(and(eq(boards.id, boardId), eq(boards.userId, user.id)))
      .limit(1);

    if (!board) {
      return { success: false, error: "Board not found" };
    }

    const boardNotes = await db
      .select()
      .from(notes)
      .where(eq(notes.boardId, boardId))
      .orderBy(desc(notes.updatedAt));

    return { success: true, board, notes: boardNotes };
  } catch (error) {
    console.error("Get board error:", error);
    return { success: false, error: "Failed to get board" };
  }
}
