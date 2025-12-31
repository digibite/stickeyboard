import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Stickeyboard - Beautiful Sticky Notes for Modern Teams",
  description:
    "The most beautiful and powerful sticky notes app. Organize your thoughts, collaborate with your team, and boost productivity.",
  keywords: [
    "sticky notes",
    "productivity",
    "collaboration",
    "organization",
    "notes app",
  ],
  authors: [{ name: "Stickeyboard Team" }],
  openGraph: {
    title: "Stickeyboard - Beautiful Sticky Notes",
    description: "The most beautiful and powerful sticky notes app",
    type: "website",
    url: process.env.NEXT_PUBLIC_APP_URL,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stickeyboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stickeyboard - Beautiful Sticky Notes",
    description: "The most beautiful and powerful sticky notes app",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
            <Analytics />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}






