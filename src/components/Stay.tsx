"use client";

import Image from "next/image";
import { inr, stays } from "./data";
import { ChapterHead, Icon } from "./Hero";

export function preselectStay(id: string) {
  window.dispatchEvent(new CustomEvent("kopili:preselect-stay", { detail: id }));
  document
    .getElementById("enquire")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Stay() {
  return (
    <section id="stay" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <ChapterHead
          index="01"
          label="Stay — three hosted houses"
          title={
            <>
              Rooms with a <em className="font-light italic">host,</em> not a
              front desk.
            </>
          }
          intro="Three characterful homes across the region — each hosted, personal, and deeply rooted in its landscape."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {stays.map((stay) => (
            <article
              key={stay.id}
              data-reveal
              className="room-card flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-[0_6px_24px_rgba(30,58,47,0.07)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
                <Image
                  src={stay.image}
                  alt={stay.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="room-img object-cover"
                  style={{ objectPosition: stay.imagePosition }}
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.45rem] font-medium leading-tight tracking-tight text-forest">
                    {stay.name}
                  </h3>
                  <p className="whitespace-nowrap text-[0.82rem] text-ink/65">
                    <span className="font-display text-[1.05rem] font-medium text-forest">
                      {inr(stay.priceFrom)}
                    </span>{" "}
                    / night
                  </p>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.82rem] text-ink/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="pin" className="h-3.5 w-3.5 text-clay" />
                    {stay.place}, {stay.state}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="users" className="h-4 w-4 text-ink/55" />
                    Sleeps {stay.sleepsLabel}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {stay.blurb}
                </p>

                <details className="group mt-3 text-sm">
                  <summary className="cursor-pointer list-none font-medium text-forest underline decoration-clay/60 decoration-1 underline-offset-4 hover:decoration-clay [&::-webkit-details-marker]:hidden">
                    Getting there &amp; nearby
                  </summary>
                  <p className="mt-2 leading-relaxed text-ink/65">{stay.access}</p>
                  <p className="mt-1.5 leading-relaxed text-ink/65">{stay.nearby}</p>
                </details>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 [margin-top:auto]">
                  <span className="inline-flex items-center gap-2 pt-0 text-[0.82rem] text-ink/70">
                    <Icon name="calendar" className="h-4 w-4 text-ink/55" />
                    Best season: {stay.bestSeason}
                  </span>
                  <button
                    type="button"
                    onClick={() => preselectStay(stay.id)}
                    aria-label={`Enquire about ${stay.name}, ${stay.place}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay text-paper transition-all duration-200 hover:-translate-y-px hover:bg-clay-2"
                  >
                    <Icon name="arrow" className="h-[18px] w-[18px]" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p data-reveal className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/60">
          Prices are indicative, per room per night, including breakfast and
          dinner with the host family. No platform fees — the enquiry goes
          straight to the house.
        </p>
      </div>
    </section>
  );
}
