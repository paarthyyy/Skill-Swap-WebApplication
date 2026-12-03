
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, LoaderCircle, Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Card, btn } from "@/components/ui-kit";
import { pageHead } from "@/lib/seo";

type Mode = "sign-in" | "sign-up";
type AuthSearch = { redirect?: string };

function safeRedirect(value: unknown) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : undefined;
}

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): AuthSearch => {
    const redirect = safeRedirect(search["redirect"]);
    return redirect ? { redirect } : {};
  },
  head: () => pageHead("Sign in or join Skill Swap", "Create your Skill Swap account."),
  component: AuthPage,
});

const input =
  "mt-1.5 w-full rounded-xl border border-input bg-background/70 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary";
const label = "text-sm font-medium";

function AuthPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const destination = search.redirect ?? "/dashboard";

  const [mode, setMode] = useState<Mode>("sign-in");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [college, setCollege] = useState("");
  const [course, setCourse] = useState("");
  const [otp, setOtp] = useState("");
  const [sentTo, setSentTo] = useState("");

  useEffect(() => {
    let active = true;

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!active || !user) return;

      const saved = safeRedirect(
        sessionStorage.getItem("skill-swap-auth-redirect")
      );
      sessionStorage.removeItem("skill-swap-auth-redirect");

      navigate({ href: saved ?? destination, replace: true });
    });

    return () => {
      active = false;
    };
  }, [destination, navigate]);

  const changeMode = (next: Mode) => {
    setMode(next);
    setSentTo("");
    setOtp("");
  };

  const sendOtp = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth`,
          shouldCreateUser: mode === "sign-up",
          ...(mode === "sign-up"
            ? {
              data: {
                full_name: fullName,
                college,
                course,
              },
            }
            : {}),
        },
      });

      if (error) throw error;

      setSentTo(email);
      toast.success("Verification code sent to your email.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not send the verification code."
      );
    } finally {
      setBusy(false);
    }
  };

  const verifyOtp = async (event: FormEvent) => {
    event.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      toast.error("Please enter the 6-digit verification code.");
      return;
    }

    setBusy(true);

    try {
      const { error } = await supabase.auth.verifyOtp({
        email: sentTo,
        token: otp,
        type: "email",
      });

      if (error) throw error;

      toast.success("Email verified! Welcome to Skill Swap.");
      navigate({ href: destination });
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Invalid or expired verification code."
      );
    } finally {
      setBusy(false);
    }
  };

  if (sentTo) {
    return (
      <div className="mx-auto max-w-lg py-12">
        <Card className="p-8 text-center sm:p-10">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-electric/10 text-electric">
            <Mail className="size-6" />
          </span>

          <h1 className="mt-6 font-serif text-4xl">Check your inbox</h1>

          <p className="mt-3 text-muted-foreground">
            Enter the 6-digit verification code sent to{" "}
            <strong className="text-foreground">{sentTo}</strong>.
          </p>

          <form onSubmit={verifyOtp} className="mt-7 space-y-4">
            <label className={`${label} block text-left`}>
              Verification code
              <input
                required
                autoComplete="one-time-code"
                inputMode="numeric"
                maxLength={6}
                className={input}
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="Enter 6-digit code"
              />
            </label>

            <button
              type="submit"
              disabled={busy || otp.length !== 6}
              className={`${btn.primary} w-full`}
            >
              {busy ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <ArrowRight className="size-4" />
              )}
              Verify email
            </button>
          </form>

          <button
            type="button"
            className="mt-5 text-sm text-primary hover:underline"
            onClick={() => {
              setSentTo("");
              setOtp("");
            }}
          >
            Change email address
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 py-6 lg:grid-cols-2 lg:py-12">
      <section className="hidden lg:block">
        <span className="eyebrow">Your campus. Your community.</span>

        <h1 className="mt-4 font-serif text-6xl leading-tight">
          Learn something new.{" "}
          <span className="text-gradient">Share what you know.</span>
        </h1>

        <p className="mt-5 max-w-md text-lg text-muted-foreground">
          Join your fellow students, discover complementary skills, and make
          every swap count.
        </p>

        <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-primary/20 bg-lavender/45 px-5 py-4">
          <Sparkles className="size-5 text-primary" />
          <div>
            <div className="font-semibold">Start with 7 days free</div>
            <div className="text-sm text-muted-foreground">
              No card required for your trial.
            </div>
          </div>
        </div>
      </section>

      <Card className="p-6 shadow-xl sm:p-8">
        <span className="eyebrow">
          {mode === "sign-up" ? "Create your account" : "Welcome back"}
        </span>

        <h2 className="mt-2 font-serif text-4xl">
          {mode === "sign-up"
            ? "Start swapping skills"
            : "Sign in to Skill Swap"}
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {mode === "sign-up"
            ? "Create your profile and verify your email."
            : "Enter your email and we'll send you a verification code."}
        </p>

        <form onSubmit={sendOtp} className="mt-6 space-y-4">
          {mode === "sign-up" && (
            <>
              <label className={`${label} block`}>
                Full name
                <input
                  required
                  autoComplete="name"
                  className={input}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className={`${label} block`}>
                  College
                  <input
                    required
                    className={input}
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Your college"
                  />
                </label>

                <label className={`${label} block`}>
                  Course
                  <input
                    required
                    className={input}
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    placeholder="Your course"
                  />
                </label>
              </div>
            </>
          )}

          <label className={`${label} block`}>
            Email
            <input
              required
              type="email"
              autoComplete="email"
              className={input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu"
            />
          </label>

          <button
            type="submit"
            disabled={busy}
            className={`${btn.primary} w-full`}
          >
            {busy ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : mode === "sign-up" ? (
              <GraduationCap className="size-4" />
            ) : (
              <ArrowRight className="size-4" />
            )}

            {mode === "sign-up" ? "Create account" : "Send verification code"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "sign-in"
            ? "New to Skill Swap? "
            : "Already have an account? "}

          <button
            type="button"
            className="font-semibold text-primary hover:underline"
            onClick={() =>
              changeMode(mode === "sign-in" ? "sign-up" : "sign-in")
            }
          >
            {mode === "sign-in" ? "Create an account" : "Sign in"}
          </button>
        </p>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          By continuing, you agree to use Skill Swap respectfully.
        </p>
      </Card>

      <p className="text-center text-sm text-muted-foreground lg:hidden">
        <Link to="/" className="hover:text-primary">
          ← Back to home
        </Link>
      </p>
    </div>
  );
}
