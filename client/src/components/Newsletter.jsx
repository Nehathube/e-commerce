import React from "react";

const perks = [
  "Weekly drops & limited editions",
  "Early access to private sales",
  "Styling playbooks and guides"
];

export default function Newsletter() {
  return (
    <section className="relative mt-24">
      <div className="absolute inset-x-6 top-10 -z-10 h-32 rounded-full bg-sky-500/20 blur-3xl sm:inset-x-12" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-sky-500/20 via-slate-900/80 to-indigo-500/20 px-6 py-14 shadow-[0_35px_120px_-55px_rgba(59,130,246,0.7)] sm:px-10">
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-slate-100">
              Stay in the loop
            </span>
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Join 30K+ design lovers receiving our weekly briefings
            </h2>
            <p className="text-sm text-slate-200/80 sm:text-base">
              No spam. Just curated edits, styling guidance, and early access to capsule launches tailored to your taste.
            </p>
          </div>
          <form className="w-full space-y-3 rounded-[28px] border border-white/15 bg-white/10 p-4 backdrop-blur-lg md:flex md:max-w-lg md:items-center md:gap-3 md:space-y-0">
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="h-12 w-full rounded-full border border-white/15 bg-slate-950/40 px-5 text-sm text-white placeholder:text-slate-200/60 focus:border-sky-300 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-6 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:from-sky-400 hover:to-indigo-400 md:w-auto"
            >
              Subscribe
            </button>
          </form>
        </div>
        <ul className="grid gap-3 text-sm text-slate-100 sm:grid-cols-3">
          {perks.map(perk => (
            <li key={perk} className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-center sm:justify-start">
              <span className="flex h-2 w-2 rounded-full bg-sky-300" />
              {perk}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
