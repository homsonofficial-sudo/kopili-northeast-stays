"use client";

import { useEffect, useMemo, useState } from "react";
import { inr, stays } from "./data";

const DAY = 24 * 60 * 60 * 1000;

function parseDate(value: string): Date | null {
  if (!value) return null;
  const d = new Date(`${value}T00:00:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function fmtDate(d: Date) {
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const inputCls =
  "w-full rounded-lg border border-ink/20 bg-paper px-3.5 py-2.5 text-[0.92rem] text-ink placeholder:text-ink/40 transition-colors focus:border-clay focus:outline-none";
const labelCls = "mb-1.5 block text-[0.78rem] font-semibold text-ink/70";

export default function Enquiry() {
  const [stayId, setStayId] = useState(stays[0].id);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [touched, setTouched] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState("");
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    const onPreselect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (stays.some((s) => s.id === id)) setStayId(id);
    };
    window.addEventListener("kopili:preselect-stay", onPreselect);
    return () => window.removeEventListener("kopili:preselect-stay", onPreselect);
  }, []);

  const stay = stays.find((s) => s.id === stayId) ?? stays[0];
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);
  const todayStr = today.toISOString().slice(0, 10);

  const inDate = parseDate(checkIn);
  const outDate = parseDate(checkOut);
  const nights =
    inDate && outDate ? Math.round((outDate.getTime() - inDate.getTime()) / DAY) : 0;

  const errors: Record<string, string> = {};
  if (!checkIn) errors.checkIn = "Choose a check-in date.";
  else if (inDate && inDate < today) errors.checkIn = "Check-in can't be in the past.";
  if (!checkOut) errors.checkOut = "Choose a check-out date.";
  else if (inDate && outDate && nights < 1)
    errors.checkOut = "Check-out must be after check-in — at least one night.";
  else if (nights > 30)
    errors.checkOut = "That's over 30 nights — write to the host about a long stay instead.";
  if (guests < 1 || guests > 8) errors.guests = "Between 1 and 8 guests.";
  if (!name.trim()) errors.name = "Tell the host your name.";

  const valid = Object.keys(errors).length === 0;
  const base = valid ? nights * stay.priceFrom : 0;
  const upper = valid ? Math.round((base * 1.15) / 500) * 500 : 0;

  const message = valid
    ? [
        `Hello Kopili hosts,`,
        ``,
        `I'm ${name.trim()} and I'd like to enquire about ${stay.name} in ${stay.place}, ${stay.state}.`,
        ``,
        `Check-in:  ${fmtDate(inDate!)}`,
        `Check-out: ${fmtDate(outDate!)} (${nights} night${nights === 1 ? "" : "s"})`,
        `Guests:    ${guests}`,
        `Indicative estimate: ${inr(base)} – ${inr(upper)} (${inr(stay.priceFrom)} × ${nights} nights, breakfast & dinner included; final rates confirmed by the host)`,
        ...(notes.trim() ? [``, `Notes: ${notes.trim()}`] : []),
        ``,
        `Could you confirm availability? Thank you.`,
      ].join("\n")
    : "";

  const copied = valid && copiedMessage === message && message !== "";

  async function copyMessage() {
    setTouched(true);
    if (!valid) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopiedMessage(message);
      setCopyFailed(false);
    } catch {
      setCopyFailed(true);
    }
  }

  const err = (key: string) =>
    touched && errors[key] ? (
      <p role="alert" className="mt-1.5 text-[0.82rem] text-clay-2">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="enquire" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-12 pb-16 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.5fr_0.95fr] lg:gap-10">
          {/* Left: title / copy */}
          <div data-reveal>
            <p className="eyebrow text-clay">06 Enquire — direct to the house</p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.08] tracking-tight text-forest">
              Write to the <em className="font-light italic">host,</em> not a
              platform.
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-ink/70">
              Tell us your travel plans and we&apos;ll get back to you
              personally — with availability, suggestions and a simple,
              transparent quote.
            </p>
            <ol className="mt-7 space-y-3 text-sm leading-relaxed text-ink/70">
              {[
                "Prepare your enquiry here — stay, dates, guests, estimate.",
                "Copy it and send it through your chosen channel to the host family.",
                "The host replies with availability, final price and terms.",
                "Only when you accept that reply is your stay confirmed.",
              ].map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="eyebrow pt-0.5 text-clay">0{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Centre: form card */}
          <form
            data-reveal
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              void copyMessage();
            }}
            aria-label="Enquiry builder"
            className="rounded-2xl border border-ink/10 bg-card p-5 shadow-[0_6px_24px_rgba(30,58,47,0.06)] sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-1">
                <label htmlFor="enquiry-stay" className={labelCls}>Stay</label>
                <select
                  id="enquiry-stay"
                  value={stayId}
                  onChange={(e) => setStayId(e.target.value)}
                  className={inputCls}
                >
                  {stays.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.place})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="check-in" className={labelCls}>Check-in</label>
                <input
                  id="check-in"
                  type="date"
                  min={todayStr}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className={inputCls}
                  aria-invalid={touched && !!errors.checkIn}
                />
                {err("checkIn")}
              </div>
              <div>
                <label htmlFor="check-out" className={labelCls}>Check-out</label>
                <input
                  id="check-out"
                  type="date"
                  min={checkIn || todayStr}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className={inputCls}
                  aria-invalid={touched && !!errors.checkOut}
                />
                {err("checkOut")}
              </div>
              <div>
                <label htmlFor="guests" className={labelCls}>Guests</label>
                <select
                  id="guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className={inputCls}
                  aria-invalid={touched && !!errors.guests}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} guest{n === 1 ? "" : "s"}
                    </option>
                  ))}
                </select>
                {err("guests")}
                {guests > stay.sleeps && (
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink/60">
                    {stay.name} sleeps {stay.sleepsLabel} — mention extra
                    guests in your notes and the host will advise.
                  </p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="guest-name" className={labelCls}>Your name</label>
                <input
                  id="guest-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputCls}
                  aria-invalid={touched && !!errors.name}
                />
                {err("name")}
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="notes" className={labelCls}>
                  Notes <span className="font-normal text-ink/50">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="Vegetarian food, a birthday, arriving on the evening ferry…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={`${inputCls} resize-y`}
                />
              </div>
            </div>

            {valid ? (
              <div className="mt-5">
                <label htmlFor="draft" className={labelCls}>
                  Drafted message — ready to copy
                </label>
                <textarea
                  id="draft"
                  readOnly
                  rows={9}
                  value={message}
                  className="w-full resize-y rounded-lg border border-ink/15 bg-paper p-3.5 font-mono text-[12.5px] leading-relaxed text-ink/85 focus:border-clay focus:outline-none"
                />
              </div>
            ) : (
              <p className="mt-5 rounded-lg border border-dashed border-ink/20 p-3.5 text-sm leading-relaxed text-ink/60">
                Add your dates and name, and your enquiry message will be
                drafted here, ready to copy.
              </p>
            )}
            {copyFailed && (
              <p role="alert" className="mt-3 text-sm text-clay-2">
                Copying was blocked by the browser — select the drafted
                message above and copy it manually.
              </p>
            )}
            {copied && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-clay/50 bg-clay/10 p-4"
              >
                <p className="font-display text-lg text-forest">
                  Enquiry drafted — not a reservation yet ✓
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">
                  Your message is copied and ready to send. Nothing is booked,
                  held or charged until a host replies and you accept their
                  confirmation.
                </p>
              </div>
            )}
          </form>

          {/* Right: dark summary panel */}
          <aside
            data-reveal
            aria-live="polite"
            className="rounded-2xl bg-forest p-6 text-paper shadow-[0_12px_36px_rgba(22,41,31,0.25)]"
          >
            <h3 className="font-display text-xl font-medium">Enquiry summary</h3>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-paper/65">Stay</dt>
                <dd className="text-right font-medium">
                  {stay.name} ({stay.place})
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-paper/65">Dates</dt>
                <dd className="text-right">
                  {inDate && outDate && nights >= 1
                    ? `${fmtDate(inDate)} → ${fmtDate(outDate)}`
                    : "Pick your dates"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-paper/65">Nights</dt>
                <dd>{nights >= 1 ? `${nights} night${nights === 1 ? "" : "s"}` : "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-paper/65">Guests</dt>
                <dd>{guests}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-paper/20 pt-3">
                <dt className="text-paper/65">Nightly rate (from)</dt>
                <dd>{inr(stay.priceFrom)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-paper/65">
                  {nights >= 1
                    ? `${nights} × ${inr(stay.priceFrom)}`
                    : "Nights × rate"}
                </dt>
                <dd>{valid ? inr(base) : "—"}</dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-paper/20 pt-4">
              <p className="text-sm text-paper/65">Indicative estimate</p>
              <p className="mt-1 font-display text-[1.7rem] leading-tight">
                {valid ? `${inr(base)} – ${inr(upper)}` : "—"}
              </p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-paper/60">
                Includes breakfast &amp; dinner with the host family. Final
                rates and availability will be shared by your host — nothing
                is charged here.
              </p>
            </div>

            <button
              type="button"
              onClick={() => void copyMessage()}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-clay px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-px hover:bg-clay-2"
            >
              {copied ? "Copied — paste it anywhere ✓" : "Prepare enquiry"}
              {!copied && (
                <span className="arrow-nudge" aria-hidden="true">→</span>
              )}
            </button>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-paper/55">
              Kopili is a concept site, so this prepares and copies your
              message rather than sending it — there is no real inbox behind
              it yet.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
