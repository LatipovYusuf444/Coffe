/**
 * Global site configuration.
 *
 * IMPORTANT: every business contact field below is intentionally `null`.
 * Fill them ONLY with verified Asia Scotch details. Components hide or show an
 * honest "to be added" state while a value is missing — nothing is invented.
 */
export interface SiteConfig {
  name: string;
  /** Public production URL (no trailing slash). Used for canonical, sitemap and OG. */
  url: string;
  contacts: {
    phone: string | null; // e.g. "+998 90 000 00 00"
    email: string | null;
    address: Partial<Record<"uz" | "ru" | "en", string>> | null;
    /** Google Maps embed URL — only when the address above is real. */
    mapEmbedUrl: string | null;
    telegram: string | null; // username without @, or a phone number like "+998 93 520 60 50"
    whatsapp: string | null; // digits only, international format
    instagram: string | null; // full URL
  };
  /**
   * Company details (rekvizitlar). Shown in “Biz haqimizda” only when filled.
   * Fill with official data, e.g. legalName: "“Asia Scotch” MChJ", founded: "2018".
   */
  company: {
    legalName: string | null;
    founded: string | null;
    tin: string | null; // STIR / INN
    workingHours: Partial<Record<"uz" | "ru" | "en", string>> | null; // e.g. { uz: "Du–Sha, 9:00–18:00" }
  };
  /**
   * Search engine ownership tags (only the code inside content="…").
   * Not needed when the site is verified with a DNS TXT record instead.
   */
  verification: { google: string | null; yandex: string | null };
  /** Optional HTTPS endpoint that accepts inquiry JSON (see src/lib/inquiry.ts). */
  inquiryEndpoint: string | null;
}

export const site: SiteConfig = {
  name: "Asia Scotch",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://asia-scotch.uz").replace(
    /\/$/,
    "",
  ),
  contacts: {
    phone: "+998 93 520 60 50",
    email: null,
    address: null,
    mapEmbedUrl: null,
    telegram: "+998 93 520 60 50",
    whatsapp: null,
    instagram: "https://www.instagram.com/scotch_asia/",
  },
  company: {
    legalName: null,
    founded: null,
    tin: null,
    workingHours: null,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || null,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || null,
  },
  inquiryEndpoint: process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || null,
};

export const hasAnyContact = (c = site.contacts) =>
  Boolean(
    c.phone || c.email || c.address || c.telegram || c.whatsapp || c.instagram,
  );

/** `tel:` link for the order phone, e.g. "tel:+998935206050". */
export const phoneHref = site.contacts.phone
  ? `tel:${site.contacts.phone.replace(/[^\d+]/g, "")}`
  : null;

/** Telegram chat link: t.me/<username> or t.me/+<phone digits>. */
export const telegramHref = (() => {
  const v = site.contacts.telegram?.trim();
  if (!v) return null;
  if (v.startsWith("+")) return `https://t.me/+${v.replace(/\D/g, "")}`;
  return `https://t.me/${v.replace(/^@/, "")}`;
})();

/** How the Telegram contact is shown: the phone number or @username. */
export const telegramLabel = (() => {
  const v = site.contacts.telegram?.trim();
  if (!v) return null;
  return v.startsWith("+") ? v : `@${v.replace(/^@/, "")}`;
})();

/** “@scotch_asia” from the Instagram URL. */
export const instagramHandle = site.contacts.instagram
  ? `@${site.contacts.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/[/?#].*$/, "")}`
  : null;
