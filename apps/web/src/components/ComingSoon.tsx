import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-waves min-h-[80vh] text-white">
      <SiteHeader />
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 pb-24 pt-44 text-center">
        <p className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-widest">Being built this week</p>
        <h1 className="mt-5 text-5xl font-semibold">{title}</h1>
        <p className="mt-4 text-lg text-white/75">{text}</p>
        <Link href="/" className="mt-8 rounded-full bg-sun-500 px-6 py-3 font-semibold hover:bg-sun-600">← Back home</Link>
      </div>
    </section>
  );
}
