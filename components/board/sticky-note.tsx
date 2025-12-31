"use client";

import { useState, useRef, useEffect } from "react";
import { Note } from "@/db/schema";
import { updateNote, updateNotePosition, deleteNote } from "@/actions/notes";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Pin, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface StickyNoteProps {
  note: Note;
  onUpdate: (note: Note) => void;
  onDelete: (noteId: string) => void;
}

const COLORS = [
  "#FEF08A", // yellow
  "#FED7AA", // orange
  "#FCA5A5", // red
  "#F9A8D4", // pink
  "#DDD6FE", // purple
  "#BFDBFE", // blue
  "#BBF7D0", // green
];

export function StickyNote({ note, onUpdate, onDelete }: StickyNoteProps) {
  const [content, setContent] = useState(note.content);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: note.x, y: note.y });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const noteRef = useRef<HTMLDivElement>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout>();

  // Auto-save content
  useEffect(() => {
    if (content !== note.content) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(async () => {
        const result = await updateNote(note.id, { content });
        if (result.success && result.note) {
          onUpdate(result.note);
        }
      }, 1000);
    }

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [content, note.content, note.id, onUpdate]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).tagName === "TEXTAREA") return;

    setIsDragging(true);
    const rect = noteRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && noteRef.current) {
      const parent = noteRef.current.parentElement;
      if (!parent) return;

      const newX =
        e.clientX - parent.getBoundingClientRect().left - dragOffset.x;
      const newY =
        e.clientY - parent.getBoundingClientRect().top - dragOffset.y;

      setPosition({ x: Math.max(0, newX), y: Math.max(0, newY) });
    }
  };

  const handleMouseUp = async () => {
    if (isDragging) {
      setIsDragging(false);
      await updateNotePosition(note.id, position.x, position.y);
    }
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, position]);

  const handleColorChange = async (color: string) => {
    const result = await updateNote(note.id, { color });
    if (result.success && result.note) {
      onUpdate(result.note);
      toast.success("Color updated");
    }
  };

  const handleDelete = async () => {
    const result = await deleteNote(note.id);
    if (result.success) {
      onDelete(note.id);
      toast.success("Note deleted");
    } else {
      toast.error(result.error || "Failed to delete note");
    }
  };

  const handlePin = async () => {
    const result = await updateNote(note.id, { isPinned: !note.isPinned });
    if (result.success && result.note) {
      onUpdate(result.note);
      toast.success(note.isPinned ? "Unpinned" : "Pinned");
    }
  };

  return (
    <div
      ref={noteRef}
      className="sticky-note absolute cursor-move rounded-lg p-4 shadow-lg"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${note.width}px`,
        height: `${note.height}px`,
        backgroundColor: note.color,
        cursor: isDragging ? "grabbing" : "grab",
        zIndex: isDragging ? 50 : note.isPinned ? 20 : 10,
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="flex items-start justify-between mb-2">
        {note.isPinned && <Pin className="h-4 w-4 text-muted-foreground" />}
        <div className="ml-auto flex items-center space-x-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreVertical className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handlePin}>
                <Pin className="mr-2 h-4 w-4" />
                {note.isPinned ? "Unpin" : "Pin"}
              </DropdownMenuItem>
              <div className="px-2 py-1.5 text-sm font-semibold">Colors</div>
              <div className="flex gap-1 p-2">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleColorChange(color)}
                    className="w-6 h-6 rounded-full border-2 hover:scale-110 transition-transform"
                    style={{
                      backgroundColor: color,
                      borderColor:
                        color === note.color ? "#000" : "transparent",
                    }}
                  />
                ))}
              </div>
              <DropdownMenuItem
                onClick={handleDelete}
                className="text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type something..."
        className="w-full h-[calc(100%-2rem)] resize-none border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        style={{ color: "#1a1a1a" }}
        onMouseDown={(e) => e.stopPropagation()}
      />
    </div>
  );
}






