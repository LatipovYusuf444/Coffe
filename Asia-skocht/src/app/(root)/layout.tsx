import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "ASIA SCOTCH",
  alternates: { canonical: "/uz/" },
  robots: { index: false, follow: true },
};

/** Minimal root shell for “/”, which only forwards to the visitor’s language. */
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body style={{ background: "#101114", color: "#f7f5f1", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
