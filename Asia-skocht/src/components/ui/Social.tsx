"use client";

import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { instagramHandle, site, telegramHref, telegramLabel } from "@/lib/site";

/** Instagram glyph (outline, matches the lucide stroke style). */
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Telegram paper-plane glyph. */
export function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M21.2 3.3 2.9 10.4c-1.25.5-1.24 1.2-.23 1.51l4.7 1.47 1.8 5.53c.22.6.11.84.75.84.49 0 .71-.22.98-.49l2.36-2.3 4.9 3.62c.9.5 1.55.24 1.78-.84l3.22-15.17c.33-1.32-.5-1.92-1.36-1.53Zm-3.1 3.86-8.9 8.03-.35 3.73-1.66-5.1 10.07-6.36c.48-.3.92-.13.56.2Z" />
    </svg>
  );
}

export interface SocialLink {
  id: "telegram" | "instagram";
  href: string;
  label: string;
  value: string;
  Icon: (p: { className?: string }) => React.JSX.Element;
}

/** Verified social links from `site.ts` (only the ones that are filled). */
export function useSocialLinks(): SocialLink[] {
  const { t } = useI18n();
  const out: SocialLink[] = [];
  if (telegramHref && telegramLabel)
    out.push({
      id: "telegram",
      href: telegramHref,
      label: t.contact.telegramCta,
      value: telegramLabel,
      Icon: TelegramIcon,
    });
  if (site.contacts.instagram && instagramHandle)
    out.push({
      id: "instagram",
      href: site.contacts.instagram,
      label: t.contact.instagramCta,
      value: instagramHandle,
      Icon: InstagramIcon,
    });
  return out;
}

const brandHover = {
  telegram:
    "hover:border-[#229ED9] hover:bg-[#229ED9] hover:text-white focus-visible:bg-[#229ED9] focus-visible:text-white",
  instagram:
    "hover:border-transparent hover:bg-[linear-gradient(45deg,#f9a03f,#e1306c_45%,#833ab4)] hover:text-white focus-visible:bg-[linear-gradient(45deg,#f9a03f,#e1306c_45%,#833ab4)] focus-visible:text-white",
} as const;

/** Round icon links (header, footer). */
export function SocialIcons({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const links = useSocialLinks();
  if (!links.length) return null;
  return (
    <ul className={clsx("items-center gap-1.5", className ?? "flex")}>
      {links.map(({ id, href, label, value, Icon }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}: ${value}`}
            title={`${label} · ${value}`}
            className={clsx(
              "grid place-items-center rounded-full border border-line text-text transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5",
              size === "md" ? "size-10" : "size-9",
              brandHover[id],
            )}
          >
            <Icon className={size === "md" ? "size-[18px]" : "size-4"} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Labelled pills: “Telegramda yozish”, “Instagramda kuzatish” (drawer, product dialog, contact). */
export function SocialPills({ className }: { className?: string }) {
  const links = useSocialLinks();
  if (!links.length) return null;
  return (
    <div className={clsx("@container", className)}>
      <ul className="grid gap-2 @[30rem]:grid-cols-2">
        {links.map(({ id, href, label, value, Icon }) => (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                "group flex min-h-14 items-center gap-3 rounded-[18px] border border-line bg-surface p-2 pr-4 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow)]",
                id === "telegram"
                  ? "hover:border-[#229ED9]"
                  : "hover:border-[#e1306c]",
              )}
            >
              <span
                className={clsx(
                  "grid size-10 shrink-0 place-items-center rounded-full text-white",
                  id === "telegram"
                    ? "bg-[#229ED9]"
                    : "bg-[linear-gradient(45deg,#f9a03f,#e1306c_45%,#833ab4)]",
                )}
              >
                <Icon className="size-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {label}
                </span>
                <span className="block truncate text-xs text-muted tabular-nums">
                  {value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
