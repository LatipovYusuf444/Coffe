import { ImageResponse } from "next/og";
import { isLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/locales";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Asia Scotch";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "uz");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(60% 70% at 75% 45%, #3a1214 0%, #0f0f11 70%)",
          color: "#f7f5f1",
          padding: 80,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 28, letterSpacing: 10, color: "#ff5a5f" }}>Asia Scotch</div>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.08, marginTop: 28 }}>{t.meta.title.split("—")[1]?.trim() ?? t.meta.title}</div>
        </div>
        <div
          style={{
            width: 340,
            height: 340,
            borderRadius: 999,
            border: "70px solid #db1616",
            boxShadow: "0 30px 80px rgba(0,0,0,.6), inset 0 0 0 18px #e3262c",
            display: "flex",
          }}
        />
      </div>
    ),
    size,
  );
}
