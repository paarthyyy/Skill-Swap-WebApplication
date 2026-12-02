import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, Crown, LoaderCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Card, PageHeader, btn } from "@/components/ui-kit";
import { useAccount } from "@/hooks/use-account";
import { getTrialState, TRIAL_LENGTH_DAYS } from "@/lib/trial";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/subscription")({
  head: () => pageHead("Your free trial and Plus plan — Skill Swap", "Track your 7-day Skill Swap trial and preview the Plus subscription."),
  component: SubscriptionPage,
});

const plusFeatures = ["Unlimited skill discovery", "Sparks and student matching", "Messages with swap partners", "Full Skill Credits history"];

function SubscriptionPage() {
  const { data, isLoading, error } = useAccount();

  if (isLoading) return <div className="grid min-h-80 place-items-center text-muted-foreground"><LoaderCircle className="size-6 animate-spin" /></div>;
  if (error || !data) return <Card className="mx-auto max-w-lg text-center">We couldn’t load your plan. Please refresh to try again.</Card>;

  const trial = getTrialState(data.subscription.trial_ends_at);
  const isTrialing = data.subscription.status === "trialing" && !trial.isExpired;

  return (
    <div>
      <PageHeader title="Your membership" subtitle="Start free, then keep swapping with Plus when you’re ready." />
      <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <Card className="relative overflow-hidden p-7">
          <div className="absolute right-0 top-0 size-40 rounded-full bg-lavender/60 blur-3xl" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-electric/10 px-3 py-1 text-xs font-semibold text-electric"><Sparkles className="size-3.5" />{isTrialing ? "FREE TRIAL ACTIVE" : trial.isExpired ? "TRIAL ENDED" : data.subscription.status.toUpperCase()}</span>
              <span className="text-sm text-muted-foreground">Current plan: {data.subscription.plan === "free_trial" ? "Free trial" : "Plus"}</span>
            </div>
            <h2 className="mt-6 font-serif text-4xl">{isTrialing ? `${trial.daysRemaining} ${trial.daysRemaining === 1 ? "day" : "days"} left to explore.` : trial.isExpired ? "Your 7-day trial has ended." : "Your Plus membership"}</h2>
            <p className="mt-3 max-w-lg text-muted-foreground">{isTrialing ? `Your trial ends on ${trial.endDate}. You can use all student features during the trial.` : "Preview the Plus plan below. This demo does not collect payments."}</p>
            <div className="mt-7">
              <div className="flex justify-between text-xs text-muted-foreground"><span>{TRIAL_LENGTH_DAYS}-day free trial</span><span>{trial.endDate}</span></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${trial.progress}%` }} /></div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="size-4 text-primary" /> Trial started {new Date(data.subscription.trial_started_at).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}</div>
          </div>
        </Card>

        <Card className="border-primary/30 bg-lavender/35 p-7">
          <div className="flex items-start justify-between">
            <div><span className="eyebrow">After your trial</span><h2 className="mt-2 flex items-center gap-2 font-serif text-4xl"><Crown className="size-7 text-primary" /> Skill Swap Plus</h2></div>
            <span className="rounded-full border border-primary/20 bg-card px-3 py-1 text-xs font-medium">DEMO</span>
          </div>
          <div className="mt-5"><span className="font-display text-4xl font-bold">₹99</span><span className="text-muted-foreground"> / month</span></div>
          <ul className="mt-6 space-y-3">{plusFeatures.map((feature) => <li key={feature} className="flex items-center gap-3 text-sm"><span className="grid size-5 place-items-center rounded-full bg-electric/15 text-electric"><Check className="size-3" /></span>{feature}</li>)}</ul>
          <button className={`${btn.primary} mt-7 w-full`} onClick={() => toast.info("Plus is a demo plan for now — no payment has been taken.")}>Choose Plus <ArrowRight className="size-4" /></button>
          <p className="mt-3 text-center text-xs text-muted-foreground">Demo subscription screen. No payment will be collected.</p>
        </Card>
      </div>
      <Card className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div><h2 className="font-display text-lg font-semibold">Make your trial count</h2><p className="mt-1 text-sm text-muted-foreground">Complete your teaching and learning skills to find better Sparks.</p></div>
        <Link to="/profile" className={btn.ghost}>Complete my profile <ArrowRight className="size-4" /></Link>
      </Card>
    </div>
  );
}
