import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownLeft, ArrowUpRight, Coins, Gift } from "lucide-react";
import { toast } from "sonner";
import { me, transactions } from "@/data/students";
import { Card, PageHeader, StatCard, btn } from "@/components/ui-kit";
import { cn } from "@/lib/utils";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/credits")({
  head: () => pageHead("Skill Credits — Skill Swap", "View your Skill Credit balance, earned credits, spending, and transaction history."),
  component: Credits,
});

function Credits() {
  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader title="Skill Credits" subtitle="Earn by teaching, spend by learning." action={<button className={btn.primary} onClick={() => toast.success("Invite link copied — earn 5 credits per friend!")}><Gift className="size-4" /> Invite & earn</button>} />
      <div className="grid gap-5 md:grid-cols-3">
        <Card className="relative overflow-hidden border-transparent bg-gradient-brand text-primary-foreground shadow-glow">
          <div className="flex items-center gap-2 text-sm opacity-90"><Coins className="size-4" /> Current balance</div>
          <div className="mt-3 font-display text-5xl font-bold">{me.credits}</div>
          <div className="mt-1 text-sm opacity-90">≈ {Math.floor(me.credits / 4)} learning sessions</div>
        </Card>
        <StatCard icon={ArrowDownLeft} label="Earned credits" value={<span className="text-success">+{me.earned}</span>} hint="Lifetime from teaching" />
        <StatCard icon={ArrowUpRight} label="Spent credits" value={<span className="text-electric">−{me.spent}</span>} hint="Lifetime on learning" />
      </div>
      <Card className="mt-6">
        <h2 className="mb-2 font-display text-lg font-semibold">Transaction history</h2>
        <ul className="divide-y divide-border">
          {transactions.map((t) => (
            <li key={t.id} className="flex items-center gap-3 py-4">
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", t.amount > 0 ? "bg-success/15 text-success" : "bg-electric/15 text-electric")}>{t.amount > 0 ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}</span>
              <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{t.label}</div><div className="text-xs text-muted-foreground">{t.date}</div></div>
              <span className={cn("shrink-0 font-display font-semibold", t.amount > 0 ? "text-success" : "text-electric")}>{t.amount > 0 ? "+" : "−"}{Math.abs(t.amount)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
