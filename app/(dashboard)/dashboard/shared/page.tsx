import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

export default async function SharedPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/sign-in");
  }

  // TODO: Implement fetching shared boards from database
  // const sharedBoards = await getSharedBoards(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Shared with me</h1>
        <p className="text-muted-foreground mt-2">
          Boards that other users have shared with you
        </p>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <div className="flex items-center justify-center min-h-[400px]">
          <Card className="max-w-md">
            <CardContent className="pt-6 text-center">
              <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                No shared boards yet
              </h3>
              <p className="text-sm text-muted-foreground">
                When someone shares a board with you, it will appear here.
              </p>
            </CardContent>
          </Card>
        </div>
      </Suspense>
    </div>
  );
}






