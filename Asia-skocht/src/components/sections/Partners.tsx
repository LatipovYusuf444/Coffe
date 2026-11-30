"use client";

import Image from "next/image";
import { Handshake } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { partners } from "@/data/partners";
import { Reveal } from "@/components/ui/Reveal";

/** Partner logo marquee. Shows an honest empty state until real, approved logos exist. */
export function Partners() {
  const { t } = useI18n();
  return (
    <section aria-labelledby="partners-title" className="relative py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col items-center text-center">
          <p className="eyebrow">{t.partners.eyebrow}</p>
          <h2 id="partners-title" className="mt-4 text-3xl font-semibold sm:text-4xl">
            {t.partners.title}
          </h2>
        </Reveal>

        {partners.length === 0 ? (
          <Reveal className="mx-auto mt-10 flex max-w-xl flex-col items-center rounded-[26px] border border-dashed border-line-strong px-6 py-12 text-center">
            <span className="grid size-12 place-items-center rounded-full border border-line text-accent-strong">
              <Handshake aria-hidden className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{t.partners.emptyTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.partners.emptyText}</p>
          </Reveal>
        ) : (
          <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <ul className="flex w-max gap-16 py-4 hover:[animation-play-state:paused] motion-safe:animate-[marquee_40s_linear_infinite]">
              {[...partners, ...partners].map((p, i) => (
                <li key={`${p.name}-${i}`} aria-hidden={i >= partners.length} className="relative h-12 w-36 shrink-0 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
                  <Image src={p.logo} alt={p.name} fill sizes="144px" className="object-contain" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
