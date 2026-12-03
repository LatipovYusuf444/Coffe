# Asia Scotch — premium landing sahifa

Asia Scotch qadoqlash lentalari brendining Next.js, React va TypeScript asosidagi bir sahifali sayti. Saytda haqiqiy fotosuratli katalog, banner-karusel, galereya va interaktiv 3D ko‘rinish bor, u 3 tilda ishlaydi (UZ / RU / EN).

## Ishga tushirish

```bash
npm install
npm run dev          # http://localhost:3000  → o‘zbekcha sayt (ruscha: /ru/, inglizcha: /en/)
```

Production (statik eksport, `out/` papkasi):

```bash
npm run build
npx serve@14 out -l 4173
```

## Tekshiruvlar

| Buyruq | Nima qiladi |
|---|---|
| `npm run typecheck` | TypeScript (strict) |
| `npm run lint` | ESLint (Next core-web-vitals + TS) |
| `npm test` | Vitest: filtr, forma validatsiyasi, tarjimalar mosligi, FAQ va forma komponentlari |
| `npm run test:e2e` | Playwright smoke test (avval build qilib, `serve` bilan `:4173` da ishga tushiring) |

## Tuzilma

```
src/
  app/                 [locale]/ (uz, ru, en sahifalari), (root)/ — "/" yo‘naltirish, robots, sitemap, OG rasm
  components/
    layout/            Header, mobil menyu, til/mavzu almashtirgich, Footer, BackToTop
    hero/              Hero + karusel (Embla), GSAP scroll bog‘lanishi
    three/             Protsedural 3D lenta (TapeRoll), sahnalar, 360° viewer, SVG fallback
    products/          Katalog, filtr, qidiruv, kartalar, mahsulot modali
    manufacturing/     Ishlab chiqarish bosqichlari (GSAP progress chizig‘i)
    sections/          Afzalliklar, Biz haqimizda, Hamkorlar, So‘rov, Aloqa
    forms/ faq/ ui/    So‘rov formasi, FAQ akkordeon, umumiy UI
  data/                products.ts, slides.ts, partners.ts, navigation.ts  ← kontent
  locales/             uz.ts (asosiy), ru.ts, en.ts                         ← barcha matnlar
  lib/                 site.ts (aloqa sozlamalari), inquiry.ts, i18n.ts, tape.ts, device.ts
  hooks/
tests/unit, tests/e2e
docs/3D-MODELS.md      Haqiqiy GLB modelni ulash bo‘yicha qo‘llanma
docs/IMAGES.md         Rasmlar qayerdan olingani va ularni almashtirish
```

## Haqiqiy ma’lumotlarni qo‘shish

Saytdagi kontentning hech biri o‘ylab topilmagan. Bo‘sh joylarda ochiq yozilgan “tez orada” holati ko‘rsatiladi.

- **Buyurtma shartlari** → minimal buyurtma 5 quti (`MIN_BOXES`, `src/lib/inquiry.ts`), yetkazib berish xizmati bor. Matnlari `src/locales/*.ts` → `delivery` da.
- **Aloqa** → `src/lib/site.ts` dagi `contacts`. Buyurtma telefoni: **+998 93 520 60 50**. U headerda, bannerda, katalog oynasida, so‘rov va aloqa bo‘limlarida hamda telefonda pastda suzib turadigan tugmada chiqadi. Raqamni shu yerda o‘zgartirsangiz, hamma joyda yangilanadi.
- **Sayt manzili**: `https://asia-scotch.uz` (`www.asia-scotch.uz` unga 308 bilan yo‘naltiriladi) (`src/lib/site.ts`). Boshqa manzil kerak bo‘lsa, `NEXT_PUBLIC_SITE_URL=https://...` o‘zgaruvchisi bilan almashtiriladi (canonical, sitemap va OG uchun).
- **So‘rov formasi** → `NEXT_PUBLIC_INQUIRY_ENDPOINT=https://...` (JSON `POST`; formati `src/lib/inquiry.ts` da). Bu sozlanmaguncha forma “yuborildi” deb aldamaydi. Buning o‘rniga matnni nusxalashni taklif qiladi.
- **Mahsulotlar** → `src/data/products.ts`: 10 ta mahsulot va 46 ta o‘lcham yoki rang varianti, hammasi haqiqiy fotosuratlar bilan. O‘lchamlar rulon yorlig‘idan olingan. Batafsil: `docs/IMAGES.md`.
- **Tariflar (narxlar)** → `src/data/pricing.ts` dagi `price` maydoniga yoziladi. Hozircha bo‘sh, saytda "So‘rov bo‘yicha" deb chiqadi. Tarif nomlari va imkoniyatlari `src/locales/*.ts` → `pricing.tiers` da.
- **Kompaniya rekvizitlari** → `src/lib/site.ts` dagi `company`: yuridik nom, tashkil etilgan yil, STIR, ish vaqti. To‘ldirilgan maydonlar "Biz haqimizda" bo‘limida avtomatik chiqadi.
- **Til** → sayt doim o‘zbek tilida ochiladi. Rus yoki ingliz tili faqat foydalanuvchi o‘zi tanlasa eslab qolinadi.
- **Hamkorlar** → `src/data/partners.ts` (faqat ruxsat olingan logotiplar).
- **Logotip** → `src/components/layout/Wordmark.tsx` hozircha shunchaki matnli belgi. Uni rasmiy logotip bilan almashtiring.
- **Matnlar** → `src/locales/*.ts`. FAQ va ishlab chiqarish matnlari hozircha qoralama.
