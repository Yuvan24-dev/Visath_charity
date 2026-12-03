"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Fields, { Field } from "@/components/admin/Fields";

const fields: Field[] = [
  { name: "orgName", label: "Organisation name", type: "text" },
  { name: "tagline", label: "Tagline", type: "text" },
  { name: "heroTitle", label: "Home page headline", type: "text" },
  { name: "heroSubtitle", label: "Home page sub-headline", type: "text" },
  { name: "heroImage", label: "Home page banner photo", type: "image" },
  { name: "about", label: "About us", type: "textarea" },
  { name: "mission", label: "Our mission", type: "textarea" },
  { name: "donationInfo", label: "Donation message", type: "textarea" },
  { name: "upiId", label: "UPI ID", type: "text" },
  {
    name: "bankDetails",
    label: "Bank details (shown on Donate page)",
    type: "textarea",
  },
  { name: "email", label: "Contact email", type: "text" },
  { name: "phone", label: "Contact phone", type: "text" },
  { name: "address", label: "Address", type: "textarea" },
  { name: "facebook", label: "Facebook page URL", type: "text" },
  { name: "instagram", label: "Instagram URL", type: "text" },
];

export default function Settings() {
  const [v, setV] = useState<any>(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api("/admin/settings")
      .then(setV)
      .catch((e) => setMsg(e.message));
  }, []);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    try {
      await api("/admin/settings", { method: "PUT", body: JSON.stringify(v) });
      setMsg("Saved. The website updates within about 30 seconds.");
    } catch (err: any) {
      setMsg(err.message);
    }
  }
  if (!v) return <p className="text-slate-500">{msg || "Loading…"}</p>;
  return (
    <form onSubmit={save} className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Site settings</h1>
      <div className="rounded-xl border bg-white p-6">
        <Fields fields={fields} values={v} onChange={setV} />
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button className="btn">Save settings</button>
        {msg && <span className="text-sm text-slate-600">{msg}</span>}
      </div>
    </form>
  );
}
