import Link from "next/link";
import { getSettings } from "@/lib/server";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/programs", "Programs"],
  ["/news", "News & Events"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact"],
];

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const s = await getSettings();
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2">
          <Link href="/" aria-label={s.orgName}>
            <img src="/logo.png" alt={s.orgName} className="h-14 w-auto" />
          </Link>
          <nav className="flex flex-wrap items-center gap-5 text-sm font-medium text-navy-900">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="hover:text-brand-600">
                {label}
              </Link>
            ))}
            <Link href="/donate" className="btn !py-2">
              Donate
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="relative mt-16 bg-navy-900 text-sm text-white/80">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="absolute -top-[59px] left-0 h-[60px] w-full text-navy-900"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0 60V30C240 0 480 0 720 25s480 30 720 5v30z"
          />
          <path
            fill="#94c825"
            opacity=".9"
            d="M0 60V44C200 20 420 18 640 38s520 24 800-4v26z"
          />
          <path
            fill="currentColor"
            d="M0 60V50C260 30 480 32 720 46s500 8 720-8v22z"
          />
        </svg>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
          <div>
            <span className="inline-block rounded-lg bg-white p-2">
              <img src="/logo.png" alt={s.orgName} className="h-14 w-auto" />
            </span>
            <p className="script mt-3 text-base text-white">{s.tagline}</p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-white">Contact</p>
            {s.address && <p className="whitespace-pre-line">{s.address}</p>}
            {s.phone && <p>{s.phone}</p>}
            {s.email && <p>{s.email}</p>}
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-white">Follow us</p>
            {s.facebook && (
              <a className="block hover:underline" href={s.facebook}>
                Facebook
              </a>
            )}
            {s.instagram && (
              <a className="block hover:underline" href={s.instagram}>
                Instagram
              </a>
            )}
            <Link
              href="/donate"
              className="mt-3 inline-block rounded-lg bg-lime px-4 py-2 font-semibold text-navy-900 hover:brightness-95"
            >
              Donate
            </Link>
          </div>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-white/60">
          © {new Date().getFullYear()} {s.orgName}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
