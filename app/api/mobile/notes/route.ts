import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { notes, boards } from "@/db/schema";
import { eq, and } from "drizzle-orm";

// POST create a new note
export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { boardId, content, color, x, y, width, height } = body;

    if (!boardId || !content) {
      return NextResponse.json(
        { error: "boardId and content are required" },
        { status: 400 }
      );
    }

    // Verify board ownership
    const [board] = await db
      .select()
      .from(boards)
      .where(and(eq(boards.id, boardId), eq(boards.userId, userId)))
      .limit(1);

    if (!board) {
      return NextResponse.json({ error: "Board not found" }, { status: 404 });
    }

    const [note] = await db
      .insert(notes)
      .values({
        boardId,
        content,
        color: color || "#FEF08A",
        x: x || 0,
        y: y || 0,
        width: width || 200,
        height: height || 200,
      })
      .returning();

    return NextResponse.json({ note }, { status: 201 });
  } catch (error) {
    console.error("Create note API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}






