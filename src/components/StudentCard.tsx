
import { useState } from "react";
import { Check, Star, UserPlus } from "lucide-react";
import { toast } from "sonner";
import type { Student } from "@/data/students";
import { Avatar, Card, SkillChip, btn } from "./ui-kit";
import { cn } from "@/lib/utils";

type StudentCardData =
  Pick<Student, "id" | "name" | "college" | "course" | "bio" | "teaches" | "learns"> &
  Partial<Pick<Student, "rating" | "sessions" | "match">>;

export function StudentCard({
  student,
  showMatch = false,
}: {
  student: StudentCardData;
  showMatch?: boolean;
}) {
  const [connected, setConnected] = useState(false);

  return (
    <Card className="hover-lift flex flex-col">
      <div className="flex items-start gap-3">
        <Avatar name={student.name} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display font-semibold">{student.name}</h3>
          <p className="truncate text-xs text-muted-foreground">
            {student.course} · {student.college}
          </p>

          {student.rating !== undefined && student.sessions !== undefined && (
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="size-3 fill-current text-warning" />
              {student.rating} · {student.sessions} sessions
            </p>
          )}
        </div>

        {showMatch && student.match !== undefined && (
          <div className="shrink-0 text-right">
            <div className="font-display text-xl font-bold text-gradient">
              {student.match}%
            </div>
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
              match
            </div>
          </div>
        )}
      </div>

      {showMatch && student.match !== undefined && (
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-brand"
            style={{ width: `${student.match}%` }}
          />
        </div>
      )}

      <div className="mt-4 space-y-3 text-sm">
        <div>
          <p className="mb-1.5 text-xs text-muted-foreground">Teaches</p>
          <div className="flex flex-wrap gap-1.5">
            {student.teaches.map((s) => (
              <SkillChip key={s}>{s}</SkillChip>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs text-muted-foreground">Wants to learn</p>
          <div className="flex flex-wrap gap-1.5">
            {student.learns.map((s) => (
              <SkillChip key={s} tone="learn">{s}</SkillChip>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          setConnected((c) => !c);
          toast.success(
            connected
              ? `Request to ${student.name} cancelled`
              : `Swap request sent to ${student.name}`,
          );
        }}
        className={cn("mt-5 w-full", connected ? btn.ghost : btn.primary)}
      >
        {connected ? (
          <><Check className="size-4" /> Request sent</>
        ) : (
          <><UserPlus className="size-4" /> Connect</>
        )}
      </button>
    </Card>
  );
}
