export default function Footer() {
  return (
    <footer data-footer className="bg-forest-2 text-paper">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex items-center gap-5">
          <a
            href="#top"
            className="font-display text-[1.4rem] font-semibold tracking-[0.22em]"
            aria-label="Kopili — back to top"
          >
            KOPILI
          </a>
          <span aria-hidden="true" className="hidden h-8 w-px bg-paper/25 sm:block" />
          <p className="max-w-[220px] text-[0.82rem] leading-snug text-paper/70">
            Hosted stays and slow journeys in Northeast India.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2.5">
          {[
            ["#stay", "Stays"],
            ["#journeys", "Journeys"],
            ["#table", "Table"],
            ["#seasons", "Seasons"],
            ["#practicalities", "Practicalities"],
            ["#enquire", "Enquire"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="u-link text-sm font-medium text-paper/85 hover:text-paper"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-paper/15">
        <p className="mx-auto max-w-[1280px] px-5 py-4 text-[0.78rem] leading-relaxed text-paper/55 sm:px-8 lg:px-10">
          Concept website designed &amp; built by{" "}
          <span className="font-semibold text-paper/80">Homson</span> as a
          portfolio piece. Kopili is a fictional brand — the houses, hosts,
          portraits and prices are illustrative, and the enquiry builder
          drafts a copyable message rather than sending one.
        </p>
      </div>
    </footer>
  );
}
