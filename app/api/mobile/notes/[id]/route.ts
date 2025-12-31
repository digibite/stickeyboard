import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { notes, boards } from "@/db/schema";
import { eq, and } from "drizzle-orm";

// PUT update note
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { content, color, x, y, width, height, tags, isPinned } = body;

    // Get note to verify board ownership
    const [existingNote] = await db
      .select()
      .from(notes)
      .where(eq(notes.id, id))
      .limit(1);

    if (!existingNote) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    const [board] = await db
      .select()
      .from(boards)
      .where(
        and(eq(boards.id, existingNote.boardId), eq(boards.userId, userId))
      )
      .limit(1);

    if (!board) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [note] = await db
      .update(notes)
      .set({
        content,
        color,
        x,
        y,
        width,
        height,
        tags,
        isPinned,
        updatedAt: new Date(),
      })
      .where(eq(notes.id, id))
      .returning();

    return NextResponse.json({ note });
  } catch (error) {
    console.error("Update note API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// DELETE note
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    // Get note to verify board ownership
    const [existingNote] = await db
      .select()
      .from(notes)
      .where(eq(notes.id, id))
      .limit(1);

    if (!existingNote) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    const [board] = await db
      .select()
      .from(boards)
      .where(
        and(eq(boards.id, existingNote.boardId), eq(boards.userId, userId))
      )
      .limit(1);

    if (!board) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db.delete(notes).where(eq(notes.id, id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete note API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
