"use client";

import { useI18n } from "@/components/providers/I18nProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { CallCard } from "@/components/ui/CallButton";

export function InquirySection() {
  const { t } = useI18n();
  return (
    <section id="inquiry" aria-labelledby="inquiry-title" className="section-y relative overflow-hidden border-y border-line bg-surface/40">
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading id="inquiry-title" eyebrow={t.inquiry.eyebrow} title={t.inquiry.title} description={t.inquiry.description} />
          <Reveal className="mt-8 max-w-md">
            <p className="mb-3 text-sm text-muted">{t.inquiry.orCall}</p>
            <CallCard />
          </Reveal>
        </div>
        <Reveal className="rounded-[28px] border border-line bg-bg p-5 shadow-[var(--shadow)] sm:p-8 lg:p-10">
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
