"use client";

import { useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { tapeVariants, type TapeVariant } from "@/lib/tape";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductViewer } from "@/components/three/ProductViewer";
import { VariantPicker } from "@/components/products/VariantPicker";

export function ViewerSection() {
  const { t } = useI18n();
  const [variant, setVariant] = useState<TapeVariant>("transparent");

  return (
    <section id="viewer" aria-labelledby="viewer-title" className="section-y relative border-y border-line bg-surface/40">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading id="viewer-title" eyebrow={t.viewer.eyebrow} title={t.viewer.title} description={t.viewer.description} />
          <Reveal className="mt-8">
            <p className="mb-3 text-sm font-semibold" id="viewer-variant-label">
              {t.viewer.variantLabel}
            </p>
            <VariantPicker variants={[...tapeVariants]} value={variant} onChange={setVariant} name="viewer-variant" showLabels size="md" />
          </Reveal>
        </div>
        <Reveal>
          <ProductViewer variant={variant} className="aspect-square w-full sm:aspect-[4/3.4]" />
        </Reveal>
      </div>
    </section>
  );
}
