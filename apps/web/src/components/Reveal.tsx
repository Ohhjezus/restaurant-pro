"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

type State = "in" | "below" | "above";

/**
 * Scroll reveal in both directions:
 * scrolling down → photos rise in from the bottom and leave through the top;
 * scrolling up   → they drop in from the top and leave through the bottom.
 */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State | undefined>(undefined); // undefined = visible (no JS / first paint)

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = (r: DOMRect, visible: boolean) => setState(visible ? "in" : r.top > 0 ? "below" : "above");
    const r = el.getBoundingClientRect();
    place(r, r.top < window.innerHeight * 0.92 && r.bottom > 0);
    const io = new IntersectionObserver(
      ([e]) => place(e.boundingClientRect, e.isIntersecting),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // Outer box is what we watch (never clipped); inner box is what moves.
    <div ref={ref} className={className}>
      <div data-reveal={state} style={{ transitionDelay: state === "in" ? `${delay}ms` : "0ms" }} className={`reveal ${className.includes("h-full") ? "h-full" : ""} ${className.includes("overflow-hidden") ? "overflow-hidden" : ""}`}>
        {children}
      </div>
    </div>
  );
}
