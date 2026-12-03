import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <img
        src="/logo.png"
        alt="Visath Charitable Foundation"
        className="h-24 w-auto"
      />
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </div>
  );
}
