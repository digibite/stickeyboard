"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { notes, boards } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { eq, and } from "drizzle-orm";

export async function createNote(data: {
  boardId: string;
  content: string;
  color?: string;
  x?: number;
  y?: number;
}) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Verify board ownership
    const [board] = await db
      .select()
      .from(boards)
      .where(and(eq(boards.id, data.boardId), eq(boards.userId, user.id)))
      .limit(1);

    if (!board) {
      return { success: false, error: "Board not found" };
    }

    const [note] = await db
      .insert(notes)
      .values({
        boardId: data.boardId,
        content: data.content,
        color: data.color || "#FEF08A",
        x: Math.floor(data.x || 0),
        y: Math.floor(data.y || 0),
        width: 200,
        height: 200,
        tags: [],
        isPinned: false,
      })
      .returning();

    revalidatePath(`/board/${data.boardId}`);
    return { success: true, note };
  } catch (error) {
    console.error("Create note error:", error);
    console.error("Error details:", JSON.stringify(error, null, 2));
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create note",
    };
  }
}

export async function updateNote(
  noteId: string,
  data: Partial<{
    content: string;
    color: string;
    x: number;
    y: number;
    width: number;
    height: number;
    tags: string[];
    isPinned: boolean;
  }>
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Get note to verify board ownership
    const [existingNote] = await db
      .select()
      .from(notes)
      .where(eq(notes.id, noteId))
      .limit(1);

    if (!existingNote) {
      return { success: false, error: "Note not found" };
    }

    const [board] = await db
      .select()
      .from(boards)
      .where(
        and(eq(boards.id, existingNote.boardId), eq(boards.userId, user.id))
      )
      .limit(1);

    if (!board) {
      return { success: false, error: "Unauthorized" };
    }

    const [note] = await db
      .update(notes)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(notes.id, noteId))
      .returning();

    revalidatePath(`/board/${existingNote.boardId}`);
    return { success: true, note };
  } catch (error) {
    console.error("Update note error:", error);
    return { success: false, error: "Failed to update note" };
  }
}

export async function deleteNote(noteId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Get note to verify board ownership
    const [existingNote] = await db
      .select()
      .from(notes)
      .where(eq(notes.id, noteId))
      .limit(1);

    if (!existingNote) {
      return { success: false, error: "Note not found" };
    }

    const [board] = await db
      .select()
      .from(boards)
      .where(
        and(eq(boards.id, existingNote.boardId), eq(boards.userId, user.id))
      )
      .limit(1);

    if (!board) {
      return { success: false, error: "Unauthorized" };
    }

    await db.delete(notes).where(eq(notes.id, noteId));

    revalidatePath(`/board/${existingNote.boardId}`);
    return { success: true };
  } catch (error) {
    console.error("Delete note error:", error);
    return { success: false, error: "Failed to delete note" };
  }
}

export async function updateNotePosition(noteId: string, x: number, y: number) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const [note] = await db
      .update(notes)
      .set({ x, y, updatedAt: new Date() })
      .where(eq(notes.id, noteId))
      .returning();

    return { success: true, note };
  } catch (error) {
    console.error("Update note position error:", error);
    return { success: false, error: "Failed to update note position" };
  }
}
