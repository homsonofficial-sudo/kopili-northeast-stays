"use client";

import Image from "next/image";
import { useState } from "react";
import { journeys } from "./data";
import { ChapterHead, Icon } from "./Hero";

/* Vertical dotted route line with stop dots + labels, as in the reference. */
function RouteLine({ stops, routeKey }: { stops: string[]; routeKey: string }) {
  const height = 190;
  const ys = stops.map(
    (_, i) => 14 + (i * (height - 28)) / Math.max(1, stops.length - 1)
  );
  const path = `M 60 ${ys[0]} C 30 ${height * 0.35}, 88 ${height * 0.6}, 60 ${ys[ys.length - 1]}`;
  return (
    <div key={routeKey} className="pointer-events-none absolute right-4 top-6 hidden sm:block" aria-hidden="true">
      <svg viewBox={`0 0 150 ${height}`} className="h-[190px] w-[150px]" role="presentation">
        <path
          d={path}
          fill="none"
          stroke="rgba(250,246,238,0.55)"
          strokeWidth="1.6"
          strokeDasharray="1 6"
          strokeLinecap="round"
        />
        <path
          className="route-line-path"
          d={path}
          fill="none"
          stroke="#e8a15c"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: 0 }}
        />
        {stops.map((s, i) => {
          const x = i === 0 || i === stops.length - 1 ? 60 : 74;
          return (
            <g key={`${s}-${i}`}>
              <circle cx={x} cy={ys[i]} r="4" fill="#faf6ee" stroke="#c96f2e" strokeWidth="2" />
              <text
                x={x + 10}
                y={ys[i] + 4}
                fill="rgba(250,246,238,0.92)"
                fontSize="11"
                fontFamily="Amulya, sans-serif"
              >
                {s}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function Journeys() {
  const [active, setActive] = useState(0);
  const current = journeys[active];

  return (
    <section id="journeys" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <ChapterHead
          index="02"
          label="Journeys — hosted routes"
          title={
            <>
              Travel at the speed of{" "}
              <em className="font-light italic">the ferry.</em>
            </>
          }
          intro="Curated, hosted journeys that connect people, places, food and landscapes — for travellers who prefer depth over distance."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.9fr_1fr]">
          {/* Featured journey panel */}
          <article
            data-reveal
            className="relative min-w-0 min-h-[380px] overflow-hidden rounded-2xl bg-forest-2 text-paper shadow-[0_10px_36px_rgba(30,58,47,0.16)] sm:min-h-[420px]"
            aria-live="polite"
          >
            {journeys.map((j, i) => (
              <Image
                key={j.id}
                src={j.image}
                alt={i === active ? j.imageAlt : ""}
                fill
                sizes="(min-width: 1024px) 62vw, 100vw"
                className="journey-img object-cover"
                style={{
                  objectPosition: j.imagePosition,
                  opacity: i === active ? 1 : 0,
                  transform: i === active ? "scale(1)" : "scale(1.05)",
                }}
                aria-hidden={i !== active}
              />
            ))}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest-2/85 via-forest-2/20 to-forest-2/35"
            />
            <RouteLine stops={current.stops} routeKey={current.id} />

            <div className="relative flex min-h-[380px] flex-col justify-end p-6 sm:min-h-[420px] sm:p-8">
              <p className="eyebrow text-paper/80">Featured journey</p>
              <h3 className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                {current.name}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-paper/90">
                {current.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-md bg-forest-2/55 px-3 py-1.5 text-[0.8rem] font-medium backdrop-blur-sm">
                  <Icon name="calendar" className="h-4 w-4" />
                  {current.nights}
                </span>
                <span className="inline-flex items-center gap-2 rounded-md bg-forest-2/55 px-3 py-1.5 text-[0.8rem] font-medium backdrop-blur-sm">
                  <Icon name="pin" className="h-4 w-4" />
                  {current.route}
                </span>
                <span className="inline-flex items-center gap-2 rounded-md bg-forest-2/55 px-3 py-1.5 text-[0.8rem] font-medium backdrop-blur-sm">
                  <Icon name="leaf" className="h-4 w-4" />
                  Best {current.season}
                </span>
              </div>
            </div>
          </article>

          {/* Selectable route rows */}
          <div data-reveal className="flex min-w-0 flex-col gap-3" role="group" aria-label="Choose a journey">
            {journeys.map((j, i) => {
              const selected = i === active;
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  className={`flex flex-1 items-center gap-4 rounded-2xl border p-3 text-left transition-all duration-200 ${
                    selected
                      ? "border-clay/60 bg-card shadow-[0_10px_30px_rgba(30,58,47,0.12)]"
                      : "border-ink/10 bg-card/70 hover:border-ink/25 hover:bg-card"
                  }`}
                >
                  <span className="relative h-[68px] w-[104px] shrink-0 overflow-hidden rounded-xl bg-paper-2">
                    <Image
                      src={j.thumb}
                      alt=""
                      fill
                      sizes="104px"
                      className="object-cover"
                      style={{ objectPosition: j.imagePosition }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.15rem] font-medium leading-tight text-forest">
                      {j.name}
                    </span>
                    <span className="mt-1 block truncate text-[0.8rem] text-ink/65">
                      {j.days} · {j.route}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      selected
                        ? "border-clay bg-clay text-paper"
                        : "border-ink/20 text-ink/60"
                    }`}
                  >
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected route detail */}
        <div
          key={current.id}
          className="season-panel mt-6 grid gap-5 border-y border-ink/10 py-6 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center"
        >
          <p className="max-w-md text-sm leading-relaxed text-ink/70">
            {current.travelNote}
          </p>
          <ul className="grid gap-2 text-sm text-ink/80 sm:grid-cols-3">
            {current.highlights.map((h) => (
              <li key={h} className="flex gap-2.5">
                <span aria-hidden="true" className="text-clay">—</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <a
            href="#enquire"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-px hover:bg-clay"
          >
            Enquire about this route
            <span className="arrow-nudge" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
