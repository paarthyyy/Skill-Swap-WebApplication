import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Menu, Repeat2, X } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { btn } from "@/components/ui-kit";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/sparks", label: "Sparks" },
  { to: "/discover", label: "Discover" },
  { to: "/messages", label: "Messages" },
  { to: "/profile", label: "My Profile" },
  { to: "/credits", label: "Credits" },
  { to: "/subscription", label: "Free trial" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2 font-display text-lg font-bold">
      <span className="grid size-8 place-items-center rounded-lg bg-gradient-brand shadow-glow"><Repeat2 className="size-4 text-primary-foreground transition-transform duration-500 group-hover:rotate-180" /></span>
      Skill<span className="text-gradient">Swap</span>
    </Link>
  );
}

export function AppNav({ user, authReady }: { user: User | null; authReady: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    setOpen(false);
    navigate({ to: "/auth", replace: true });
  };

  const cls = "nav-link rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground active:scale-95";
  const active = { className: "bg-secondary text-foreground" };
  const visibleLinks = user ? links : links.slice(0, 1);

  return (
    <header className={`sticky top-0 z-40 border-b transition-all duration-500 ${scrolled ? "border-border bg-background/75 shadow-sm backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
      <div className={`mx-auto flex max-w-7xl transition-all duration-500 ${scrolled ? "h-14" : "h-18"} items-center justify-between gap-3 px-4 sm:px-6`}>
        <Logo />
        <nav className="hidden items-center gap-0.5 xl:flex">
          {visibleLinks.map((link) => <Link key={link.to} to={link.to} className={cls} activeProps={active} activeOptions={{ exact: true }}>{link.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 sm:flex">
          {authReady && (user ? (
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"><LogOut className="size-4" /> Sign out</button>
          ) : (
            <><Link to="/auth" search={{ redirect: "/dashboard" }} className="rounded-xl px-3 py-2 text-sm font-semibold hover:bg-secondary">Sign in</Link><Link to="/auth" search={{ redirect: "/dashboard" }} className={`${btn.primary} px-4 py-2`}>Get started</Link></>
          ))}
        </div>
        <button className="rounded-lg p-2 transition-transform active:scale-90 xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu"><span className={`block transition-transform duration-300 ${open ? "rotate-90" : ""}`}>{open ? <X /> : <Menu />}</span></button>
      </div>
      {open && (
        <nav className="animate-in fade-in slide-in-from-top-2 stagger grid gap-1 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-xl xl:hidden">
          {visibleLinks.map((link) => <Link key={link.to} to={link.to} className={cls} activeProps={active} activeOptions={{ exact: true }} onClick={() => setOpen(false)}>{link.label}</Link>)}
          {authReady && (user ? <button onClick={signOut} className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground"><LogOut className="size-4" /> Sign out</button> : <Link to="/auth" search={{ redirect: "/dashboard" }} className={cls} onClick={() => setOpen(false)}>Sign in / Get started</Link>)}
        </nav>
      )}
    </header>
  );
}
