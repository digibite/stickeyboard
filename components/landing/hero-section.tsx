"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-purple-950/20 dark:via-blue-950/20 dark:to-pink-950/20" />

      {/* Floating sticky notes animation */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-yellow-200 rounded-lg shadow-lg opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-40 h-40 bg-pink-200 rounded-lg shadow-lg opacity-20"
          animate={{
            y: [0, -30, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-36 h-36 bg-blue-200 rounded-lg shadow-lg opacity-20"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 3, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border bg-background/60 backdrop-blur px-4 py-1.5 text-sm">
              <Sparkles className="mr-2 h-4 w-4 text-yellow-500" />
              <span className="font-medium">New: AI-powered smart search</span>
            </div>

            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Beautiful sticky notes
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                for modern teams
              </span>
            </h1>

            <p className="mb-8 text-lg text-muted-foreground sm:text-xl md:text-2xl">
              Organize your thoughts, collaborate in real-time, and boost
              productivity
              <br className="hidden sm:block" />
              with the most beautiful sticky notes app ever built.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="text-base">
                <Link href="/sign-up">
                  Start for free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base">
                <Link href="/#pricing">View pricing</Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Free plan available • No credit card required • Cancel anytime
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}






