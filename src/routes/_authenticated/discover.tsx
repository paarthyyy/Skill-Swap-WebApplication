
import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX, LoaderCircle } from "lucide-react";
import { PageHeader } from "@/components/ui-kit";
import { StudentCard } from "@/components/StudentCard";
import { cn } from "@/lib/utils";
import { pageHead } from "@/lib/seo";
import { usePublicProfiles } from "@/hooks/use-public-profiles";

export const Route = createFileRoute("/_authenticated/discover")({
  head: () =>
    pageHead(
      "Discover Skills — Skill Swap",
      "Search students by skill, college, and course.",
    ),
  component: Discover,
});

function Discover() {
  const [q, setQ] = useState("");
  const [skillFilter, setSkillFilter] = useState("All");

  const { data: students = [], isLoading, error } = usePublicProfiles();

  const skills = useMemo(
    () => [...new Set(students.flatMap((s) => s.teaches))].sort(),
    [students],
  );

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        !term ||
        student.full_name.toLowerCase().includes(term) ||
        student.college.toLowerCase().includes(term) ||
        student.course.toLowerCase().includes(term) ||
        student.bio.toLowerCase().includes(term) ||
        [...student.teaches, ...student.learns].some((skill) =>
          skill.toLowerCase().includes(term),
        );

      const matchesSkill =
        skillFilter === "All" ||
        student.teaches.includes(skillFilter);

      return matchesSearch && matchesSkill;
    });
  }, [students, q, skillFilter]);

  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader
        title="Discover skills"
        subtitle="Find the right peer to learn from."
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search skills, students or colleges..."
            className="w-full rounded-xl border border-input bg-card/70 py-3 pl-10 pr-3 text-sm outline-hidden focus:border-primary"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["All", ...skills].map((skill) => (
          <button
            key={skill}
            onClick={() => setSkillFilter(skill)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
              skillFilter === skill
                ? "border-transparent bg-gradient-brand text-primary-foreground shadow-glow"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
            )}
          >
            {skill}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid place-items-center py-20 text-muted-foreground">
          <LoaderCircle className="mb-3 size-8 animate-spin" />
          Loading students...
        </div>
      ) : error ? (
        <div className="grid place-items-center py-20 text-center text-destructive">
          Unable to load student profiles: {error.message}
        </div>
      ) : (
        <>
          <p className="mt-6 mb-4 text-sm text-muted-foreground">
            {list.length} students found
          </p>

          {list.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((student) => (
                <StudentCard
                  key={student.id}
                  student={{
                    id: student.id,
                    name: student.full_name || "Student",
                    college: student.college,
                    course: student.course,
                    bio: student.bio,
                    teaches: student.teaches,
                    learns: student.learns,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="grid place-items-center py-20 text-center text-muted-foreground">
              <SearchX className="mb-3 size-10" />
              No students match that search.
            </div>
          )}
        </>
      )}
    </div>
  );
}
