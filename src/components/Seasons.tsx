"use client";

import Image from "next/image";
import { useState } from "react";
import { seasonViews } from "./data";

export default function Seasons() {
  // December in the Northeast is winter — start there.
  const [active, setActive] = useState(0);
  const current = seasonViews[active];

  return (
    <section id="seasons" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_2.6fr] lg:gap-10">
          <div data-reveal>
            <p className="eyebrow text-clay">04 Seasons — when to come</p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.08] tracking-tight text-forest">
              Find your <em className="font-light italic">season.</em>
            </h2>
            <p className="mt-4 max-w-xs leading-relaxed text-ink/70">
              Different moods, different colours, the same warm welcome. Pick a
              season to see where to go.
            </p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-2 gap-4 xl:grid-cols-4"
            role="group"
            aria-label="Seasons in Northeast India"
          >
            {seasonViews.map((season, i) => {
              const selected = i === active;
              return (
                <button
                  key={season.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  className={`group overflow-hidden rounded-2xl border bg-card text-left shadow-[0_6px_24px_rgba(30,58,47,0.06)] transition-all duration-200 hover:-translate-y-1 ${
                    selected
                      ? "border-clay/70 ring-1 ring-clay/50"
                      : "border-ink/10 hover:border-ink/25"
                  }`}
                >
                  <span className="relative block aspect-[16/10] overflow-hidden bg-paper-2">
                    <Image
                      src={season.image}
                      alt={season.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 18vw, 45vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="block font-display text-xl font-medium text-forest">
                      {season.name}
                    </span>
                    <span className="mt-0.5 block text-[0.8rem] font-medium text-ink/60">
                      {season.months}
                    </span>
                    <span className="mt-2 block text-[0.82rem] leading-relaxed text-ink/70">
                      {season.cardCopy}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={current.id}
          className="season-panel mt-6 grid gap-6 rounded-2xl border border-ink/10 bg-card p-6 shadow-[0_6px_24px_rgba(30,58,47,0.05)] lg:grid-cols-[1fr_1.6fr] lg:gap-12"
          aria-live="polite"
        >
          <div>
            <h3 className="font-display text-3xl font-medium leading-tight text-forest">
              {current.headline}
            </h3>
            <p className="mt-3 leading-relaxed text-ink/70">{current.summary}</p>
            <p className="mt-5 border-l-2 border-clay pl-4 text-sm leading-relaxed text-ink/65">
              <span className="eyebrow mb-1.5 block text-clay">Honest note</span>
              {current.caution}
            </p>
          </div>
          <div>
            {current.goFor.map((item) => (
              <article
                key={item.place}
                className="grid gap-1 border-t border-ink/10 py-4 first:border-t-0 first:pt-0 sm:grid-cols-[190px_1fr] sm:gap-6"
              >
                <h4 className="font-display text-lg font-medium text-forest">
                  {item.place}
                </h4>
                <p className="text-sm leading-relaxed text-ink/70">{item.note}</p>
              </article>
            ))}
            <a
              href="#enquire"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-px hover:bg-clay"
            >
              Enquire for {current.name.toLowerCase()}
              <span className="arrow-nudge" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
