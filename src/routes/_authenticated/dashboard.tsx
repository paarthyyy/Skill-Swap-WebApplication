import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Coins, Handshake, LoaderCircle, MessageSquare, Sparkles, Star, TrendingUp } from "lucide-react";
import { activity, me, students } from "@/data/students";
import { Avatar, Card, PageHeader, SkillChip, StatCard, btn } from "@/components/ui-kit";
import { useAccount } from "@/hooks/use-account";
import { getTrialState } from "@/lib/trial";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => pageHead("Dashboard — Skill Swap", "Your saved profile, recommended students, recent activity, and free trial status."),
  component: Dashboard,
});

const icons = { match: Sparkles, credit: Coins, message: MessageSquare };

function Dashboard() {
  const { data, isLoading, error } = useAccount();
  const recs = [...students].sort((a, b) => b.match - a.match).slice(0, 4);

  if (isLoading) return <div className="grid min-h-80 place-items-center text-muted-foreground"><LoaderCircle className="size-6 animate-spin" /></div>;
  if (error || !data) return <Card className="mx-auto max-w-lg text-center">We couldn’t load your account. Please refresh to try again.</Card>;

  const { profile, subscription } = data;
  const trial = getTrialState(subscription.trial_ends_at);
  const firstName = (profile.full_name || "Student").split(" ")[0];

  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader title={`Welcome back, ${firstName} 👋`} subtitle="Here’s what’s happening with your skill swaps." action={<Link to="/subscription" className={btn.ghost}><CalendarDays className="size-4 text-primary" />{trial.isExpired ? "View Plus plan" : `${trial.daysRemaining} trial days left`}</Link>} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Coins} label="Skill Credits" value={me.credits} hint="+11 this week" />
        <StatCard icon={Handshake} label="Matches" value={me.matches} hint="3 new Sparks" />
        <StatCard icon={TrendingUp} label="Sessions taught" value={14} hint="Top 10% this month" />
        <StatCard icon={Star} label="Rating" value="4.9" hint="From 22 reviews" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="flex items-center gap-4"><Avatar name={profile.full_name || "Student"} size="lg" /><div className="min-w-0"><h2 className="truncate font-display text-lg font-semibold">{profile.full_name || "Your profile"}</h2><p className="text-sm text-muted-foreground">{profile.college || "Add your college"}</p></div></div>
          <p className="mt-4 text-sm text-muted-foreground">{profile.course || "Add your course"}</p>
          <p className="mb-2 mt-4 text-xs text-muted-foreground">Teaching</p>
          <div className="flex flex-wrap gap-1.5">{profile.teaches.length ? profile.teaches.map((skill) => <SkillChip key={skill}>{skill}</SkillChip>) : <span className="text-sm text-muted-foreground">Add your first teaching skill.</span>}</div>
          <p className="mb-2 mt-4 text-xs text-muted-foreground">Learning</p>
          <div className="flex flex-wrap gap-1.5">{profile.learns.length ? profile.learns.map((skill) => <SkillChip key={skill} tone="learn">{skill}</SkillChip>) : <span className="text-sm text-muted-foreground">Add a skill you want to learn.</span>}</div>
          <Link to="/profile" className="mt-5 flex items-center gap-1 text-sm font-medium text-primary hover:underline">Edit profile <ArrowRight className="size-4" /></Link>
        </Card>
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-semibold">Recommended students</h2><Link to="/sparks" className="text-sm text-primary hover:underline">See all</Link></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {recs.map((student) => (
              <Link key={student.id} to="/sparks" className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3 transition-colors hover:border-primary/50">
                <Avatar name={student.name} size="sm" />
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{student.name}</div><div className="truncate text-xs text-muted-foreground">Teaches {student.teaches[0]}</div></div>
                <span className="shrink-0 text-sm font-bold text-gradient">{student.match}%</span>
              </Link>
            ))}
          </div>
          <h2 className="mb-3 mt-6 font-display text-lg font-semibold">Recent activity</h2>
          <ul className="divide-y divide-border">
            {activity.map((item) => { const Icon = icons[item.kind]; return (
              <li key={item.id} className="flex items-center gap-3 py-3"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary"><Icon className="size-4" /></span><span className="min-w-0 flex-1 text-sm">{item.text}</span><span className="shrink-0 text-xs text-muted-foreground">{item.time}</span></li>
            ); })}
          </ul>
        </Card>
      </div>
    </div>
  );
}
