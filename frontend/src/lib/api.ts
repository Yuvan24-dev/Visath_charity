// Browser-side helper. Calls /api/* on the same origin (proxied to NestJS).
export async function api<T = any>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const isForm = init.body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    credentials: "same-origin",
    ...init,
    headers: isForm
      ? init.headers
      : { "Content-Type": "application/json", ...(init.headers || {}) },
  });
  if (!res.ok) {
    let msg = "Something went wrong";
    try {
      const j = await res.json();
      msg = Array.isArray(j.message) ? j.message.join(", ") : j.message || msg;
    } catch {}
    const err: any = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return res.json();
}
