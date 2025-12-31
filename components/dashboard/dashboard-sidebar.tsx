"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  StickyNote,
  LayoutDashboard,
  Settings,
  CreditCard,
  Users,
} from "lucide-react";

const sidebarItems = [
  {
    title: "My Boards",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Shared with me",
    href: "/dashboard/shared",
    icon: Users,
  },
  {
    title: "Billing",
    href: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-muted/10 hidden md:block">
      <div className="sticky top-0 h-screen flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center space-x-2">
            <StickyNote className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Stickeyboard</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t">
          <div className="bg-muted rounded-lg p-4">
            <p className="text-sm font-medium mb-2">Upgrade to Pro</p>
            <p className="text-xs text-muted-foreground mb-3">
              Unlock unlimited boards and premium features
            </p>
            <Link
              href="/dashboard/billing"
              className="text-xs font-medium text-primary hover:underline"
            >
              View plans →
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
