import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Soft drifting colour blobs behind every page. */
export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-dots absolute inset-0 opacity-60" />
      <div className="animate-blob absolute -top-32 -left-24 size-[32rem] rounded-full bg-lavender/60 blur-3xl" />
      <div className="animate-blob absolute top-1/3 -right-32 size-[28rem] rounded-full bg-electric/15 blur-3xl [animation-delay:-6s]" />
      <div className="animate-blob absolute -bottom-40 left-1/3 size-[30rem] rounded-full bg-primary/15 blur-3xl [animation-delay:-12s]" />
    </div>
  );
}

/** Thin bar at the top showing how far the page is scrolled. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setP(max > 0 ? h.scrollTop / max : 0); };
    on(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return <div className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary transition-transform duration-150" style={{ transform: `scaleX(${p})` }} />;
}

/** Reveals every [data-reveal] element (cards included) as it scrolls into view. */
export function useScrollReveal() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    const scan = () => document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((el, i) => {
      (el as HTMLElement).style.setProperty("--reveal-delay", `${(i % 6) * 70}ms`);
      io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [path]);
}
