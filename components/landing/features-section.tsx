"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Palette,
  Users,
  Zap,
  Lock,
  Download,
  Brain,
  Smartphone,
  Cloud,
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Unlimited Customization",
    description:
      "Choose from beautiful color themes or create your own custom colors. Make every board uniquely yours.",
  },
  {
    icon: Users,
    title: "Real-time Collaboration",
    description:
      "Work together seamlessly. Share boards with your team and see changes in real-time.",
  },
  {
    icon: Brain,
    title: "AI-Powered Search",
    description:
      "Find anything instantly with smart search and AI summaries of your notes.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized for speed with instant autosave and offline support. Never lose your work.",
  },
  {
    icon: Download,
    title: "Export Anywhere",
    description:
      "Export your boards as PDF, PNG, or JSON. Your data is always accessible.",
  },
  {
    icon: Lock,
    title: "Private & Secure",
    description:
      "Bank-level encryption and GDPR compliance. Your data is safe with us.",
  },
  {
    icon: Smartphone,
    title: "Mobile Ready",
    description:
      "Access your boards from any device. Native mobile apps coming soon.",
  },
  {
    icon: Cloud,
    title: "Cloud Sync",
    description:
      "Your boards sync automatically across all devices. Work from anywhere.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
            Everything you need to stay organized
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features that help you and your team work better together
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-2 hover:border-primary transition-colors"
            >
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary mb-2" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}






