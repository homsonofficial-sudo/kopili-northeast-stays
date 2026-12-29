import Image from "next/image";
import { hosts } from "./data";
import { ChapterHead, Icon } from "./Hero";

export function Table() {
  const features = [
    {
      icon: "home" as const,
      title: "Hosted, not staffed",
      body: "You stay with people who live here, not a hotel team.",
    },
    {
      icon: "direct" as const,
      title: "Booked direct",
      body: "Talk to the host, plan together, and get honest advice.",
    },
    {
      icon: "leaf" as const,
      title: "Small on purpose",
      body: "A few rooms, a slower pace, and a more personal stay.",
    },
  ];

  return (
    <section id="table" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.25fr_1fr] lg:gap-10">
          <div data-reveal>
            <p className="eyebrow text-clay">03 Table — cooked by the house</p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.08] tracking-tight text-forest">
              Dinner is whatever the{" "}
              <em className="font-light italic">garden decided.</em>
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-ink/70">
              Seasonal, home-cooked meals rooted in Assamese and Northeast
              Indian traditions — fresh, local and always personal.
            </p>
            <dl className="mt-6 space-y-2.5 text-sm leading-relaxed text-ink/70">
              <div>
                <dt className="inline font-semibold text-forest">Breakfast — </dt>
                <dd className="inline">pitha, curd and jaggery; tea from the garden next door.</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-forest">Dinner — </dt>
                <dd className="inline">a brass thali: dal, greens, river fish when the boats come in.</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-forest">Always — </dt>
                <dd className="inline">something fermented, something smoked, something you can&apos;t name yet.</dd>
              </div>
            </dl>
          </div>

          <figure data-reveal className="relative overflow-hidden rounded-2xl bg-paper-2 shadow-[0_10px_36px_rgba(30,58,47,0.12)]">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/table-thali.webp"
                alt="Assamese thali on a brass plate — rice, dal, greens, fish curry, lemon and chilli — with a glass of amber tea"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>

          <blockquote data-reveal>
            <span aria-hidden="true" className="font-display text-6xl leading-[0.4] text-clay">
              &ldquo;
            </span>
            <p className="mt-4 font-display text-[1.45rem] font-medium leading-snug text-forest">
              We don&apos;t have a fixed menu. We cook with what the garden
              gives, what the market brings, and what&apos;s in season.
            </p>
            <footer className="mt-4 text-sm text-ink/65">
              — Rina, host at The River Room
            </footer>
          </blockquote>
        </div>

        <div
          data-reveal
          className="mt-10 grid gap-6 border-y border-ink/10 py-7 sm:grid-cols-3"
        >
          {features.map((f) => (
            <div key={f.title} className="flex gap-4">
              <Icon name={f.icon} className="mt-0.5 h-7 w-7 shrink-0 text-forest" />
              <div>
                <h3 className="font-display text-lg font-medium text-forest">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">
                  {f.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Hosts() {
  const [couple, cloud, arup] = [hosts[0], hosts[1], hosts[2]];
  const cards = [couple, arup];

  return (
    <section id="hosts" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.35fr_1.35fr] lg:gap-10">
          <div data-reveal>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.08] tracking-tight text-forest">
              Meet your <em className="font-light italic">hosts</em>
            </h2>
            <p className="mt-4 max-w-xs leading-relaxed text-ink/70">
              Families, tea planters, home cooks, and local storytellers — the
              people who open their homes to you, from Majuli and Jorhat to the
              Cloud Cottage family above Sohra.
            </p>
          </div>

          {cards.map((host) => (
            <article
              key={host.id}
              data-reveal
              className="grid overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-[0_6px_24px_rgba(30,58,47,0.07)] sm:grid-cols-[1.15fr_1fr]"
            >
              <div className="relative min-h-[240px] bg-paper-2 sm:min-h-full">
                <Image
                  src={host.image!}
                  alt={host.imageAlt!}
                  fill
                  sizes="(min-width: 1024px) 24vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-[1.35rem] font-medium leading-tight text-forest">
                  {host.name}
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-[0.82rem] text-ink/65">
                  <Icon name="pin" className="h-3.5 w-3.5 text-clay" />
                  {host.place}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {host.special}
                </p>
                <p className="mt-3 font-display text-[0.95rem] italic leading-relaxed text-forest">
                  {host.promise}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Third host home, compact strip */}
        <div
          data-reveal
          className="mt-5 flex flex-col gap-4 rounded-2xl border border-ink/10 bg-card p-4 shadow-[0_6px_24px_rgba(30,58,47,0.05)] sm:flex-row sm:items-center"
        >
          <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-paper-2 sm:h-24 sm:w-44">
            <Image
              src={cloud.image!}
              alt={cloud.imageAlt!}
              fill
              sizes="176px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-xl font-medium text-forest">
              {cloud.name}
              <span className="ml-3 align-middle text-[0.82rem] font-normal text-ink/65">
                {cloud.place}
              </span>
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">
              {cloud.special} {cloud.promise}
            </p>
          </div>
        </div>

        <p data-reveal className="mt-5 text-[0.8rem] leading-relaxed text-ink/55">
          Kopili is a concept website, so these host profiles and portraits
          are illustrative material created for the design — no real people are
          pictured, and there are no invented guest reviews. A live version
          would introduce genuine hosts, with permission.
        </p>
      </div>
    </section>
  );
}

export function Practicalities() {
  const items = [
    {
      title: "Getting there",
      body: "Fly into Guwahati (GAU) for Meghalaya and Arunachal, or Jorhat (JRH) for Majuli and tea country. Sohra is roughly five to six hours by road from Guwahati via Shillong; Majuli is a road run to Nimati Ghat plus the Brahmaputra ferry; Jorhat's tea rows are about five to six hours east of Guwahati. Allow a travel day and let hosts arrange the car.",
    },
    {
      title: "Permits",
      body: "Assam and Meghalaya generally need no permits for Indian or foreign guests. Arunachal Pradesh requires an Inner Line Permit (Indian citizens) or Protected Area Permit (foreign nationals) — on the Eastern Hills route, paperwork is prepared before you travel. Rules change; a live booking would confirm current requirements in writing.",
    },
    {
      title: "Check-in & check-out",
      body: "Indicative rhythm: arrive from midday, leave after a slow breakfast. Ferry and hill-road days rarely run to hotel clocks, so hosts flex around your actual arrival — share your route in the enquiry.",
    },
    {
      title: "Payment & cancellation",
      body: "Direct enquiry means no platform fees and no card taken on this site. A real stay would confirm the final price, payment method and cancellation terms in the host's reply before anything is paid. An enquiry is not a confirmed reservation.",
    },
    {
      title: "Internet & accessibility",
      body: "Mobile signal is generally good in the Assam plains and patchy in the Meghalaya gorge and high hills. These are family homes — stilted rooms, stone paths, verandah steps — so step-free access varies by house. Ask in your enquiry and the host will answer honestly.",
    },
    {
      title: "Safety, seasons & packing",
      body: "Travel is weather-led: monsoon floods, landslips and ferry changes can reroute a day, so journeys keep spare time and daylight driving. October to April is best overall. Pack layers for hill evenings, shoes that can get wet, and an appetite.",
    },
  ];

  return (
    <section id="practicalities" aria-label="Practicalities" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <ChapterHead
          index="05"
          label="Practicalities — everything you need to know"
          title={
            <>
              Before you <em className="font-light italic">write.</em>
            </>
          }
          intro="Permits, roads, ferries and honest limits — the practical side of slow travel in the Northeast."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              data-reveal
              className="rounded-2xl border border-ink/10 bg-card p-5 shadow-[0_6px_24px_rgba(30,58,47,0.05)]"
            >
              <h3 className="font-display text-xl font-medium text-forest">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
