import type { Metadata } from "next";
// @ts-expect-error CSS imports are handled by Next.js.
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Visath Charitable Foundation",
    template: "%s | Visath Charitable Foundation",
  },
  description: "Together for Humanity, Together for a Better Tomorrow.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
