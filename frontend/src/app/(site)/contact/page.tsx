"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | string>(
    "idle",
  );
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      await api("/messages", { method: "POST", body: JSON.stringify(f) });
      setState("done");
      setF({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      setState(err.message);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-14">
      <h1 className="text-3xl font-bold">Contact us</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <input
          className="input"
          placeholder="Your name *"
          required
          value={f.name}
          onChange={set("name")}
        />
        <input
          className="input"
          type="email"
          placeholder="Email"
          value={f.email}
          onChange={set("email")}
        />
        <input
          className="input"
          placeholder="Phone"
          value={f.phone}
          onChange={set("phone")}
        />
        <textarea
          className="input"
          rows={5}
          placeholder="Your message *"
          required
          value={f.message}
          onChange={set("message")}
        />
        <button className="btn" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        {state === "done" && (
          <p className="text-sm text-brand-700">
            Thank you! We will get back to you soon.
          </p>
        )}
        {state !== "idle" && state !== "sending" && state !== "done" && (
          <p className="text-sm text-red-600">{state}</p>
        )}
      </form>
    </div>
  );
}
