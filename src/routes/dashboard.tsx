import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Coins, Handshake, MessageSquare, Sparkles, Star, TrendingUp } from "lucide-react";
import { activity, me, students } from "@/data/students";
import { Avatar, Card, PageHeader, SkillChip, StatCard } from "@/components/ui-kit";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Skill Swap" }, { name: "description", content: "Your Skill Swap overview." }] }),
  component: Dashboard,
});

const icons = { match: Sparkles, credit: Coins, message: MessageSquare };

function Dashboard() {
  const recs = [...students].sort((a, b) => b.match - a.match).slice(0, 4);
  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader title={`Welcome back, ${me.name.split(" ")[0]} 👋`} subtitle="Here's what's happening with your skill swaps." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Coins} label="Skill Credits" value={me.credits} hint="+11 this week" />
        <StatCard icon={Handshake} label="Matches" value={me.matches} hint="3 new Sparks" />
        <StatCard icon={TrendingUp} label="Sessions taught" value={14} hint="Top 10% this month" />
        <StatCard icon={Star} label="Rating" value="4.9" hint="From 22 reviews" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="flex items-center gap-4"><Avatar name={me.name} size="lg" /><div className="min-w-0"><h2 className="truncate font-display text-lg font-semibold">{me.name}</h2><p className="text-sm text-muted-foreground">{me.college}</p></div></div>
          <p className="mt-4 text-sm text-muted-foreground">{me.course}</p>
          <p className="mt-4 mb-2 text-xs text-muted-foreground">Teaching</p>
          <div className="flex flex-wrap gap-1.5">{me.teaches.map((s) => <SkillChip key={s}>{s}</SkillChip>)}</div>
          <p className="mt-4 mb-2 text-xs text-muted-foreground">Learning</p>
          <div className="flex flex-wrap gap-1.5">{me.learns.map((s) => <SkillChip key={s} tone="learn">{s}</SkillChip>)}</div>
          <Link to="/profile" className="mt-5 flex items-center gap-1 text-sm font-medium text-primary hover:underline">View profile <ArrowRight className="size-4" /></Link>
        </Card>
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-semibold">Recommended students</h2><Link to="/sparks" className="text-sm text-primary hover:underline">See all</Link></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {recs.map((s) => (
              <Link key={s.id} to="/sparks" className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3 transition-colors hover:border-primary/50">
                <Avatar name={s.name} size="sm" />
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{s.name}</div><div className="truncate text-xs text-muted-foreground">Teaches {s.teaches[0]}</div></div>
                <span className="shrink-0 text-sm font-bold text-gradient">{s.match}%</span>
              </Link>
            ))}
          </div>
          <h2 className="mt-6 mb-3 font-display text-lg font-semibold">Recent activity</h2>
          <ul className="divide-y divide-border">
            {activity.map((a) => { const I = icons[a.kind]; return (
              <li key={a.id} className="flex items-center gap-3 py-3"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary"><I className="size-4" /></span><span className="min-w-0 flex-1 text-sm">{a.text}</span><span className="shrink-0 text-xs text-muted-foreground">{a.time}</span></li>
            ); })}
          </ul>
        </Card>
      </div>
    </div>
  );
}
