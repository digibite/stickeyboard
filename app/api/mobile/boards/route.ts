import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { boards } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

// GET all boards for authenticated user
export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userBoards = await db
      .select()
      .from(boards)
      .where(eq(boards.userId, userId))
      .orderBy(desc(boards.updatedAt));

    return NextResponse.json({ boards: userBoards });
  } catch (error) {
    console.error("Get boards API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST create a new board
export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, description, emoji, backgroundColor } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const [board] = await db
      .insert(boards)
      .values({
        userId,
        title,
        description,
        emoji: emoji || "📝",
        backgroundColor: backgroundColor || "#ffffff",
      })
      .returning();

    return NextResponse.json({ board }, { status: 201 });
  } catch (error) {
    console.error("Create board API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}






