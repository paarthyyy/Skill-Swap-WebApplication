import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Repeat2 } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/sparks", label: "Sparks" },
  { to: "/discover", label: "Discover" },
  { to: "/messages", label: "Messages" },
  { to: "/profile", label: "My Profile" },
  { to: "/credits", label: "Credits" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2 font-display text-lg font-bold">
      <span className="grid size-8 place-items-center rounded-lg bg-gradient-brand shadow-glow"><Repeat2 className="size-4 text-primary-foreground transition-transform duration-500 group-hover:rotate-180" /></span>
      Skill<span className="text-gradient">Swap</span>
    </Link>
  );
}

export function AppNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const cls = "nav-link rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground active:scale-95";
  const active = { className: "bg-secondary text-foreground" };
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className={`mx-auto max-w-6xl rounded-2xl border border-border transition-all duration-500 ${scrolled ? "bg-card/85 shadow-lg backdrop-blur-xl" : "bg-card/70 backdrop-blur-md"}`}>
      <div className={`mx-auto flex max-w-7xl transition-all duration-500 ${scrolled ? "h-14" : "h-16"} items-center justify-between px-3 sm:px-4`}>
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => <Link key={l.to} to={l.to} className={cls} activeProps={active} activeOptions={{ exact: true }}>{l.label}</Link>)}
        </nav>
        <button className="rounded-lg p-2 transition-transform active:scale-90 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu"><span className={`block transition-transform duration-300 ${open ? "rotate-90" : ""}`}>{open ? <X /> : <Menu />}</span></button>
      </div>
      {open && (
        <nav className="animate-in fade-in slide-in-from-top-2 stagger grid gap-1 border-t border-border px-3 py-3 lg:hidden">
          {links.map((l) => <Link key={l.to} to={l.to} className={cls} activeProps={active} activeOptions={{ exact: true }} onClick={() => setOpen(false)}>{l.label}</Link>)}
        </nav>
      )}
      </div>
    </header>
  );
}
