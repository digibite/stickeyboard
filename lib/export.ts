import { Board, Note } from "@/db/schema";

// Export board as JSON
export function exportBoardAsJSON(board: Board, notes: Note[]) {
  const data = {
    board: {
      id: board.id,
      title: board.title,
      description: board.description,
      emoji: board.emoji,
      backgroundColor: board.backgroundColor,
      createdAt: board.createdAt,
      updatedAt: board.updatedAt,
    },
    notes: notes.map((note) => ({
      id: note.id,
      content: note.content,
      color: note.color,
      x: note.x,
      y: note.y,
      width: note.width,
      height: note.height,
      tags: note.tags,
      isPinned: note.isPinned,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    })),
    exportedAt: new Date().toISOString(),
    version: "1.0",
  };

  return JSON.stringify(data, null, 2);
}

// Generate download link for JSON export
export function downloadJSON(filename: string, data: string) {
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Export board as plain text
export function exportBoardAsText(board: Board, notes: Note[]) {
  let text = `${board.emoji} ${board.title}\n`;
  if (board.description) {
    text += `${board.description}\n`;
  }
  text += `\n${"=".repeat(50)}\n\n`;

  notes.forEach((note, index) => {
    text += `Note ${index + 1}${note.isPinned ? " 📌" : ""}\n`;
    text += `${note.content}\n`;
    if (note.tags && note.tags.length > 0) {
      text += `Tags: ${note.tags.join(", ")}\n`;
    }
    text += `\n`;
  });

  text += `\nExported at: ${new Date().toLocaleString()}\n`;

  return text;
}

// AI placeholder function for smart search and summaries
export async function aiSmartSearch(
  query: string,
  notes: Note[]
): Promise<Note[]> {
  // This is a placeholder. In production, integrate with OpenAI API
  // For now, use simple text matching
  const lowerQuery = query.toLowerCase();

  return notes.filter(
    (note) =>
      note.content.toLowerCase().includes(lowerQuery) ||
      note.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}

// AI placeholder for note summarization
export async function aiSummarizeNotes(notes: Note[]): Promise<string> {
  // This is a placeholder. In production, use OpenAI API
  // Example implementation:
  // const response = await openai.chat.completions.create({
  //   model: "gpt-4",
  //   messages: [
  //     { role: "system", content: "Summarize these sticky notes concisely." },
  //     { role: "user", content: notes.map(n => n.content).join('\n\n') }
  //   ],
  // })
  // return response.choices[0].message.content

  if (notes.length === 0) {
    return "No notes to summarize.";
  }

  const noteCount = notes.length;
  const totalWords = notes.reduce(
    (sum, note) => sum + note.content.split(/\s+/).length,
    0
  );

  return `Summary: ${noteCount} notes with approximately ${totalWords} words. AI summarization will be available when OpenAI API key is configured.`;
}






