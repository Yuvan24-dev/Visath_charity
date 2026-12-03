import { notFound } from "next/navigation";
import { fmtDate, serverGet } from "@/lib/server";

export default async function NewsDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const n = await serverGet<any | null>(`/content/news/${id}`, null);
  if (!n || n.statusCode) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-xs uppercase text-brand-600">
        {n.kind}
        {n.eventDate ? ` · ${fmtDate(n.eventDate)}` : ""}
      </p>
      <h1 className="mt-2 text-3xl font-bold">{n.title}</h1>
      {n.image && (
        <img src={n.image} alt={n.title} className="mt-6 w-full rounded-xl" />
      )}
      <p className="mt-6 whitespace-pre-line leading-7">{n.body}</p>
    </article>
  );
}
