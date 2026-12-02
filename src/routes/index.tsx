import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Handshake, Sparkles, UserPen, Code2, Palette, Music, Languages, Calculator, Dumbbell } from "lucide-react";
import { Card, btn } from "@/components/ui-kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Skill Swap — Everyone has something to teach", "Exchange skills with fellow college students, starting with a 7-day free trial."),
  component: Landing,
});

const steps = [
  { icon: UserPen, title: "Build your profile", text: "List the skills you can teach and the ones you want to learn." },
  { icon: Sparkles, title: "Get Sparks", text: "We match you with students whose skills complement yours." },
  { icon: Handshake, title: "Swap & earn credits", text: "Teach a session to earn credits, spend them to learn anything." },
];
const featured = [
  { icon: Code2, name: "Web Development", count: 128 },
  { icon: Palette, name: "UI/UX Design", count: 86 },
  { icon: Music, name: "Guitar & Music", count: 64 },
  { icon: Languages, name: "Languages", count: 97 },
  { icon: Calculator, name: "Mathematics", count: 73 },
  { icon: Dumbbell, name: "Fitness", count: 41 },
];

function Landing() {
  return (
    <div className="space-y-24 pb-10">
      <section className="animate-in fade-in slide-in-from-bottom-4 pt-10 text-center duration-700 sm:pt-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"><Sparkles className="size-3" /> 2,400+ students swapping skills</span>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-5xl font-bold leading-tight tracking-tight sm:text-7xl">Everyone has something <span className="text-gradient">to teach.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">Skill Swap connects college students to trade knowledge one-on-one. Teach what you're great at, learn what you're curious about — no money, just credits and community.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/auth" search={{ redirect: "/dashboard" }} className={btn.primary}>Get Started <ArrowRight className="size-4" /></Link>
          <Link to="/discover" className={btn.ghost}><Compass className="size-4" /> Explore Skills</Link>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">7-day free trial · No card required · Then Plus at ₹99/month</p>
      </section>

      <section>
        <h2 data-reveal className="text-center font-serif text-4xl sm:text-5xl">How it works</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Card key={s.title} className="hover-lift p-7">
              <div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-gradient-brand shadow-glow"><s.icon className="size-5 text-primary-foreground" /></span><span className="font-display text-4xl font-bold text-muted/80">0{i + 1}</span></div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div data-reveal className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl sm:text-5xl">Featured skills</h2>
          <Link to="/discover" className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline">View all <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {featured.map((f) => (
            <Link key={f.name} to="/discover">
              <Card className="hover-lift group flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric/15 text-electric transition-transform group-hover:scale-110"><f.icon className="size-5" /></span>
                <div className="min-w-0"><div className="truncate font-semibold">{f.name}</div><div className="text-xs text-muted-foreground">{f.count} tutors</div></div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
