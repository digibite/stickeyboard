"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for personal use",
    features: [
      "Up to 3 boards",
      "Unlimited sticky notes",
      "Basic color themes",
      "Browser extension",
      "Basic search",
      "Export to JSON",
      "Community support",
    ],
    cta: "Get Started",
    href: "/sign-up",
    featured: false,
  },
  {
    name: "Pro Monthly",
    price: "$3.99",
    period: "per month",
    description: "For professionals and teams",
    features: [
      "Unlimited boards",
      "All color themes + custom colors",
      "Advanced search & filters",
      "Unlimited collaborators",
      "Real-time collaboration",
      "API access",
      "Export PDF, PNG, JSON",
      "Advanced templates",
      "Priority support",
      "AI-powered features",
    ],
    cta: "Start Monthly",
    href: "/sign-up?plan=pro_monthly",
    featured: false,
  },
  {
    name: "Pro Yearly",
    price: "$39.99",
    period: "per year",
    badge: "Save 17%",
    description: "Best value for teams",
    features: [
      "Everything in Pro Monthly",
      "2 months free",
      "Unlimited boards",
      "All color themes + custom colors",
      "Advanced search & filters",
      "Real-time collaboration",
      "API access",
      "Export PDF, PNG, JSON",
      "Priority support",
      "AI-powered features",
    ],
    cta: "Start Yearly",
    href: "/sign-up?plan=pro_yearly",
    featured: true,
  },
  {
    name: "Lifetime",
    price: "$44.99",
    period: "one-time",
    badge: "Founders Edition",
    description: "Pay once, use forever",
    features: [
      "All Pro features",
      "Lifetime access",
      "Future updates included",
      "Priority support",
      "Early access to new features",
      "Founder badge",
      "Limited availability",
    ],
    cta: "Claim Lifetime Deal",
    href: "/sign-up?plan=lifetime",
    featured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that's right for you. Upgrade, downgrade, or cancel
            anytime.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative flex flex-col ${
                plan.featured
                  ? "border-primary border-2 shadow-xl scale-105"
                  : ""
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-0 right-0 mx-auto w-fit">
                  <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    Most Popular
                  </Badge>
                </div>
              )}
              {plan.badge && (
                <div className="absolute -top-4 left-0 right-0 mx-auto w-fit">
                  <Badge variant="secondary">{plan.badge}</Badge>
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">
                  {plan.description}
                </CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">
                    /{plan.period}
                  </span>
                </div>
                {plan.yearlyPrice && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {plan.yearlyPrice}
                  </p>
                )}
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.featured ? "default" : "outline"}
                  size="lg"
                  asChild
                >
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          All plans include 14-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
}
