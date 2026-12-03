import { getSettings } from "@/lib/server";

export const metadata = { title: "About us" };

export default async function About() {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-bold">About {s.orgName}</h1>
      <p className="mt-6 whitespace-pre-line leading-7">{s.about}</p>
      {s.mission && (
        <>
          <h2 className="mt-10 text-xl font-semibold">Our mission</h2>
          <p className="mt-3 whitespace-pre-line leading-7">{s.mission}</p>
        </>
      )}
    </div>
  );
}
