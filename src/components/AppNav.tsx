import { useState } from "react";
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
    <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
      <span className="grid size-8 place-items-center rounded-lg bg-gradient-brand shadow-glow"><Repeat2 className="size-4 text-primary-foreground" /></span>
      Skill<span className="text-gradient">Swap</span>
    </Link>
  );
}

export function AppNav() {
  const [open, setOpen] = useState(false);
  const cls = "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground";
  const active = { className: "bg-secondary text-foreground" };
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => <Link key={l.to} to={l.to} className={cls} activeProps={active} activeOptions={{ exact: true }}>{l.label}</Link>)}
        </nav>
        <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="animate-in fade-in slide-in-from-top-2 grid gap-1 border-t border-border px-4 py-3 lg:hidden">
          {links.map((l) => <Link key={l.to} to={l.to} className={cls} activeProps={active} activeOptions={{ exact: true }} onClick={() => setOpen(false)}>{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
