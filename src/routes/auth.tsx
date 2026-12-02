import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Chrome, GraduationCap, LoaderCircle, Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Card, btn } from "@/components/ui-kit";
import { pageHead } from "@/lib/seo";

type Mode = "sign-in" | "sign-up" | "forgot";
type AuthSearch = { redirect?: string };

function safeRedirect(value: unknown) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? value : undefined;
}

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): AuthSearch => {
    const redirect = safeRedirect(search["redirect"]);
    return redirect ? { redirect } : {};
  },
  head: () => pageHead("Sign in or join Skill Swap", "Create your Skill Swap account and start a 7-day free trial."),
  component: AuthPage,
});

const input = "mt-1.5 w-full rounded-xl border border-input bg-background/70 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary";
const label = "text-sm font-medium";

function AuthPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const destination = search.redirect ?? "/dashboard";
  const [mode, setMode] = useState<Mode>("sign-in");
  const [busy, setBusy] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [college, setCollege] = useState("");
  const [course, setCourse] = useState("");
  const [sentTo, setSentTo] = useState("");

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!active || !user) return;
      const saved = safeRedirect(sessionStorage.getItem("skill-swap-auth-redirect"));
      sessionStorage.removeItem("skill-swap-auth-redirect");
      navigate({ href: saved ?? destination, replace: true });
    });
    return () => { active = false; };
  }, [destination, navigate]);

  const changeMode = (next: Mode) => {
    setMode(next);
    setSentTo("");
  };

  const finishSocial = async (provider: "google" | "lovable") => {
    setBusy(provider);
    sessionStorage.setItem("skill-swap-auth-redirect", destination);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.error) toast.error(result.error.message);
    else if (!result.redirected) {
      sessionStorage.removeItem("skill-swap-auth-redirect");
      navigate({ href: destination });
    }
    setBusy(null);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(mode);
    try {
      if (mode === "sign-in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back!");
        navigate({ href: destination });
      } else if (mode === "sign-up") {
        if (password.length < 8) {
          toast.error("Use at least 8 characters for your password.");
          return;
        }
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: fullName, college, course },
          },
        });
        if (error) throw error;
        if (data.session) navigate({ href: destination });
        else setSentTo(email);
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSentTo(email);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  if (sentTo) {
    return (
      <div className="mx-auto max-w-lg py-12">
        <Card className="p-8 text-center sm:p-10">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-electric/10 text-electric"><Mail className="size-6" /></span>
          <h1 className="mt-6 font-serif text-4xl">Check your inbox</h1>
          <p className="mt-3 text-muted-foreground">
            {mode === "forgot" ? "We sent a password reset link to " : "Confirm your email to activate your account and 7-day free trial. We emailed "}
            <strong className="text-foreground">{sentTo}</strong>.
          </p>
          <button className={`${btn.primary} mt-7 w-full`} onClick={() => changeMode("sign-in")}>Back to sign in</button>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 py-6 lg:grid-cols-2 lg:py-12">
      <section className="hidden lg:block">
        <span className="eyebrow">Your campus. Your community.</span>
        <h1 className="mt-4 font-serif text-6xl leading-tight">Learn something new. <span className="text-gradient">Share what you know.</span></h1>
        <p className="mt-5 max-w-md text-lg text-muted-foreground">Join your fellow students, discover complementary skills, and make every swap count.</p>
        <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-primary/20 bg-lavender/45 px-5 py-4">
          <Sparkles className="size-5 text-primary" />
          <div><div className="font-semibold">Start with 7 days free</div><div className="text-sm text-muted-foreground">No card required for your trial.</div></div>
        </div>
      </section>

      <Card className="p-6 shadow-xl sm:p-8">
        <span className="eyebrow">{mode === "sign-up" ? "Create your account" : mode === "forgot" ? "Account recovery" : "Welcome back"}</span>
        <h2 className="mt-2 font-serif text-4xl">{mode === "sign-up" ? "Start swapping skills" : mode === "forgot" ? "Reset your password" : "Sign in to Skill Swap"}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{mode === "sign-up" ? "Your profile and 7-day free trial will be saved securely." : mode === "forgot" ? "Enter your email and we’ll send you a secure reset link." : "Your next great skill swap is waiting."}</p>

        {mode !== "forgot" && (
          <>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" className={btn.ghost} disabled={busy !== null} onClick={() => finishSocial("google")}>
                {busy === "google" ? <LoaderCircle className="size-4 animate-spin" /> : <Chrome className="size-4" />} Google
              </button>
              <button type="button" className={btn.ghost} disabled={busy !== null} onClick={() => finishSocial("lovable")}>
                {busy === "lovable" ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />} Lovable
              </button>
            </div>
            <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or use email<span className="h-px flex-1 bg-border" /></div>
          </>
        )}

        <form onSubmit={submit} className="space-y-4">
          {mode === "sign-up" && (
            <>
              <label className={`${label} block`}>Full name<input required autoComplete="name" className={input} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={`${label} block`}>College<input required className={input} value={college} onChange={(e) => setCollege(e.target.value)} placeholder="Your college" /></label>
                <label className={`${label} block`}>Course<input required className={input} value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Your course" /></label>
              </div>
            </>
          )}
          <label className={`${label} block`}>Email<input required type="email" autoComplete="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@college.edu" /></label>
          {mode !== "forgot" && <label className={`${label} block`}>Password<input required minLength={8} type="password" autoComplete={mode === "sign-up" ? "new-password" : "current-password"} className={input} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" /></label>}
          {mode === "sign-in" && <div className="text-right"><button type="button" className="text-sm text-primary hover:underline" onClick={() => changeMode("forgot")}>Forgot password?</button></div>}
          <button type="submit" disabled={busy !== null} className={`${btn.primary} w-full`}>
            {busy === mode ? <LoaderCircle className="size-4 animate-spin" /> : mode === "sign-up" ? <GraduationCap className="size-4" /> : <ArrowRight className="size-4" />}
            {mode === "sign-up" ? "Create account & start trial" : mode === "forgot" ? "Send reset link" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "sign-in" ? "New to Skill Swap? " : mode === "sign-up" ? "Already have an account? " : "Remembered your password? "}
          <button className="font-semibold text-primary hover:underline" onClick={() => changeMode(mode === "sign-in" ? "sign-up" : "sign-in")}>{mode === "sign-in" ? "Create an account" : "Sign in"}</button>
        </p>
        {mode !== "sign-in" && <p className="mt-3 text-center text-xs text-muted-foreground">By continuing, you agree to use Skill Swap respectfully.</p>}
      </Card>
      <p className="text-center text-sm text-muted-foreground lg:hidden"><Link to="/" className="hover:text-primary">← Back to home</Link></p>
    </div>
  );
}
