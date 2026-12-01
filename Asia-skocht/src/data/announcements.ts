/**
 * Thin announcement bar above the header.
 *
 * - To publish news or a promotion, edit `messages` and change `id`
 *   (a new id shows the bar again to visitors who closed the previous one).
 * - Set `enabled: false` to hide the bar everywhere.
 * Only state facts that are true — no invented discounts or deadlines.
 */
import type { Localized } from "@/lib/i18n";
import { phoneHref, site } from "@/lib/site";

export interface Announcement {
  text: Localized;
  /** Shorter wording for phones. */
  short: Localized;
  link?: { href: string; label: Localized };
}

const L = (uz: string, ru: string, en: string): Localized => ({ uz, ru, en });

export const announcement = {
  id: "2026-12-site-update",
  enabled: true,
  /** Seconds between messages. */
  interval: 6,
  messages: [
    {
      text: L(
        "Yetkazib berish xizmati bor · Buyurtma 5 qutidan boshlanadi",
        "Есть доставка · Заказ от 5 коробок",
        "Delivery available · Orders start from 5 boxes",
      ),
      short: L(
        "Yetkazib berish · 5 qutidan",
        "Доставка · от 5 коробок",
        "Delivery · from 5 boxes",
      ),
      link: { href: "#delivery", label: L("Shartlar", "Условия", "Terms") },
    },
    {
      text: L(
        "Yangi: mahsulotlarni yonma-yon solishtiring va havolasini ulashing",
        "Новое: сравнивайте товары и делитесь ссылкой на них",
        "New: compare products side by side and share a link",
      ),
      short: L(
        "Yangi: solishtirish va ulashish",
        "Новое: сравнение и ссылки",
        "New: compare & share",
      ),
      link: { href: "#products", label: L("Katalog", "Каталог", "Catalog") },
    },
    {
      text: L(
        `Buyurtma uchun qo‘ng‘iroq qiling: ${site.contacts.phone}`,
        `Звоните для заказа: ${site.contacts.phone}`,
        `Call to order: ${site.contacts.phone}`,
      ),
      short: L(
        `${site.contacts.phone}`,
        `${site.contacts.phone}`,
        `${site.contacts.phone}`,
      ),
      link: {
        href: phoneHref ?? "#contact",
        label: L("Qo‘ng‘iroq", "Позвонить", "Call"),
      },
    },
  ] satisfies Announcement[],
};

export const ANNOUNCE_STORAGE_KEY = "asia-scotch-announce";
