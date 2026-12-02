import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Search, Send } from "lucide-react";
import { conversations as initial, getStudent, type Message } from "@/data/students";
import { Avatar } from "@/components/ui-kit";
import { cn } from "@/lib/utils";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/messages")({
  head: () => pageHead("Messages — Skill Swap", "Chat with your matched skill-swap partners in your private account area."),
  component: Messages,
});

function Messages() {
  const [convos, setConvos] = useState(initial);
  const [activeId, setActiveId] = useState<string | null>(initial[0]?.id ?? null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [text, setText] = useState("");
  const [q, setQ] = useState("");
  const active = convos.find((c) => c.id === activeId);
  const partner = active ? getStudent(active.studentId) : undefined;
  const send = () => {
    const t = text.trim(); if (!t || !active) return;
    const msg: Message = { from: "me", text: t, time: "Now" };
    setConvos(convos.map((c) => (c.id === active.id ? { ...c, messages: [...c.messages, msg] } : c)));
    setText("");
  };
  const filtered = convos.filter((c) => getStudent(c.studentId)?.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="animate-in fade-in grid h-[calc(100vh-9rem)] min-h-[520px] overflow-hidden rounded-2xl border border-border bg-card/70 duration-500 md:grid-cols-[320px_minmax(0,1fr)]">
      <aside className={cn("flex min-h-0 flex-col border-r border-border", mobileOpen && "hidden md:flex")}>
        <div className="border-b border-border p-4"><h1 className="font-serif text-3xl">Messages</h1>
          <div className="relative mt-3"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search conversations" className="w-full rounded-xl border border-input bg-secondary/50 py-2 pl-9 pr-3 text-sm outline-hidden focus:border-primary" /></div>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto p-2">
          {filtered.map((c) => { const s = getStudent(c.studentId); const last = c.messages[c.messages.length - 1]; if (!s) return null; return (
            <li key={c.id}><button onClick={() => { setActiveId(c.id); setMobileOpen(true); }} className={cn("flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-secondary", c.id === activeId && "bg-secondary")}>
              <Avatar name={s.name} size="sm" />
              <div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><span className="truncate text-sm font-semibold">{s.name}</span><span className="shrink-0 text-xs text-muted-foreground">{last?.time}</span></div><p className="truncate text-xs text-muted-foreground">{last?.from === "me" ? "You: " : ""}{last?.text}</p></div>
            </button></li>
          ); })}
        </ul>
      </aside>
      <section className={cn("min-h-0 flex-col", mobileOpen ? "flex" : "hidden md:flex")}>
        {active && partner ? (
          <>
            <header className="flex items-center gap-3 border-b border-border p-4">
              <button className="md:hidden" onClick={() => setMobileOpen(false)} aria-label="Back"><ArrowLeft className="size-5" /></button>
              <Avatar name={partner.name} size="sm" />
              <div className="min-w-0"><div className="truncate font-semibold">{partner.name}</div><div className="flex items-center gap-1.5 text-xs text-success"><span className="size-1.5 rounded-full bg-success" /> Online</div></div>
            </header>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
              {active.messages.map((m, i) => (
                <div key={i} className={cn("animate-in fade-in slide-in-from-bottom-1 flex", m.from === "me" ? "justify-end" : "justify-start")}>
                  <div className={cn("max-w-[78%] rounded-2xl px-4 py-2.5 text-sm", m.from === "me" ? "rounded-br-sm bg-gradient-brand text-primary-foreground" : "rounded-bl-sm bg-secondary")}>
                    {m.text}<div className="mt-1 text-[10px] opacity-70">{m.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-border p-3">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder={`Message ${partner.name.split(" ")[0]}…`} className="flex-1 rounded-xl border border-input bg-secondary/50 px-4 py-2.5 text-sm outline-hidden focus:border-primary" />
              <button type="submit" disabled={!text.trim()} className="grid size-11 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow transition-transform hover:scale-105 disabled:opacity-50" aria-label="Send"><Send className="size-4" /></button>
            </form>
          </>
        ) : <div className="grid flex-1 place-items-center text-muted-foreground">Select a conversation</div>}
      </section>
    </div>
  );
}
