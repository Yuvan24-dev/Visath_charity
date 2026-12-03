import Link from "next/link";
import { fmtDate, getSettings, serverGet } from "@/lib/server";

const focus = [
  {
    title: "Social Welfare",
    d: "M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 11c0 5.4-7 10-7 10z",
  },
  {
    title: "Education Support",
    d: "M2 9l10-5 10 5-10 5L2 9zm4 3v4c0 1.5 3 3 6 3s6-1.5 6-3v-4",
  },
  { title: "Healthcare Assistance", d: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" },
  {
    title: "Community Development",
    d: "M12 21v-9m0 0C12 7 8 5 4 5c0 4 3 7 8 7zm0 0c0-5 4-7 8-7 0 4-3 7-8 7z",
  },
];

export default async function Home() {
  const [s, programs, news, gallery] = await Promise.all([
    getSettings(),
    serverGet<any[]>("/content/programs?limit=3", []),
    serverGet<any[]>("/content/news?limit=3", []),
    serverGet<any[]>("/content/gallery?limit=6", []),
  ]);
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        {s.heroImage && (
          <img
            src={s.heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
        )}
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:py-24 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-lime">
              {s.orgName}
            </p>
            <h1 className="script text-4xl font-bold !text-white sm:text-5xl">
              {s.heroTitle}
            </h1>
            <p className="script mt-2 text-3xl text-lime sm:text-4xl">
              {s.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/donate"
                className="btn !bg-lime !text-navy-900 hover:brightness-95"
              >
                Donate now
              </Link>
              <Link
                href="/about"
                className="btn-ghost !border-white/40 !text-white hover:!bg-white/10"
              >
                Learn more
              </Link>
            </div>
          </div>
          <div className="hidden justify-self-end rounded-2xl bg-white p-6 shadow-2xl md:block">
            <img src="/logo.png" alt={s.orgName} className="w-full max-w-sm" />
          </div>
        </div>
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="relative block h-12 w-full sm:h-16"
          aria-hidden
        >
          <path
            fill="#94c825"
            d="M0 80V40C260 10 520 10 760 36s460 24 680-10v54z"
          />
          <path
            fill="#fff"
            d="M0 80V58C280 30 560 34 800 52s440 6 640-12v40z"
          />
        </svg>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {focus.map((f) => (
            <Link
              key={f.title}
              href="/programs"
              className="group flex items-center gap-3 rounded-xl border border-brand-100 bg-brand-50 p-4 hover:border-brand-600"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brand-600 text-brand-600">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={f.d} />
                </svg>
              </span>
              <span className="text-sm font-semibold leading-tight text-navy-900">
                {f.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {programs.length > 0 && (
        <Section title="Our programs" href="/programs">
          <div className="grid gap-6 sm:grid-cols-3">
            {programs.map((p) => (
              <Link
                key={p._id}
                href="/programs"
                className="overflow-hidden rounded-xl border hover:shadow-md"
              >
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="p-4">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{p.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {news.length > 0 && (
        <Section title="Latest news & events" href="/news">
          <div className="grid gap-6 sm:grid-cols-3">
            {news.map((n) => (
              <Link
                key={n._id}
                href={`/news/${n._id}`}
                className="overflow-hidden rounded-xl border hover:shadow-md"
              >
                {n.image && (
                  <img
                    src={n.image}
                    alt={n.title}
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="p-4">
                  <p className="text-xs uppercase text-brand-600">
                    {n.kind}
                    {n.eventDate ? ` · ${fmtDate(n.eventDate)}` : ""}
                  </p>
                  <h3 className="mt-1 font-semibold">{n.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {gallery.length > 0 && (
        <Section title="Gallery" href="/gallery">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((g) => (
              <img
                key={g._id}
                src={g.image}
                alt={g.caption || ""}
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            ))}
          </div>
        </Section>
      )}

      <section className="bg-brand-50 py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="script text-3xl font-bold">
            Together for a better tomorrow
          </h2>
          <p className="mt-3 text-slate-600">
            Your support makes our work possible.
          </p>
          <Link href="/donate" className="btn mt-6">
            See how to donate
          </Link>
        </div>
      </section>
    </>
  );
}

function Section({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Link
          href={href}
          className="text-sm font-medium text-brand-600 hover:underline"
        >
          View all →
        </Link>
      </div>
      {children}
    </section>
  );
}
