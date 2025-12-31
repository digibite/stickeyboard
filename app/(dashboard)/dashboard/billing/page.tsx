import { getCurrentUser, checkSubscriptionStatus } from "@/lib/auth";
import { redirect } from "next/navigation";
import { BillingPlans } from "@/components/billing/billing-plans";
import { BillingInfo } from "@/components/billing/billing-info";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default async function BillingPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const subscription = await checkSubscriptionStatus();

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Billing & Subscription
        </h1>
        <p className="text-muted-foreground">
          Manage your subscription and billing information
        </p>
      </div>

      <div className="grid gap-6 mb-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Current Plan</CardTitle>
                <CardDescription>Your active subscription</CardDescription>
              </div>
              <Badge
                variant={
                  subscription.hasActiveSubscription ? "default" : "secondary"
                }
              >
                {subscription.planType === "free" && "Free Plan"}
                {subscription.planType === "pro_monthly" && "Pro Monthly"}
                {subscription.planType === "pro_yearly" && "Pro Yearly"}
                {subscription.isLifetime && "Lifetime ⭐"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status:</span>
                <span className="font-medium">
                  {subscription.hasActiveSubscription ? "Active" : "Free"}
                </span>
              </div>
              {user.subscriptionEndDate && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Renews on:</span>
                  <span className="font-medium">
                    {formatDate(user.subscriptionEndDate)}
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {subscription.hasActiveSubscription && !subscription.isLifetime && (
          <BillingInfo />
        )}
      </div>

      {!subscription.hasActiveSubscription && (
        <>
          <h2 className="text-2xl font-bold mb-6">Upgrade Your Plan</h2>
          <BillingPlans />
        </>
      )}
    </div>
  );
}






