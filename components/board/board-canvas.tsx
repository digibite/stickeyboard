"use client";

import { useState, useCallback, useMemo } from "react";
import { Board, Note } from "@/db/schema";
import { StickyNote } from "@/components/board/sticky-note";
import { createNote } from "@/actions/notes";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface BoardCanvasProps {
  board: Board;
  initialNotes: Note[];
}

// Helper to determine if a color is dark
function isDarkColor(color: string): boolean {
  // Remove # if present
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

export function BoardCanvas({ board, initialNotes }: BoardCanvasProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [isCreating, setIsCreating] = useState(false);

  // Determine grid dot color based on background
  const gridPattern = useMemo(() => {
    const bgColor = board.backgroundColor || "#ffffff";
    const dotColor = isDarkColor(bgColor) ? "#ffffff15" : "#00000010";
    return `radial-gradient(circle, ${dotColor} 1px, transparent 1px)`;
  }, [board.backgroundColor]);

  const handleAddNote = useCallback(async () => {
    setIsCreating(true);
    try {
      const result = await createNote({
        boardId: board.id,
        content: "New note",
        x: Math.floor(Math.random() * 400),
        y: Math.floor(Math.random() * 300),
      });

      if (result.success && result.note) {
        setNotes((prev) => [...prev, result.note!]);
        toast.success("Note created");
      } else {
        toast.error(result.error || "Failed to create note");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsCreating(false);
    }
  }, [board.id]);

  const handleNoteUpdate = useCallback((updatedNote: Note) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note))
    );
  }, []);

  const handleNoteDelete = useCallback((noteId: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== noteId));
  }, []);

  // Determine text color for empty state based on background
  const isDark = useMemo(
    () => isDarkColor(board.backgroundColor || "#ffffff"),
    [board.backgroundColor]
  );

  return (
    <div
      className="flex-1 relative overflow-auto"
      style={{
        backgroundColor: board.backgroundColor || "#ffffff",
        backgroundImage: gridPattern,
        backgroundSize: "20px 20px",
      }}
    >
      {/* Add note button */}
      <div className="absolute top-4 left-4 z-10">
        <Button onClick={handleAddNote} disabled={isCreating}>
          <Plus className="mr-2 h-4 w-4" />
          Add Note
        </Button>
      </div>

      {/* Notes canvas */}
      <div className="absolute inset-0 p-4">
        {notes.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 
                className="text-xl font-semibold mb-2"
                style={{ color: isDark ? "#ffffff" : undefined }}
              >
                No notes yet
              </h3>
              <p 
                className="mb-4"
                style={{ color: isDark ? "#ffffffaa" : "hsl(var(--muted-foreground))" }}
              >
                Click &quot;Add Note&quot; to create your first sticky note
              </p>
            </div>
          </div>
        )}

        {notes.map((note) => (
          <StickyNote
            key={note.id}
            note={note}
            onUpdate={handleNoteUpdate}
            onDelete={handleNoteDelete}
          />
        ))}
      </div>
    </div>
  );
}
