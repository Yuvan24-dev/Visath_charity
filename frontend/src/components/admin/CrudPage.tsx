"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import Fields, { Field } from "./Fields";

type Props = {
  title: string;
  resource: string;
  fields: Field[];
  columns: { key: string; label: string; image?: boolean }[];
};

export default function CrudPage({ title, resource, fields, columns }: Props) {
  const [items, setItems] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(
    () =>
      api(`/admin/content/${resource}`)
        .then(setItems)
        .catch((e) => setError(e.message)),
    [resource],
  );
  useEffect(() => {
    load();
  }, [load]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const { _id, createdAt, updatedAt, __v, ...body } = editing;
      if (_id)
        await api(`/admin/content/${resource}/${_id}`, {
          method: "PUT",
          body: JSON.stringify(body),
        });
      else
        await api(`/admin/content/${resource}`, {
          method: "POST",
          body: JSON.stringify(body),
        });
      setEditing(null);
      await load();
    } catch (e: any) {
      setError(e.message);
    }
    setSaving(false);
  }

  async function remove(id: string) {
    if (!confirm("Delete this item permanently?")) return;
    await api(`/admin/content/${resource}/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        <button
          className="btn"
          onClick={() => {
            setError("");
            setEditing({ published: true });
          }}
        >
          + Add new
        </button>
      </div>
      {error && !editing && (
        <p className="mb-4 text-sm text-red-600">{error}</p>
      )}

      {editing && (
        <form
          onSubmit={save}
          className="mb-8 max-w-2xl rounded-xl border bg-white p-6"
        >
          <h2 className="mb-4 font-semibold">
            {editing._id ? "Edit" : "New"} item
          </h2>
          <Fields fields={fields} values={editing} onChange={setEditing} />
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          <div className="mt-6 flex gap-3">
            <button className="btn" disabled={saving}>
              {saving ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-3">
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3">Visible</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 2}
                  className="px-4 py-8 text-center text-slate-400"
                >
                  Nothing here yet.
                </td>
              </tr>
            )}
            {items.map((it) => (
              <tr key={it._id} className="border-b last:border-0">
                {columns.map((c) => (
                  <td key={c.key} className="px-4 py-3">
                    {c.image ? (
                      it[c.key] ? (
                        <img
                          src={it[c.key]}
                          alt=""
                          className="h-12 w-16 rounded object-cover"
                        />
                      ) : (
                        "—"
                      )
                    ) : (
                      it[c.key] || "—"
                    )}
                  </td>
                ))}
                <td className="px-4 py-3">{it.published ? "Yes" : "Hidden"}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <button
                    className="mr-3 text-brand-600 hover:underline cursor-pointer"
                    onClick={() => {
                      setError("");
                      setEditing(it);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-600 hover:underline cursor-pointer"
                    onClick={() => remove(it._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
