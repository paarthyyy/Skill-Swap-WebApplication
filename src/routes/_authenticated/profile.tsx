import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { BookOpen, GraduationCap, LoaderCircle, Mail, Pencil, Plus, Save, School, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/use-account";
import { Avatar, Card, PageHeader, SkillChip, btn } from "@/components/ui-kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => pageHead("My Profile — Skill Swap", "Edit your saved college details, bio, teaching skills, and learning skills."),
  component: Profile,
});

const input = "w-full rounded-xl border border-input bg-secondary/50 px-3 py-2 text-sm outline-none focus:border-primary";

function SkillEditor({ title, items, setItems, tone, editing }: { title: string; items: string[]; setItems: (value: string[]) => void; tone: "teach" | "learn"; editing: boolean }) {
  const [value, setValue] = useState("");
  const add = () => {
    const skill = value.trim();
    if (skill && !items.includes(skill)) setItems([...items, skill]);
    setValue("");
  };
  return (
    <Card>
      <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {items.length === 0 && <p className="text-sm text-muted-foreground">No skills added yet.</p>}
        {items.map((skill) => <span key={skill}><SkillChip tone={tone}>{skill}{editing && <button type="button" className="ml-1" onClick={() => setItems(items.filter((item) => item !== skill))} aria-label={`Remove ${skill}`}><X className="size-3" /></button>}</SkillChip></span>)}
      </div>
      {editing && <div className="mt-4 flex gap-2"><input aria-label={`Add to ${title}`} className={input} value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); add(); } }} placeholder="Add a skill" /><button type="button" className={btn.ghost} onClick={add} aria-label={`Add skill to ${title}`}><Plus className="size-4" /></button></div>}
    </Card>
  );
}

function Profile() {
  const { data, isLoading, error } = useAccount();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({ full_name: "", college: "", course: "", bio: "" });
  const [teaches, setTeaches] = useState<string[]>([]);
  const [learns, setLearns] = useState<string[]>([]);

  useEffect(() => {
    if (!data) return;
    const { full_name, college, course, bio, teaches: savedTeaches, learns: savedLearns } = data.profile;
    setProfile({ full_name, college, course, bio });
    setTeaches(savedTeaches);
    setLearns(savedLearns);
  }, [data]);

  const toggle = async () => {
    if (!editing) {
      setEditing(true);
      return;
    }
    if (!data || !profile.full_name.trim()) {
      toast.error("Your name cannot be empty.");
      return;
    }
    setSaving(true);
    const { error: saveError } = await supabase.from("profiles").update({
      full_name: profile.full_name.trim(),
      college: profile.college.trim(),
      course: profile.course.trim(),
      bio: profile.bio.trim(),
      teaches,
      learns,
      updated_at: new Date().toISOString(),
    }).eq("id", data.user.id);
    setSaving(false);
    if (saveError) {
      toast.error(saveError.message);
      return;
    }
    toast.success("Profile saved to your account");
    setEditing(false);
    await queryClient.invalidateQueries({ queryKey: ["account"] });
  };

  if (isLoading) return <div className="grid min-h-80 place-items-center text-muted-foreground"><LoaderCircle className="size-6 animate-spin" /></div>;
  if (error || !data) return <Card className="mx-auto max-w-lg text-center">We couldn’t load your profile. Please refresh to try again.</Card>;

  return (
    <div className="animate-in fade-in duration-500">
      <PageHeader title="My Profile" subtitle="How other students see you. Changes are saved to your account." action={<button className={btn.primary} disabled={saving} onClick={toggle}>{saving ? <LoaderCircle className="size-4 animate-spin" /> : editing ? <Save className="size-4" /> : <Pencil className="size-4" />}{editing ? "Save changes" : "Edit Profile"}</button>} />
      <Card className="relative overflow-hidden p-0">
        <div className="h-28 bg-gradient-brand opacity-80" />
        <div className="px-6 pb-6">
          <div className="-mt-12"><Avatar name={profile.full_name || data.user.email || "Student"} size="xl" /></div>
          {editing ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <input aria-label="Full name" placeholder="Full name" className={input} value={profile.full_name} onChange={(event) => setProfile({ ...profile, full_name: event.target.value })} />
              <input aria-label="College" placeholder="College" className={input} value={profile.college} onChange={(event) => setProfile({ ...profile, college: event.target.value })} />
              <input aria-label="Course" placeholder="Course" className={input} value={profile.course} onChange={(event) => setProfile({ ...profile, course: event.target.value })} />
              <textarea aria-label="Bio" placeholder="Tell other students about yourself" className={`${input} sm:col-span-3`} rows={3} value={profile.bio} onChange={(event) => setProfile({ ...profile, bio: event.target.value })} />
            </div>
          ) : (
            <>
              <h2 className="mt-4 font-serif text-3xl">{profile.full_name || "Add your name"}</h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><Mail className="size-4" />{data.profile.email}</p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><School className="size-4" />{profile.college || "Add your college"}</span>
                <span className="flex items-center gap-1.5"><GraduationCap className="size-4" />{profile.course || "Add your course"}</span>
              </div>
              <p className="mt-4 flex max-w-3xl gap-2 text-foreground/90"><BookOpen className="mt-1 size-4 shrink-0 text-primary" />{profile.bio || "Add a short bio so other students can get to know you."}</p>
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
