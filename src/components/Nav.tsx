"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#stay", label: "Stays" },
  { href: "#journeys", label: "Journeys" },
  { href: "#table", label: "Table" },
  { href: "#seasons", label: "Seasons" },
  { href: "#practicalities", label: "Practicalities" },
  { href: "#enquire", label: "Enquire" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 text-ink backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="font-display text-[1.45rem] font-semibold tracking-[0.22em] text-forest"
          aria-label="Kopili — back to top"
        >
          KOPILI
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="u-link text-sm font-medium text-ink/80 hover:text-forest"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#enquire"
            className="group hidden items-center gap-2 rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-px hover:bg-clay-2 sm:inline-flex"
          >
            Plan your stay
            <span className="arrow-nudge" aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true" className="text-base leading-none">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-ink/10 bg-paper px-5 pb-6 pt-2 lg:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/10 py-3.5 font-display text-2xl text-forest"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#enquire"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-clay px-5 py-3.5 text-sm font-semibold text-paper"
          >
            Plan your stay <span aria-hidden="true">→</span>
          </a>
        </nav>
      )}
    </header>
  );
}

export function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const enquiry = document.getElementById("enquire");
    const footer = document.querySelector("[data-footer]");
    let enquiryIn = false;
    let footerIn = false;
    let pastHero = false;
    const update = () => setVisible(pastHero && !enquiryIn && !footerIn);

    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.65;
      update();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === enquiry) enquiryIn = e.isIntersecting;
          if (e.target === footer) footerIn = e.isIntersecting;
        }
        update();
      },
      { threshold: 0.12 }
    );
    if (enquiry) io.observe(enquiry);
    if (footer) io.observe(footer);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div
      className={`sticky-bar fixed inset-x-0 bottom-0 z-40 px-4 pb-4 md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-[130%] opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <a
        href="#enquire"
        tabIndex={visible ? 0 : -1}
        className="flex items-center justify-between rounded-full bg-forest py-3 pl-6 pr-2 text-paper shadow-[0_12px_32px_rgba(22,41,31,0.35)]"
      >
        <span className="text-sm font-semibold">Check dates &amp; enquire</span>
        <span className="rounded-full bg-clay px-4 py-2 text-sm font-semibold">
          Enquire →
        </span>
      </a>
    </div>
  );
}
