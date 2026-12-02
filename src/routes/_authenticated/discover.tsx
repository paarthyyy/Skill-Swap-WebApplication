import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX } from "lucide-react";
import { categories, students, type Category } from "@/data/students";
import { PageHeader } from "@/components/ui-kit";
import { StudentCard } from "@/components/StudentCard";
import { cn } from "@/lib/utils";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/discover")({
  head: () => pageHead("Discover Skills — Skill Swap", "Search students by skill, college, category, rating, and compatibility."),
  component: Discover,
});

type Sort = "match" | "rating" | "sessions";

function Discover() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "All">("All");
  const [sort, setSort] = useState<Sort>("match");
  const list = useMemo(() => {
    const t = q.toLowerCase();
    return students
      .filter((s) => cat === "All" || s.category === cat)
      .filter((s) => !t || s.name.toLowerCase().includes(t) || s.teaches.some((k) => k.toLowerCase().includes(t)) || s.college.toLowerCase().includes(t))
      .sort((a, b) => b[sort] - a[sort]);
  }, [q, cat, sort]);
  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader title="Discover skills" subtitle="Find the right peer to learn from." />
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search skills, students or colleges…" className="w-full rounded-xl border border-input bg-card/70 py-3 pl-10 pr-3 text-sm outline-hidden focus:border-primary" /></div>
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-xl border border-input bg-card px-3 py-3 text-sm">
          <option value="match">Best match</option><option value="rating">Top rated</option><option value="sessions">Most sessions</option>
        </select>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button key={c} onClick={() => setCat(c)} className={cn("rounded-full border px-4 py-1.5 text-sm font-medium transition-all", cat === c ? "border-transparent bg-gradient-brand text-primary-foreground shadow-glow" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground")}>{c}</button>
        ))}
      </div>
      <p className="mt-6 mb-4 text-sm text-muted-foreground">{list.length} students found</p>
      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <StudentCard key={s.id} student={s} />)}</div>
      ) : (
        <div className="grid place-items-center py-20 text-center text-muted-foreground"><SearchX className="mb-3 size-10" />No students match that search.</div>
      )}
    </div>
  );
}
