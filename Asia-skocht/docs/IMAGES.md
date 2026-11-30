# Rasmlar

`public/images/products/` va `public/images/scenes/` dagi barcha rasmlar AI yordamida yaratilgan studiya vizualizatsiyalari (Figma AI, gpt-image modeli). Ular ASIA SKOCH omboridan olingan haqiqiy foto emas. Sayt ham ularni shunday ko‘rsatadi: katalogda "studiya vizualizatsiyasi", ishlab chiqarish bo‘limida "Illyustrativ tasvir" degan yozuv bor.

Rasm o‘lchamlari:

- mahsulot: `{nom}.webp` (1024²) va `{nom}-sm.webp` (512², kartalar uchun);
- sahna: `mfg-1…6.webp`, `story.webp` (1536×1024) va `-sm` (768×512, telefon uchun).

## Haqiqiy fotosuratga almashtirish

1. Yangi rasmni bir xil nom bilan WebP formatda saqlang (fon to‘q, kvadrat format tavsiya etiladi).
2. Boshqa nom ishlatsangiz, `src/data/products.ts` dagi `image` maydonini o‘zgartiring.
3. Haqiqiy foto qo‘yilgach, tegishli "vizualizatsiya" yozuvlarini `src/locales/*.ts` dan olib tashlang.

Agar fayl topilmasa, sayt buzilmaydi: o‘rniga vektor tasvir ko‘rsatiladi.
