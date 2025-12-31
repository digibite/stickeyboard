import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { boards, notes } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { exportBoardAsJSON, exportBoardAsText } from "@/lib/export";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ boardId: string }> }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { boardId } = await params;
    const searchParams = req.nextUrl.searchParams;
    const format = searchParams.get("format") || "json";

    // Get board
    const [board] = await db
      .select()
      .from(boards)
      .where(and(eq(boards.id, boardId), eq(boards.userId, userId)))
      .limit(1);

    if (!board) {
      return NextResponse.json({ error: "Board not found" }, { status: 404 });
    }

    // Get notes
    const boardNotes = await db
      .select()
      .from(notes)
      .where(eq(notes.boardId, boardId));

    if (format === "json") {
      const data = exportBoardAsJSON(board, boardNotes);
      return new NextResponse(data, {
        headers: {
          "Content-Type": "application/json",
          "Content-Disposition": `attachment; filename="${board.title}.json"`,
        },
      });
    } else if (format === "text") {
      const data = exportBoardAsText(board, boardNotes);
      return new NextResponse(data, {
        headers: {
          "Content-Type": "text/plain",
          "Content-Disposition": `attachment; filename="${board.title}.txt"`,
        },
      });
    }

    return NextResponse.json({ error: "Invalid format" }, { status: 400 });
  } catch (error) {
    console.error("Export API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
