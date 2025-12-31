"use client";

import Link from "next/link";
import { useState } from "react";
import { Board, Note } from "@/db/schema";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Download,
  Share2,
  Settings,
  Palette,
  Check,
  Copy,
  FileJson,
  FileText,
  Globe,
  Lock,
  Eye,
  Pencil,
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { updateBoard, generateBoardShareLink } from "@/actions/boards";

interface BoardToolbarProps {
  board: Board;
  notes?: Note[];
  onBoardUpdate?: (board: Board) => void;
}

// 14 board background colors - 7 masculine, 7 feminine
const BOARD_COLORS = [
  // Bold & Masculine tones
  { color: "#1a1a2e", name: "Midnight", category: "bold" },
  { color: "#16213e", name: "Deep Navy", category: "bold" },
  { color: "#0f3460", name: "Ocean Blue", category: "bold" },
  { color: "#1b4332", name: "Forest", category: "bold" },
  { color: "#2d3436", name: "Charcoal", category: "bold" },
  { color: "#3d405b", name: "Slate", category: "bold" },
  { color: "#4a5568", name: "Steel", category: "bold" },
  // Soft & Feminine tones
  { color: "#fce4ec", name: "Blush", category: "soft" },
  { color: "#f3e5f5", name: "Lavender", category: "soft" },
  { color: "#e8f5e9", name: "Mint", category: "soft" },
  { color: "#fff8e1", name: "Cream", category: "soft" },
  { color: "#e0f7fa", name: "Aqua", category: "soft" },
  { color: "#fce4d6", name: "Peach", category: "soft" },
  { color: "#ffffff", name: "White", category: "soft" },
];

export function BoardToolbar({ board: initialBoard, notes = [], onBoardUpdate }: BoardToolbarProps) {
  const [board, setBoard] = useState(initialBoard);
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [accessLevel, setAccessLevel] = useState<"viewer" | "editor">("viewer");
  const [isCopied, setIsCopied] = useState(false);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState({
    title: board.title,
    description: board.description || "",
    emoji: board.emoji || "📝",
  });

  // Handle color change
  const handleColorChange = async (color: string) => {
    setIsUpdating(true);
    try {
      const result = await updateBoard(board.id, { backgroundColor: color });
      if (result.success && result.board) {
        setBoard(result.board);
        onBoardUpdate?.(result.board);
        toast.success("Board color updated");
        setIsColorPickerOpen(false);
      } else {
        toast.error(result.error || "Failed to update color");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle share link generation
  const handleGenerateShareLink = async () => {
    setIsUpdating(true);
    try {
      const result = await generateBoardShareLink(board.id);
      if (result.success && result.shareUrl) {
        setShareUrl(result.shareUrl);
        if (result.board) {
          setBoard(result.board);
          onBoardUpdate?.(result.board);
        }
        toast.success("Share link generated");
      } else {
        toast.error(result.error || "Failed to generate share link");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle copy share link
  const handleCopyShareLink = async () => {
    if (!shareUrl) return;
    try {
      const urlWithAccess = `${shareUrl}?access=${accessLevel}`;
      await navigator.clipboard.writeText(urlWithAccess);
      setIsCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  // Handle toggle public/private
  const handleTogglePublic = async (isPublic: boolean) => {
    setIsUpdating(true);
    try {
      const result = await updateBoard(board.id, { isPublic });
      if (result.success && result.board) {
        setBoard(result.board);
        onBoardUpdate?.(result.board);
        toast.success(isPublic ? "Board is now public" : "Board is now private");
      } else {
        toast.error(result.error || "Failed to update visibility");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle export
  const handleExport = async (format: "json" | "text") => {
    try {
      const response = await fetch(`/api/export/${board.id}?format=${format}`);
      if (!response.ok) throw new Error("Export failed");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${board.title}.${format === "json" ? "json" : "txt"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success(`Board exported as ${format.toUpperCase()}`);
    } catch {
      toast.error("Failed to export board");
    }
  };

  // Handle settings save
  const handleSaveSettings = async () => {
    setIsUpdating(true);
    try {
      const result = await updateBoard(board.id, {
        title: settingsForm.title,
        description: settingsForm.description,
        emoji: settingsForm.emoji,
      });
      if (result.success && result.board) {
        setBoard(result.board);
        onBoardUpdate?.(result.board);
        toast.success("Board settings saved");
        setIsSettingsDialogOpen(false);
      } else {
        toast.error(result.error || "Failed to save settings");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsUpdating(false);
    }
  };

  // Common emoji options
  const emojiOptions = ["📝", "💡", "🎯", "🚀", "💼", "📚", "🎨", "💻", "🏠", "❤️", "⭐", "🔥"];

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-14 items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{board.emoji}</span>
            <h1 className="text-lg font-semibold">{board.title}</h1>
            {board.isPublic && (
              <span className="flex items-center text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                <Globe className="h-3 w-3 mr-1" />
                Public
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Color Picker */}
          <Popover open={isColorPickerOpen} onOpenChange={setIsColorPickerOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" title="Board color">
                <Palette className="h-5 w-5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-72" align="end">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Bold Colors</h4>
                  <div className="grid grid-cols-7 gap-2">
                    {BOARD_COLORS.filter((c) => c.category === "bold").map((colorOption) => (
                      <button
                        key={colorOption.color}
                        className="relative w-8 h-8 rounded-lg border-2 transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        style={{
                          backgroundColor: colorOption.color,
                          borderColor:
                            board.backgroundColor === colorOption.color
                              ? "hsl(var(--primary))"
                              : "transparent",
                        }}
                        onClick={() => handleColorChange(colorOption.color)}
                        disabled={isUpdating}
                        title={colorOption.name}
                      >
                        {board.backgroundColor === colorOption.color && (
                          <Check className="absolute inset-0 m-auto h-4 w-4 text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2">Soft Colors</h4>
                  <div className="grid grid-cols-7 gap-2">
                    {BOARD_COLORS.filter((c) => c.category === "soft").map((colorOption) => (
                      <button
                        key={colorOption.color}
                        className="relative w-8 h-8 rounded-lg border-2 transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        style={{
                          backgroundColor: colorOption.color,
                          borderColor:
                            board.backgroundColor === colorOption.color
                              ? "hsl(var(--primary))"
                              : "transparent",
                        }}
                        onClick={() => handleColorChange(colorOption.color)}
                        disabled={isUpdating}
                        title={colorOption.name}
                      >
                        {board.backgroundColor === colorOption.color && (
                          <Check className="absolute inset-0 m-auto h-4 w-4 text-gray-600" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Share Button */}
          <Button
            variant="ghost"
            size="icon"
            title="Share board"
            onClick={() => setIsShareDialogOpen(true)}
          >
            <Share2 className="h-5 w-5" />
          </Button>

          {/* Export Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" title="Export board">
                <Download className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Export Board</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleExport("json")}>
                <FileJson className="mr-2 h-4 w-4" />
                Export as JSON
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("text")}>
                <FileText className="mr-2 h-4 w-4" />
                Export as Text
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Settings Button */}
          <Button
            variant="ghost"
            size="icon"
            title="Board settings"
            onClick={() => {
              setSettingsForm({
                title: board.title,
                description: board.description || "",
                emoji: board.emoji || "📝",
              });
              setIsSettingsDialogOpen(true);
            }}
          >
            <Settings className="h-5 w-5" />
          </Button>

          <ThemeToggle />
          <UserButton />
        </div>
      </div>

      {/* Share Dialog */}
      <Dialog open={isShareDialogOpen} onOpenChange={setIsShareDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Share Board
            </DialogTitle>
            <DialogDescription>
              Share this board with others via a public link.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Visibility Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {board.isPublic ? (
                  <Globe className="h-4 w-4 text-green-500" />
                ) : (
                  <Lock className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-sm font-medium">
                  {board.isPublic ? "Public" : "Private"}
                </span>
              </div>
              <Switch
                checked={board.isPublic}
                onCheckedChange={handleTogglePublic}
                disabled={isUpdating}
              />
            </div>

            {/* Access Level */}
            <div className="space-y-2">
              <Label htmlFor="access-level">Access Level</Label>
              <Select
                value={accessLevel}
                onValueChange={(value: "viewer" | "editor") => setAccessLevel(value)}
              >
                <SelectTrigger id="access-level">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="viewer">
                    <div className="flex items-center">
                      <Eye className="mr-2 h-4 w-4" />
                      View only
                    </div>
                  </SelectItem>
                  <SelectItem value="editor">
                    <div className="flex items-center">
                      <Pencil className="mr-2 h-4 w-4" />
                      Can edit
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                {accessLevel === "viewer"
                  ? "Anyone with the link can view this board"
                  : "Anyone with the link can edit this board"}
              </p>
            </div>

            {/* Share Link */}
            {shareUrl || board.shareToken ? (
              <div className="space-y-2">
                <Label>Share Link</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    readOnly
                    value={`${shareUrl || `${window.location.origin}/board/share/${board.shareToken}`}?access=${accessLevel}`}
                    className="font-mono text-xs"
                  />
                  <Button size="icon" variant="outline" onClick={handleCopyShareLink}>
                    {isCopied ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                onClick={handleGenerateShareLink}
                disabled={isUpdating}
                className="w-full"
              >
                Generate Share Link
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Board Settings
            </DialogTitle>
            <DialogDescription>
              Customize your board&apos;s appearance and details.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Emoji Picker */}
            <div className="space-y-2">
              <Label>Board Icon</Label>
              <div className="flex flex-wrap gap-2">
                {emojiOptions.map((emoji) => (
                  <button
                    key={emoji}
                    className={`w-10 h-10 text-xl rounded-lg border-2 transition-all hover:scale-110 ${
                      settingsForm.emoji === emoji
                        ? "border-primary bg-primary/10"
                        : "border-transparent hover:border-muted-foreground/30"
                    }`}
                    onClick={() => setSettingsForm({ ...settingsForm, emoji })}
                    type="button"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="board-title">Board Title</Label>
              <Input
                id="board-title"
                value={settingsForm.title}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, title: e.target.value })
                }
                placeholder="Enter board title"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="board-description">Description (optional)</Label>
              <Textarea
                id="board-description"
                value={settingsForm.description}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, description: e.target.value })
                }
                placeholder="What is this board for?"
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsSettingsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveSettings} disabled={isUpdating}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}
