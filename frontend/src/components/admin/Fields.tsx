"use client";
import ImageField from "./ImageField";

export type Field = {
  name: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "image"
    | "select"
    | "date"
    | "number"
    | "checkbox";
  options?: string[];
  required?: boolean;
};

export default function Fields({
  fields,
  values,
  onChange,
}: {
  fields: Field[];
  values: any;
  onChange: (v: any) => void;
}) {
  const set = (name: string, v: any) => onChange({ ...values, [name]: v });
  return (
    <div className="space-y-4">
      {fields.map((f) => (
        <div key={f.name} className="block text-sm">
          {" "}
          <span className="mb-1 block font-medium">
            {f.label}
            {f.required && " *"}
          </span>
          {f.type === "textarea" && (
            <textarea
              className="input"
              rows={5}
              value={values[f.name] ?? ""}
              onChange={(e) => set(f.name, e.target.value)}
            />
          )}
          {f.type === "image" && (
            <ImageField
              value={values[f.name] ?? ""}
              onChange={(u) => set(f.name, u)}
            />
          )}
          {f.type === "select" && (
            <select
              className="input"
              value={values[f.name] ?? f.options?.[0]}
              onChange={(e) => set(f.name, e.target.value)}
            >
              {f.options!.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          )}
          {f.type === "checkbox" && (
            <input
              type="checkbox"
              checked={values[f.name] ?? true}
              onChange={(e) => set(f.name, e.target.checked)}
            />
          )}
          {(f.type === "text" || f.type === "date" || f.type === "number") && (
            <input
              className="input"
              type={f.type}
              required={f.required}
              value={values[f.name] ?? ""}
              onChange={(e) =>
                set(
                  f.name,
                  f.type === "number" ? Number(e.target.value) : e.target.value,
                )
              }
            />
          )}
        </div>
      ))}
    </div>
  );
}
