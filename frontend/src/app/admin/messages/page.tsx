"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Messages() {
  const [items, setItems] = useState<any[]>([]);
  const load = () =>
    api("/admin/messages")
      .then(setItems)
      .catch(() => {});
  useEffect(() => {
    load();
  }, []);
  async function del(id: string) {
    if (!confirm("Delete this message?")) return;
    await api(`/admin/messages/${id}`, { method: "DELETE" });
    load();
  }
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Messages</h1>
      {items.length === 0 && <p className="text-slate-500">No messages yet.</p>}
      <div className="space-y-4">
        {items.map((m) => (
          <div key={m._id} className="rounded-xl border bg-white p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{m.name}</p>
                <p className="text-xs text-slate-500">
                  {[
                    m.email,
                    m.phone,
                    new Date(m.createdAt).toLocaleString("en-IN"),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <button
                className="text-sm text-red-600 hover:underline cursor-pointer"
                onClick={() => del(m._id)}
              >
                Delete
              </button>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm">{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
