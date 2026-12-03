import { getSettings } from "@/lib/server";

export const metadata = { title: "Donate" };

export default async function Donate() {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="text-3xl font-bold">Support our work</h1>
      <p className="mt-4 whitespace-pre-line leading-7">{s.donationInfo}</p>
      {s.upiId && (
        <div className="mt-8 rounded-xl border p-5">
          <p className="text-sm text-slate-500">UPI ID</p>
          <p className="mt-1 text-lg font-semibold">{s.upiId}</p>
        </div>
      )}
      {s.bankDetails && (
        <div className="mt-4 rounded-xl border p-5">
          <p className="text-sm text-slate-500">Bank transfer</p>
          <p className="mt-1 whitespace-pre-line">{s.bankDetails}</p>
        </div>
      )}
    </div>
  );
}
