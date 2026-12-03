"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

const nav = [
  ["/admin", "Dashboard"],
  ["/admin/programs", "Programs"],
  ["/admin/news", "News & Events"],
  ["/admin/gallery", "Gallery"],
  ["/admin/messages", "Messages"],
  ["/admin/settings", "Site settings"],
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null,
  );
  const isLogin = path === "/admin/login";

  useEffect(() => {
    if (isLogin) return;
    api("/auth/me")
      .then(setUser)
      .catch(() => router.replace("/admin/login"));
  }, [isLogin, router]);

  if (isLogin) return <>{children}</>;
  if (!user) return <p className="p-8 text-slate-500">Loading…</p>;

  async function logout() {
    await api("/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-56 shrink-0 border-r bg-white p-4">
        <img src="/logo.png" alt="Visath" className="mb-2 h-14 w-auto" />
        <p className="mb-6 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Admin panel
        </p>
        <nav className="space-y-1 text-sm">
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`block rounded-lg px-3 py-2 ${path === href ? "bg-brand-100 font-semibold text-brand-700" : "hover:bg-slate-100"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 border-t pt-4 text-xs text-slate-500">
          <p className="truncate">{user.email}</p>
          <Link href="/" target="_blank" className="mt-2 block hover:underline">
            View website ↗
          </Link>
          <button
            onClick={logout}
            className="mt-2 text-red-600 hover:underline cursor-pointer"
          >
            Log out
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-6 sm:p-8">{children}</main>
    </div>
  );
}
