import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Coins, Globe2, MessageSquareText, ShieldCheck, Sparkles, Star, UserPen, Zap } from "lucide-react";
import { Avatar, Card, SkillChip, btn } from "@/components/ui-kit";
import { students } from "@/data/students";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skill Swap — Don't pay, just swap" },
      { name: "description", content: "Trade skills one-on-one with fellow college students. Teach what you know, learn what you love." },
      { property: "og:title", content: "Skill Swap — Don't pay, just swap" },
      { property: "og:description", content: "Trade skills one-on-one with fellow college students." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const colleges = ["IIT Bombay", "BITS Pilani", "NID Ahmedabad", "Delhi University", "Christ University", "VIT Vellore", "Ashoka University", "St. Xavier's", "IIT Delhi", "SRCC"];
const curve = "teach me guitar and I'll help you with React · anyone up for Spanish practice this weekend? · I can explain calculus in ten minutes flat · swapping Figma tips for Python help · ";

const steps = [
  { key: "profile", label: "Share your skills", title: "Tell us what you know", text: "List what you can teach and what you're curious about. It takes two minutes, no CV needed." },
  { key: "match", label: "Get matched", title: "Sparks find your people", text: "We pair you with students whose skills fit yours perfectly — they want what you teach, you want what they teach." },
  { key: "swap", label: "Swap & earn", title: "Teach an hour, learn an hour", text: "Every session you teach earns Skill Credits. Spend them on anything you want to learn. No money, ever." },
] as const;

const features = [
  { icon: Sparkles, title: "Smart matching", text: "Sparks pairs you with peers whose skills complement yours, ranked by how well you fit." },
  { icon: Coins, title: "Fair credit system", text: "Earn credits by teaching, spend them learning. One hour is worth one hour, whatever the subject." },
  { icon: MessageSquareText, title: "Built-in messaging", text: "Plan sessions, share notes and links without swapping phone numbers." },
  { icon: Globe2, title: "Across campuses", text: "Learn from students at colleges all over the country — online or in person." },
];

const quotes = [
  { name: "Priya Sharma", role: "Design, NID Ahmedabad", text: "I taught Figma for three weeks and now I can actually build my own portfolio site in React." },
  { name: "Rohan Iyer", role: "Electronics, BITS Pilani", text: "Teaching guitar to beginners made me a better player. Learning Python in return? Bonus." },
  { name: "Ananya Reddy", role: "BBA, Christ University", text: "It feels like a study group that actually knows what you need. Five stars from me." },
];

function Landing() {
  const [step, setStep] = useState(0);
  useEffect(() => { const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 5000); return () => clearInterval(t); }, [step]);
  const current = steps[step] ?? steps[0];

  return (
    <div className="-mt-8 space-y-32 pb-10 sm:-mt-10">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-28 text-center sm:pt-28">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full text-muted-foreground/45" viewBox="0 0 1200 700" preserveAspectRatio="none">
          <path id="curveA" d="M-50,520 C150,420 120,120 260,140 C420,160 330,420 180,470 C60,510 20,560 -80,600" fill="none" />
          <path id="curveB" d="M700,700 C850,640 1000,600 1300,520" fill="none" />
          <text className="font-sans text-[18px]" fill="currentColor"><textPath href="#curveA"><animate attributeName="startOffset" from="0%" to="-100%" dur="40s" repeatCount="indefinite" />{curve}{curve}</textPath></text>
        </svg>
        <div className="pointer-events-none absolute -right-10 bottom-6 left-1/2 -rotate-6 overflow-hidden bg-foreground py-2.5 text-background">
          <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-display text-lg font-semibold">{[0, 1].map((k) => <span key={k}>{curve}{curve}</span>)}</div>
        </div>

        <div className="relative">
          <p className="eyebrow animate-in fade-in duration-700">Skill Swap · Peer learning</p>
          <h1 className="animate-in fade-in slide-in-from-bottom-4 mx-auto mt-6 max-w-4xl font-serif text-6xl leading-[0.95] tracking-tight duration-700 sm:text-8xl">
            Don't pay,<br /><span className="text-gradient">just swap.</span>
          </h1>
          <p className="animate-in fade-in mx-auto mt-8 max-w-md text-lg text-foreground/80 delay-200 duration-700 fill-mode-both">The skill exchange that turns what you know into what you want to learn, with students on every campus.</p>
          <div className="animate-in fade-in slide-in-from-bottom-2 mt-10 flex justify-center delay-300 duration-700 fill-mode-both">
            <Link to="/dashboard" className={cn(btn.primary, "px-7 py-3.5 text-base")}><Zap className="size-4" /> Start swapping for free</Link>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">Free for every college student · No card needed</p>
        </div>
      </section>

      {/* Logos */}
      <section data-reveal className="-mt-16 text-center">
        <p className="eyebrow">Used by students at</p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max gap-14">{[...colleges, ...colleges].map((c, i) => <span key={i} className="font-serif text-2xl whitespace-nowrap text-foreground/45">{c}</span>)}</div>
        </div>
      </section>

      {/* How it works */}
      <section>
        <div data-reveal className="text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">Learn at the speed you're curious, <span className="text-gradient">with people like you.</span></h2>
        </div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            {steps.map((s, i) => (
              <button key={s.key} onClick={() => setStep(i)} className={cn("relative block w-full overflow-hidden rounded-2xl border p-6 text-left transition-all duration-500", i === step ? "border-foreground/80 bg-card shadow-sm" : "border-transparent hover:bg-card/60")}>
                <div className="flex items-center gap-3"><span className={cn("grid size-7 place-items-center rounded-full text-xs font-semibold transition-colors", i === step ? "bg-foreground text-background" : "bg-secondary text-muted-foreground")}>{i + 1}</span><span className="font-display text-lg font-semibold">{s.title}</span></div>
                <div className={cn("grid transition-all duration-500", i === step ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}><p className="overflow-hidden pl-10 text-muted-foreground">{s.text}</p></div>
                {i === step && <span key={step} className="animate-progress absolute bottom-0 left-0 h-0.5 bg-primary" />}
              </button>
            ))}
          </div>
          <div className="relative rounded-3xl border border-border bg-secondary/70 p-6 sm:p-10">
            <div key={current.key} className="page-enter">
              {current.key === "profile" && <ProfileDemo />}
              {current.key === "match" && <MatchDemo />}
              {current.key === "swap" && <SwapDemo />}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <div data-reveal className="text-center">
          <p className="eyebrow">Skill Swap makes it easy</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">Built around <span className="text-gradient">how</span> you learn, not how a classroom thinks you should.</h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <Card key={f.title} className="hover-lift p-8">
              <span className="grid size-12 place-items-center rounded-2xl border-[1.5px] border-foreground bg-gradient-brand"><f.icon className="size-5 text-primary-foreground" /></span>
              <h3 className="mt-6 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">{f.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust band */}
      <section data-reveal className="rounded-3xl bg-electric px-6 py-16 text-center text-background sm:px-16 sm:py-20">
        <ShieldCheck className="mx-auto size-9 opacity-80" />
        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-5xl leading-tight sm:text-6xl">Your learning <span className="italic">stays yours.</span></h2>
        <p className="mx-auto mt-5 max-w-xl text-background/75">Verified college students only. Your contact details are never shared, and you choose who you swap with.</p>
      </section>

      {/* Testimonials */}
      <section>
        <div data-reveal className="text-center">
          <p className="eyebrow">Real students, real swaps</p>
          <h2 className="mt-4 font-serif text-5xl sm:text-6xl">From the first <span className="text-gradient">people to swap.</span></h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {quotes.map((q) => (
            <Card key={q.name} className="hover-lift flex flex-col p-7">
              <div className="flex gap-0.5 text-warning">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}</div>
              <p className="mt-5 flex-1 font-serif text-2xl leading-snug">“{q.text}”</p>
              <div className="mt-6 flex items-center gap-3"><Avatar name={q.name} size="sm" /><div className="min-w-0"><div className="truncate text-sm font-semibold">{q.name}</div><div className="truncate text-xs text-muted-foreground">{q.role}</div></div></div>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section data-reveal className="text-center">
        <h2 className="mx-auto max-w-3xl font-serif text-6xl leading-[0.95] sm:text-8xl">Everyone has something <span className="text-gradient">to teach.</span></h2>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/dashboard" className={cn(btn.primary, "px-7 py-3.5 text-base")}>Get started <ArrowRight className="size-4" /></Link>
          <Link to="/discover" className={cn(btn.ghost, "px-7 py-3.5 text-base")}>Explore skills</Link>
        </div>
      </section>

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
        <span>© 2026 Skill Swap. Made by students, for students.</span>
        <div className="flex gap-5"><Link to="/discover" className="hover:text-foreground">Discover</Link><Link to="/credits" className="hover:text-foreground">Credits</Link><Link to="/messages" className="hover:text-foreground">Messages</Link></div>
      </footer>
    </div>
  );
}

function ProfileDemo() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-secondary"><UserPen className="size-4" /></span><div><div className="font-semibold">Your profile</div><div className="text-xs text-muted-foreground">2 minutes to set up</div></div></div>
      <p className="mt-6 text-xs text-muted-foreground">I can teach</p>
      <div className="stagger mt-2 flex flex-wrap gap-2">{["React", "Python", "Data Structures", "Git & GitHub"].map((s) => <SkillChip key={s}>{s}</SkillChip>)}</div>
      <p className="mt-5 text-xs text-muted-foreground">I want to learn</p>
      <div className="stagger mt-2 flex flex-wrap gap-2">{["Guitar", "Spanish", "UI Design"].map((s) => <SkillChip key={s} tone="learn">{s}</SkillChip>)}</div>
    </div>
  );
}

function MatchDemo() {
  return (
    <div className="stagger space-y-3">
      {students.slice(0, 3).map((s) => (
        <div key={s.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
          <Avatar name={s.name} size="sm" />
          <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{s.name}</div><div className="truncate text-xs text-muted-foreground">Teaches {s.teaches.slice(0, 2).join(", ")}</div></div>
          <span className="shrink-0 font-serif text-2xl text-primary italic">{s.match}%</span>
        </div>
      ))}
    </div>
  );
}

function SwapDemo() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between"><span className="font-semibold">Session complete</span><span className="flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success"><Check className="size-3" /> Taught React</span></div>
      <div className="mt-6 flex items-end gap-3"><span className="font-serif text-7xl leading-none">+4</span><span className="mb-2 text-muted-foreground">Skill Credits earned</span></div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-secondary"><div className="animate-progress h-full rounded-full bg-primary [animation-duration:1.6s]" /></div>
      <p className="mt-3 text-xs text-muted-foreground">Enough for your next guitar lesson with Rohan</p>
    </div>
  );
}
