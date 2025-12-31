"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AdminRevenueChart() {
  // In a real app, this would fetch actual revenue data
  const mockRevenue = [
    { month: "Jan", revenue: 1250 },
    { month: "Feb", revenue: 1890 },
    { month: "Mar", revenue: 2340 },
    { month: "Apr", revenue: 2980 },
    { month: "May", revenue: 3450 },
    { month: "Jun", revenue: 4230 },
  ];

  const totalRevenue = mockRevenue.reduce((sum, item) => sum + item.revenue, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
        <CardDescription>Monthly recurring revenue</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold mb-4">
          ${(totalRevenue / 100).toFixed(2)}
        </div>
        <div className="space-y-2">
          {mockRevenue.map((item) => (
            <div key={item.month} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {item.month}
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(item.revenue / 5000) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium w-16 text-right">
                  ${(item.revenue / 100).toFixed(0)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}






