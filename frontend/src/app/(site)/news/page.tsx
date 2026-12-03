import Link from "next/link";
import { fmtDate, serverGet } from "@/lib/server";

export const metadata = { title: "News & Events" };

export default async function News() {
  const items = await serverGet<any[]>("/content/news", []);
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-3xl font-bold">News & events</h1>
      {items.length === 0 && (
        <p className="mt-6 text-slate-500">Nothing published yet.</p>
      )}
      <div className="mt-8 space-y-6">
        {items.map((n) => (
          <Link
            key={n._id}
            href={`/news/${n._id}`}
            className="flex gap-4 rounded-xl border p-4 hover:shadow-md"
          >
            {n.image && (
              <img
                src={n.image}
                alt=""
                className="h-28 w-40 shrink-0 rounded-lg object-cover"
              />
            )}
            <div>
              <p className="text-xs uppercase text-brand-600">
                {n.kind}
                {n.eventDate ? ` · ${fmtDate(n.eventDate)}` : ""}
              </p>
              <h2 className="mt-1 text-lg font-semibold">{n.title}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                {n.body}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
