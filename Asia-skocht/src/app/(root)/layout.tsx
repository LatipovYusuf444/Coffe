import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Asia Scotch",
  alternates: { canonical: "/uz/" },
  robots: { index: false, follow: true },
};

/** Minimal root shell for “/”, which only forwards to the visitor’s language. */
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body style={{ background: "#0f0f11", color: "#f6f5f3", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
