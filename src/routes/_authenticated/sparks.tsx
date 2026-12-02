import { createFileRoute } from "@tanstack/react-router";
import { students } from "@/data/students";
import { PageHeader } from "@/components/ui-kit";
import { StudentCard } from "@/components/StudentCard";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/sparks")({
  head: () => pageHead("Sparks — Skill Swap", "Meet students whose teaching and learning skills complement yours."),
  component: Sparks,
});

function Sparks() {
  const list = [...students].sort((a, b) => b.match - a.match);
  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader title="Sparks ✨" subtitle="Students whose skills complement yours, ranked by compatibility." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <StudentCard key={s.id} student={s} showMatch />)}</div>
    </div>
  );
}
