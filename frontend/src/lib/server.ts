// Server-side data helpers for the public site (talks to the NestJS API directly).
const BACKEND = process.env.BACKEND_URL || "http://localhost:4000";

export async function serverGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${BACKEND}/api${path}`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export type Settings = Record<string, string>;
export const defaults: Settings = {
  orgName: "Visath Charitable Foundation",
  tagline: "Together for Humanity, Together for a Better Tomorrow",
  heroTitle: "Together for Humanity",
  heroSubtitle: "Together for a Better Tomorrow.",
  heroImage: "",
  about: "Tell your story here from the admin panel (Settings).",
  mission: "",
  email: "",
  phone: "",
  address: "",
  donationInfo:
    "Donation details will appear here once added from the admin panel.",
  upiId: "",
  bankDetails: "",
  facebook: "",
  instagram: "",
};

export async function getSettings(): Promise<Settings> {
  const s = await serverGet<Settings>("/settings", {});
  return { ...defaults, ...s };
}

export const fmtDate = (d?: string) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
