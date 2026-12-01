"use client";

import Image from "next/image";
import { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { imageUrl, products } from "@/data/products";
import { openProduct } from "@/lib/openProduct";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Tile {
  image: string;
  productId: string;
  variantId: string;
  name: string;
  label: string;
}

/**
 * Two endless rows of real product photos drifting in opposite directions.
 * CSS-only animation (paused on hover/focus, static for reduced motion).
 * Every tile opens its product.
 */
export function Gallery() {
  const { t, locale } = useI18n();

  const [rowA, rowB] = useMemo(() => {
    const perProduct: Tile[][] = products.map((p) =>
      p.variants.flatMap((v) =>
        v.images.map((image) => ({ image, productId: p.id, variantId: v.id, name: p.name[locale], label: v.label[locale] })),
      ),
    );
    // Round-robin across products so neighbouring tiles always differ.
    const tiles: Tile[] = [];
    for (let i = 0; tiles.length < perProduct.reduce((n, l) => n + l.length, 0); i++) {
      for (const list of perProduct) if (list[i]) tiles.push(list[i]!);
    }
    const a: Tile[] = [];
    const b: Tile[] = [];
    tiles.forEach((tile, i) => (i % 2 ? b : a).push(tile));
    return [a, b];
  }, [locale]);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y relative overflow-hidden">
      <div className="container-x">
        <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} description={t.gallery.description} />
      </div>
      <div className="mt-14 flex flex-col gap-4 sm:gap-5">
        <Row tiles={rowA} duration={140} />
        <Row tiles={rowB} duration={160} reverse />
      </div>
    </section>
  );
}

function Row({ tiles, duration, reverse = false }: { tiles: Tile[]; duration: number; reverse?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="group/row relative overflow-x-auto [scrollbar-width:none] motion-safe:overflow-hidden [&::-webkit-scrollbar]:hidden">
      <ul
        className="flex w-max gap-4 px-4 group-hover/row:[animation-play-state:paused] group-focus-within/row:[animation-play-state:paused] sm:gap-5"
        style={{ animation: `marquee ${duration}s linear infinite${reverse ? " reverse" : ""}` }}
      >
        {[...tiles, ...tiles].map((tile, i) => {
          const dup = i >= tiles.length;
          return (
            <li key={`${tile.image}-${i}`} aria-hidden={dup || undefined}>
              <button
                type="button"
                tabIndex={dup ? -1 : 0}
                onClick={() => openProduct(tile.productId, tile.variantId)}
                aria-label={`${t.products.details}: ${tile.name} — ${tile.label}`}
                className="group/tile relative block aspect-[3/2] w-[260px] overflow-hidden rounded-[22px] border border-line bg-[#d9e2e5] sm:w-[340px] lg:w-[400px]"
              >
                <Image
                  src={imageUrl(tile.image, "sm")}
                  alt=""
                  fill
                  sizes="400px"
                  loading="lazy"
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover/tile:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100" />
                <span className="absolute inset-x-4 bottom-4 flex translate-y-3 items-end justify-between gap-3 text-left text-white opacity-0 transition-all duration-500 group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-focus-visible/tile:translate-y-0 group-focus-visible/tile:opacity-100">
                  <span>
                    <span className="block text-sm font-semibold">{tile.name}</span>
                    <span className="block text-xs text-white/75">{tile.label}</span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#17191c]">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
