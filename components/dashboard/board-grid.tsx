"use client";

import Link from "next/link";
import { Board } from "@/db/schema";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { MoreVertical, Trash2, Share2, ExternalLink } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface BoardGridProps {
  boards: Board[];
}

export function BoardGrid({ boards }: BoardGridProps) {
  if (boards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold mb-2">No boards yet</h3>
        <p className="text-muted-foreground mb-6">
          Create your first board to get started
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {boards.map((board) => (
        <Card
          key={board.id}
          className="group hover:border-primary transition-colors"
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2 flex-1">
                <span className="text-2xl">{board.emoji}</span>
                <div className="flex-1 min-w-0">
                  <CardTitle className="truncate">{board.title}</CardTitle>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Open in new tab
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <CardDescription className="line-clamp-2">
              {board.description || "No description"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Updated {formatDate(board.updatedAt)}</span>
              {board.isPublic && <Badge variant="secondary">Public</Badge>}
            </div>
            <Link
              href={`/board/${board.id}`}
              className="mt-4 inline-block w-full"
            >
              <Button className="w-full" variant="outline">
                Open Board
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}






