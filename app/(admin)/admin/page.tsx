import { db } from "@/db";
import { users, boards, notes, usageMetrics } from "@/db/schema";
import { sql } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UsersIcon, LayoutDashboard, FileText, TrendingUp } from "lucide-react";
import { AdminUserTable } from "@/components/admin/admin-user-table";
import { AdminRevenueChart } from "@/components/admin/admin-revenue-chart";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // Get stats
  const [totalUsers] = await db
    .select({ count: sql<number>`count(*)` })
    .from(users);
  const [totalBoards] = await db
    .select({ count: sql<number>`count(*)` })
    .from(boards);
  const [totalNotes] = await db
    .select({ count: sql<number>`count(*)` })
    .from(notes);

  const [proUsers] = await db
    .select({ count: sql<number>`count(*)` })
    .from(users)
    .where(sql`plan_type != 'free'`);

  const allUsers = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      planType: users.planType,
      isLifetime: users.isLifetime,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(sql`created_at DESC`)
    .limit(100);

  const stats = [
    {
      title: "Total Users",
      value: totalUsers?.count || 0,
      icon: UsersIcon,
      change: "+12.5%",
    },
    {
      title: "Pro Users",
      value: proUsers?.count || 0,
      icon: TrendingUp,
      change: "+8.3%",
    },
    {
      title: "Total Boards",
      value: totalBoards?.count || 0,
      icon: LayoutDashboard,
      change: "+23.1%",
    },
    {
      title: "Total Notes",
      value: totalNotes?.count || 0,
      icon: FileText,
      change: "+45.2%",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of users, revenue, and platform metrics
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <AdminRevenueChart />

      <Card>
        <CardHeader>
          <CardTitle>Recent Users</CardTitle>
        </CardHeader>
        <CardContent>
          <AdminUserTable users={allUsers} />
        </CardContent>
      </Card>
    </div>
  );
}






