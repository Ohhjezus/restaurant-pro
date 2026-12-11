import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { FaqList } from "@/components/FaqList";
import { T } from "@/i18n";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <div className="bg-sand-50">
      <SiteHeader />
      <section className="bg-sea-950 px-5 pb-14 pt-32 text-center text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300"><T>Help</T></p>
        <h1 data-bar-title="FAQ" className="font-display mt-3 text-6xl font-semibold md:text-7xl"><T>Questions?</T></h1>
        <p className="mx-auto mt-4 max-w-md text-white/75"><T>Quick answers about booking, food and your visit.</T></p>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <FaqList />

        <div className="mt-14 rounded-3xl bg-sea-950 p-8 text-center text-white">
          <h2 className="font-display text-3xl font-semibold"><T>Still have a question?</T></h2>
          <p className="mt-2 text-white/75"><T>Our assistant replies instantly, any time, in your language.</T></p>
          <button data-open-chat="Hi! I have a question." className="mt-6 rounded-full bg-sun-500 px-6 py-3 font-semibold transition hover:bg-sun-600 text-on-cta"><T>Ask us</T></button>
        </div>
      </section>
    </div>
  );
}
