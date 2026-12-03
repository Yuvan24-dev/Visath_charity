import { serverGet } from "@/lib/server";

export const metadata = { title: "Gallery" };

export default async function Gallery() {
  const items = await serverGet<any[]>("/content/gallery", []);
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold">Gallery</h1>
      {items.length === 0 && (
        <p className="mt-6 text-slate-500">No photos yet.</p>
      )}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((g) => (
          <figure key={g._id}>
            <img
              src={g.image}
              alt={g.caption || ""}
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
            {g.caption && (
              <figcaption className="mt-1 text-xs text-slate-500">
                {g.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
