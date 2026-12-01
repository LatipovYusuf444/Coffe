"use client";

import { ArrowRight, AtSign, Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import {
  hasAnyContact,
  instagramHandle,
  site,
  telegramHref,
  telegramLabel,
} from "@/lib/site";
import {
  InstagramIcon,
  SocialPills,
  TelegramIcon,
} from "@/components/ui/Social";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CallCard } from "@/components/ui/CallButton";

/** Only verified details from `src/lib/site.ts` are shown — nothing is invented. */
export function Contact() {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const c = site.contacts;
  const address = c.address?.[locale] ?? c.address?.uz ?? null;

  const items: {
    icon: (p: { className?: string }) => React.ReactNode;
    label: string;
    value: string;
    href?: string;
  }[] = [];
  if (c.phone)
    items.push({
      icon: Phone,
      label: t.contact.phone,
      value: c.phone,
      href: `tel:${c.phone.replace(/[^\d+]/g, "")}`,
    });
  if (c.email)
    items.push({
      icon: Mail,
      label: t.contact.email,
      value: c.email,
      href: `mailto:${c.email}`,
    });
  if (address)
    items.push({ icon: MapPin, label: t.contact.address, value: address });
  if (telegramHref && telegramLabel)
    items.push({
      icon: TelegramIcon,
      label: "Telegram",
      value: telegramLabel,
      href: telegramHref,
    });
  if (c.whatsapp)
    items.push({
      icon: AtSign,
      label: "WhatsApp",
      value: `+${c.whatsapp}`,
      href: `https://wa.me/${c.whatsapp}`,
    });
  if (c.instagram && instagramHandle)
    items.push({
      icon: InstagramIcon,
      label: "Instagram",
      value: instagramHandle,
      href: c.instagram,
    });

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-y relative"
    >
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.description}
          />
          <Reveal className="mt-8">
            <Button size="lg" onClick={() => requestQuote()}>
              {t.contact.toForm}
              <ArrowRight aria-hidden className="size-4" />
            </Button>
          </Reveal>
          <Reveal className="mt-6 max-w-md">
            <CallCard />
            <SocialPills className="mt-3" />
          </Reveal>
        </div>

        <Reveal className="flex flex-col gap-4">
          {hasAnyContact() ? (
            <ul className="divide-y divide-line rounded-[26px] border border-line bg-surface">
              {items.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4 p-5 sm:p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-accent-strong">
                    <Icon aria-hidden className="size-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs tracking-wide text-muted uppercase">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="block truncate text-lg font-semibold hover:text-accent-strong"
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-lg font-semibold">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[26px] border border-dashed border-line-strong p-8 sm:p-10">
              <span className="grid size-12 place-items-center rounded-full border border-line text-accent-strong">
                <Phone aria-hidden className="size-5" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">
                {t.contact.pendingTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                {t.contact.pendingText}
              </p>
            </div>
          )}
          {address && c.mapEmbedUrl && (
            <iframe
              title={t.contact.mapTitle}
              src={c.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[16/10] w-full rounded-[26px] border border-line grayscale-[0.4]"
            />
          )}
        </Reveal>
      </div>
    </section>
  );
}
