import { getCurrentUser } from "@/lib/auth";
import { db } from "@/db";
import { boards } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { BoardGrid } from "@/components/dashboard/board-grid";
import { CreateBoardDialog } from "@/components/dashboard/create-board-dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const userBoards = await db
    .select()
    .from(boards)
    .where(eq(boards.userId, user.id))
    .orderBy(desc(boards.updatedAt));

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Boards</h1>
          <p className="text-muted-foreground">
            {userBoards.length} {userBoards.length === 1 ? "board" : "boards"}
          </p>
        </div>
        <CreateBoardDialog>
          <Button size="lg">
            <Plus className="mr-2 h-5 w-5" />
            New Board
          </Button>
        </CreateBoardDialog>
      </div>

      <BoardGrid boards={userBoards} />
    </div>
  );
}






