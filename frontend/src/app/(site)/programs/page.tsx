import { serverGet } from "@/lib/server";

export const metadata = { title: "Programs" };

export default async function Programs() {
  const items = await serverGet<any[]>("/content/programs", []);
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold">Our programs</h1>
      {items.length === 0 && (
        <p className="mt-6 text-slate-500">No programs published yet.</p>
      )}
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {items.map((p) => (
          <article key={p._id} className="overflow-hidden rounded-xl border">
            {p.image && (
              <img
                src={p.image}
                alt={p.title}
                className="h-56 w-full object-cover"
              />
            )}
            <div className="p-5">
              <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-700">
                {p.status}
              </span>
              <h2 className="mt-2 text-xl font-semibold">{p.title}</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                {p.description || p.summary}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
