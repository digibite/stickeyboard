import { getBoardWithNotes } from "@/actions/boards";
import { BoardView } from "@/components/board/board-view";
import { redirect } from "next/navigation";

interface BoardPageProps {
  params: Promise<{ id: string }>;
}

export default async function BoardPage({ params }: BoardPageProps) {
  const { id } = await params;
  const result = await getBoardWithNotes(id);

  if (!result.success || !result.board) {
    redirect("/dashboard");
  }

  return (
    <BoardView 
      initialBoard={result.board} 
      initialNotes={result.notes || []} 
    />
  );
}
