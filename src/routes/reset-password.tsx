import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { KeyRound, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Card, btn } from "@/components/ui-kit";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  head: () => pageHead("Reset your password — Skill Swap", "Choose a new password for your Skill Swap account."),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"checking" | "ready" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const type = new URLSearchParams(window.location.hash.slice(1)).get("type");
    if (type !== "recovery") {
      setStatus("invalid");
      return;
    }
    supabase.auth.getSession().then(({ data: { session } }) => setStatus(session ? "ready" : "invalid"));
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (password.length < 8) {
      toast.error("Use at least 8 characters.");
      return;
    }
    if (password !== confirmation) {
      toast.error("Passwords do not match.");
      return;
    }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Password updated. You’re signed in.");
    navigate({ to: "/dashboard", replace: true });
  };

  return (
    <div className="mx-auto max-w-md py-16">
      <Card className="p-8">
        <span className="grid size-12 place-items-center rounded-2xl bg-lavender text-primary"><KeyRound className="size-5" /></span>
        <h1 className="mt-5 font-serif text-4xl">Choose a new password</h1>
        {status === "checking" && <p className="mt-4 flex items-center gap-2 text-muted-foreground"><LoaderCircle className="size-4 animate-spin" /> Checking your reset link…</p>}
        {status === "invalid" && (
          <><p className="mt-3 text-muted-foreground">This reset link is invalid or has expired. Request a new one to continue.</p><Link to="/auth" className={`${btn.primary} mt-6 w-full`}>Back to sign in</Link></>
        )}
        {status === "ready" && (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium">New password<input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" /></label>
            <label className="block text-sm font-medium">Confirm password<input required minLength={8} type="password" autoComplete="new-password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary" /></label>
            <button disabled={saving} className={`${btn.primary} w-full`}>{saving ? <LoaderCircle className="size-4 animate-spin" /> : <KeyRound className="size-4" />} Update password</button>
          </form>
        )}
      </Card>
    </div>
  );
}
