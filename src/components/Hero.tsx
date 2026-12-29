import Image from "next/image";

/* Small inline line icons (no emoji), drawn in the reference's style. */
export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "leaf" | "mountain" | "pin" | "users" | "calendar" | "home" | "direct" | "arrow";
  className?: string;
}) {
  const paths: Record<string, React.ReactNode> = {
    leaf: (
      <>
        <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" />
        <path d="M5 19c3-5 7-9 11-11" />
      </>
    ),
    mountain: (
      <>
        <path d="M3 19 9 8l4 6 3-4 5 9H3Z" />
        <path d="M9 8l1.6 2.4L12 9" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S13.9 16 14.5 19" />
        <path d="M16 5.6a3 3 0 0 1 0 5.3M17.5 14.7c1.7.6 2.7 2 3 4.3" />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5.5" width="16" height="15" rx="2" />
        <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M6.5 9.5V20h11V9.5" />
        <path d="M10 20v-5h4v5" />
      </>
    ),
    direct: (
      <>
        <rect x="4" y="5.5" width="16" height="15" rx="2" />
        <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 15h3M8 18h5" />
      </>
    ),
    arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function ChapterHead({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <div data-reveal className="mb-7 grid items-end gap-4 sm:mb-9 lg:grid-cols-[1fr_auto]">
      <div>
        <p className="eyebrow text-clay">
          {index} {label}
        </p>
        <h2 className="mt-2.5 max-w-2xl font-display text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.08] tracking-tight text-forest">
          {title}
        </h2>
      </div>
      {intro && (
        <p className="max-w-sm text-sm leading-relaxed text-ink/65 lg:pb-1 lg:text-right">
          {intro}
        </p>
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      data-hero
      className="relative flex min-h-[78svh] flex-col overflow-hidden bg-paper lg:min-h-[calc(100svh-65px)] lg:max-h-[820px]"
    >
      <div className="absolute inset-0">
        <div data-hero-img className="absolute inset-0 will-change-transform">
          <Image
            src="/images/hero-dawn.webp"
            alt="Dawn over a misty river and layered hills in Northeast India, a small boat on the water and a warm lodge verandah on the right"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center] lg:object-center"
          />
        </div>
        {/* Pale wash on the left keeps dark-green type readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-paper/85 via-paper/35 to-transparent lg:from-paper/70 lg:via-paper/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper/55 to-transparent"
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 pb-8 pt-12 sm:px-8 lg:px-10 lg:pt-16">
        <p data-hero-fade className="text-[0.8rem] font-semibold tracking-wide text-clay-2">
          Assam · Meghalaya · Arunachal Pradesh
        </p>

        <h1 className="mt-4 max-w-xl font-display text-[clamp(2.55rem,11vw,4.25rem)] font-medium leading-[1.04] tracking-tight text-forest lg:max-w-[34rem] lg:text-[clamp(3.4rem,4.6vw,4.35rem)]">
          <span className="block overflow-hidden pb-1">
            <span data-hero-line className="block lg:whitespace-nowrap">
              Sleep where the
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              data-hero-line
              className="block pl-[0.1em] sm:pl-[0.22em] lg:whitespace-nowrap"
            >
              river <em className="font-light italic">slows down.</em>
            </span>
          </span>
        </h1>

        <p
          data-hero-fade
          className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink/80 sm:text-base"
        >
          Hosted stays and slow journeys in Northeast India — river islands,
          misty hills, tea gardens, and warm homes with people who call this
          land home.
        </p>

        <div data-hero-fade className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#stay"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-px hover:bg-forest-2"
          >
            Explore stays
            <span className="arrow-nudge" aria-hidden="true">→</span>
          </a>
          <a
            href="#journeys"
            className="inline-flex items-center gap-2 rounded-full border border-forest/45 bg-paper/40 px-6 py-3 text-sm font-semibold text-forest backdrop-blur-sm transition-all duration-200 hover:-translate-y-px hover:border-forest hover:bg-paper/70"
          >
            View journeys
          </a>
        </div>

        <dl
          data-hero-fade
          className="mt-auto grid max-w-xl grid-cols-[0.95fr_1.1fr_1.25fr] gap-2 pt-14 text-forest sm:grid-cols-3 sm:gap-4"
        >
          {(
            [
              ["leaf", "Best season", "Oct – Apr"],
              ["mountain", "Altitude", "84 – 3,048 m"],
              ["pin", "From Guwahati", "2 – 9 hrs by road & ferry"],
            ] as const
          ).map(([icon, k, v]) => (
            <div key={k} className="flex items-start gap-1.5 sm:gap-2.5">
              <Icon
                name={icon}
                className="mt-0.5 h-4 w-4 shrink-0 text-forest/80 sm:h-5 sm:w-5"
              />
              <div className="min-w-0">
                <dt className="whitespace-nowrap text-[0.62rem] font-medium leading-tight text-ink/65 sm:text-[0.72rem]">
                  {k}
                </dt>
                <dd className="mt-0.5 text-[0.72rem] font-semibold leading-snug sm:text-[0.82rem]">
                  {k === "Altitude" ? (
                    <span className="whitespace-nowrap">{v}</span>
                  ) : k === "From Guwahati" ? (
                    <>
                      <span className="block whitespace-nowrap">2 – 9 hrs</span>
                      <span className="block whitespace-nowrap">by road &amp; ferry</span>
                    </>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
