/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

/**
 * A "window" onto a photo that stays still while the page scrolls over it
 * (two layers: the page moves, the photo doesn't). Same look as CSS
 * background-attachment: fixed, but also works on iPhone Safari:
 * the photo is position:fixed and the section clips it with clip-path.
 */
export function PhotoWindow({ src, alt, className = "h-[55vh] md:h-[70vh]", shade = 0.25, children }: { src: string; alt: string; className?: string; shade?: number; children?: ReactNode }) {
  return (
    <section className={`relative [clip-path:inset(0)] ${className}`} aria-label={alt}>
      <img src={src} alt={alt} loading="lazy" className="pointer-events-none fixed inset-0 -z-10 h-[100lvh] w-full object-cover" />
      {shade > 0 && <div className="absolute inset-0 -z-10" style={{ background: `rgba(6, 30, 38, ${shade})` }} />}
      {children && <div className="relative flex h-full items-center justify-center px-5 text-center text-white">{children}</div>}
    </section>
  );
}
