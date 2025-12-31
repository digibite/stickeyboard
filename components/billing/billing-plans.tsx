"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

const plans = [
  {
    id: "pro_monthly",
    name: "Pro Monthly",
    price: "$3.99",
    period: "per month",
    features: [
      "Unlimited boards",
      "All color themes",
      "Advanced search",
      "Real-time collaboration",
      "Export PDF, PNG, JSON",
      "Priority support",
      "AI features",
    ],
  },
  {
    id: "pro_yearly",
    name: "Pro Yearly",
    price: "$39.99",
    period: "per year",
    badge: "Save 17%",
    features: [
      "Everything in Pro Monthly",
      "2 months free",
      "Priority support",
      "Early access to features",
    ],
    featured: true,
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "$44.99",
    period: "one-time",
    badge: "Founders Edition",
    features: [
      "All Pro features",
      "Lifetime access",
      "Future updates included",
      "Founder badge",
      "Priority support",
    ],
  },
];

export function BillingPlans() {
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  const handleSubscribe = async (planId: string) => {
    setLoading(planId);
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error(data.error || "Failed to create checkout session");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          className={plan.featured ? "border-primary border-2 shadow-lg" : ""}
        >
          {plan.badge && (
            <div className="absolute -top-3 left-0 right-0 mx-auto w-fit">
              <Badge>{plan.badge}</Badge>
            </div>
          )}
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <CardDescription>
              <span className="text-3xl font-bold">{plan.price}</span>
              <span className="text-muted-foreground ml-2">/{plan.period}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={() => handleSubscribe(plan.id)}
              disabled={loading === plan.id}
              variant={plan.featured ? "default" : "outline"}
            >
              {loading === plan.id ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Subscribe Now"
              )}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
