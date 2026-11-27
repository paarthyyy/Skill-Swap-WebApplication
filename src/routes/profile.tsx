import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, GraduationCap, Pencil, Plus, Save, School, X } from "lucide-react";
import { toast } from "sonner";
import { me } from "@/data/students";
import { Avatar, Card, PageHeader, SkillChip, btn } from "@/components/ui-kit";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "My Profile — Skill Swap" }, { name: "description", content: "Your Skill Swap profile." }] }),
  component: Profile,
});

const input = "w-full rounded-xl border border-input bg-secondary/50 px-3 py-2 text-sm outline-hidden focus:border-primary";

function SkillEditor({ title, items, setItems, tone, editing }: { title: string; items: string[]; setItems: (v: string[]) => void; tone: "teach" | "learn"; editing: boolean }) {
  const [val, setVal] = useState("");
  const add = () => { const v = val.trim(); if (v && !items.includes(v)) setItems([...items, v]); setVal(""); };
  return (
    <Card>
      <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <span key={s} className="inline-flex items-center gap-1"><SkillChip tone={tone}>{s}{editing && <button className="ml-1" onClick={() => setItems(items.filter((i) => i !== s))} aria-label={`Remove ${s}`}><X className="size-3" /></button>}</SkillChip></span>
        ))}
      </div>
      {editing && (
        <div className="mt-4 flex gap-2"><input className={input} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="Add a skill" /><button className={btn.ghost} onClick={add}><Plus className="size-4" /></button></div>
      )}
    </Card>
  );
}

function Profile() {
  const [editing, setEditing] = useState(false);
  const [p, setP] = useState({ name: me.name, college: me.college, course: me.course, bio: me.bio });
  const [teaches, setTeaches] = useState(me.teaches);
  const [learns, setLearns] = useState(me.learns);
  const toggle = () => { if (editing) toast.success("Profile updated"); setEditing(!editing); };
  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader title="My Profile" subtitle="How other students see you." action={<button className={btn.primary} onClick={toggle}>{editing ? <><Save className="size-4" /> Save changes</> : <><Pencil className="size-4" /> Edit Profile</>}</button>} />
      <Card className="relative overflow-hidden p-0">
        <div className="h-28 bg-gradient-brand opacity-80" />
        <div className="px-6 pb-6">
          <div className="-mt-12"><Avatar name={p.name} size="xl" /></div>
          {editing ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {(["name", "college", "course"] as const).map((k) => <input key={k} className={input} value={p[k]} onChange={(e) => setP({ ...p, [k]: e.target.value })} />)}
              <textarea className={`${input} sm:col-span-3`} rows={3} value={p.bio} onChange={(e) => setP({ ...p, bio: e.target.value })} />
            </div>
          ) : (
            <>
              <h2 className="mt-4 font-display text-2xl font-semibold">{p.name}</h2>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><School className="size-4" />{p.college}</span>
                <span className="flex items-center gap-1.5"><GraduationCap className="size-4" />{p.course}</span>
              </div>
              <p className="mt-4 flex max-w-3xl gap-2 text-foreground/90"><BookOpen className="mt-1 size-4 shrink-0 text-primary" />{p.bio}</p>
            </>
          )}
        </div>
      </Card>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <SkillEditor title="Skills I Can Teach" items={teaches} setItems={setTeaches} tone="teach" editing={editing} />
        <SkillEditor title="Skills I Want to Learn" items={learns} setItems={setLearns} tone="learn" editing={editing} />
      </div>
    </div>
  );
}
