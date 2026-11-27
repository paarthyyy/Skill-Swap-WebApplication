import { createFileRoute } from "@tanstack/react-router";
import { students } from "@/data/students";
import { PageHeader } from "@/components/ui-kit";
import { StudentCard } from "@/components/StudentCard";

export const Route = createFileRoute("/sparks")({
  head: () => ({ meta: [{ title: "Sparks — Skill Swap" }, { name: "description", content: "Students whose skills complement yours." }] }),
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
