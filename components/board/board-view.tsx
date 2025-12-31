"use client";

import { useState } from "react";
import { Board, Note } from "@/db/schema";
import { BoardToolbar } from "@/components/board/board-toolbar";
import { BoardCanvas } from "@/components/board/board-canvas";

interface BoardViewProps {
  initialBoard: Board;
  initialNotes: Note[];
}

export function BoardView({ initialBoard, initialNotes }: BoardViewProps) {
  const [board, setBoard] = useState(initialBoard);

  const handleBoardUpdate = (updatedBoard: Board) => {
    setBoard(updatedBoard);
  };

  return (
    <div className="flex flex-col h-screen">
      <BoardToolbar 
        board={board} 
        notes={initialNotes}
        onBoardUpdate={handleBoardUpdate} 
      />
      <BoardCanvas 
        board={board} 
        initialNotes={initialNotes} 
      />
    </div>
  );
}

