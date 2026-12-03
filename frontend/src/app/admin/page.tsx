"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Dashboard() {
  const [s, setS] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    api("/admin/stats")
      .then(setS)
      .catch(() => {});
  }, []);
  const cards: [string, string, string][] = [
    ["programs", "Programs", "/admin/programs"],
    ["news", "News & events", "/admin/news"],
    ["gallery", "Photos", "/admin/gallery"],
    ["messages", "Messages", "/admin/messages"],
  ];
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([k, label, href]) => (
          <Link
            key={k}
            href={href}
            className="rounded-xl border bg-white p-5 hover:shadow-md"
          >
            <p className="text-3xl font-bold text-brand-700">
              {s ? s[k] : "–"}
            </p>
            <p className="mt-1 text-sm text-slate-600">{label}</p>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm text-slate-500">
        Tip: start with{" "}
        <Link href="/admin/settings" className="text-brand-600 underline">
          Site settings
        </Link>{" "}
        to set your organisation name, hero banner and donation details.
      </p>
    </div>
  );
}
