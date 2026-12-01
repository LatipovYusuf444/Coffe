# Rasmlar

## Katalog: haqiqiy fotosuratlar

`public/images/catalog/` papkasida Asia Scotch mahsulotlarining haqiqiy studiya fotosuratlari bor: 75 ta rasm, har biri ikki o‘lchamda.

- `{nom}.webp`: 1600×1067, mahsulot oynasi va banner uchun.
- `{nom}-sm.webp`: 720×480, kartalar, galereya va kichik rasmlar uchun.

Hamma rasmlar 3:2 nisbatga keltirilgan, oq hoshiyalari avtomatik kesilgan.

Qaysi rasm qaysi mahsulot va o‘lchamga tegishli ekani `src/data/products.ts` faylidagi `variants[].images` ro‘yxatida ko‘rsatilgan.

Nomlash tartibi:

| Nom | Ma’nosi |
|---|---|
| `clear-36x75` | shaffof lenta, 36 mm × 75 m (yorliqda: 3,6×75) |
| `logo-…` | logotipli lenta |
| `office-<rang>-…` | ofis lentasi |
| `insul-…` | izolenta |
| `jumbo-…` | sanoat rulonlari |
| `aluminum-…`, `hazard-…`, `foam` | maxsus lentalar |

**OLMAZOR yorliqlari.** Quyidagi rulonlarning yorlig‘ida “Asia Scotch” emas, “OLMAZOR” yozilgan: 36×250, 45×200, 60×150, 60×250 va 60×300. Ichki vtulkada esa baribir Asia Scotch yozuvi bor. Katalogda ular “Yorliq: OLMAZOR” deb belgilangan (`privateLabel`). Ularni olib tashlash uchun `products.ts` faylidagi tegishli `size(…)` qatorini o‘chiring.

## Yangi rasm qo‘shish

1. Rasmni 3:2 nisbatda WebP formatga o‘tkazing (`{nom}.webp` va `{nom}-sm.webp`).
2. Uni `public/images/catalog/` papkasiga qo‘ying.
3. `src/data/products.ts` faylidagi kerakli variantning `images` ro‘yxatiga rasm nomini yozing.

Galereya va banner yangi rasmni avtomatik oladi.

## Illyustrativ tasvirlar

`public/images/scenes/` papkasidagi ishlab chiqarish va “Biz haqimizda” tasvirlari AI yordamida yaratilgan. Saytda ular “Illyustrativ tasvir” deb belgilangan. Zavodning haqiqiy fotosuratlari bo‘lsa, ularni shu nomlar bilan almashtiring.

## Logo

Asia Scotch logosi asl rasm asosida aniq vektor shaklda qayta chizilgan. Ranglar asl logodagidek: qizil `#DB1616`, yozuv `#DA0000`. Shrift Arial Bold Italic’ga mos keladi.

| Fayl | Nima uchun |
|---|---|
| `public/brand/asia-scotch-logo.svg` | To‘liq logo (belgi + yozuv), istalgan o‘lchamda tiniq |
| `public/brand/asia-scotch-mark.svg` | Faqat rulon belgisi |
| `public/models/asia-scotch-logo.glb` | **3D model** (glTF binary). Blender, Windows 3D Viewer, sayt va AR uchun |
| `src/app/[locale]/icon.png`, `apple-icon.png`, `public/favicon.ico` | Brauzer va telefon ikonkasi: 3D rulon rasmi, oq fonda |
| `public/brand/asia-scotch-roll-3d.png` | 3D rulonning shaffof fonli katta rasmi (1024 px) — reklama va ijtimoiy tarmoqlar uchun |
| `src/components/brand/Logo.tsx` | Saytdagi logo komponenti: `horizontal`, `stacked`, `mark` |
| `src/components/brand/Logo3D.tsx` | “Biz haqimizda” bo‘limidagi katta 3D logo: to‘xtovsiz aylanadi, sichqoncha ustida tezlashadi |
| `src/components/brand/LogoDepth.tsx` | Navbardagi logo: yozuvi qatlamli, rulon belgisi jonli 3D modelga almashadi |
| `src/components/brand/LogoRoll3D.tsx` | Navbardagi jonli 3D rulon: “Asia Scotch” bosilgan qizil lenta, oq karton o‘zak, tortilgan lenta; o‘z o‘qida aylanadi. WebGL bo‘lmasa oddiy logo ko‘rinadi |

3D model tarkibi: qalinligi 14 birlik qizil rulon, uning ichida chuqurroq joylashgan oq halqa va qora o‘zak (haqiqiy lenta rulonidek), hajmli yozuv. Hamma qirralari silliq (bevel).

Logoni qayta yaratish uchun `scripts/build-logo.mjs` skripti bor. Uni ishlatish uchun `opentype.js`, `three` va `jsdom` paketlari kerak:

```bash
node scripts/build-logo.mjs out
```

## Ranglar

Sayt palitrasi logodan olingan: asosiy rang qizil (`--accent: #d41920`, tungi rejimda `#e3262c`), fon esa neytral, oq va ko‘mir rangida. Mahsulot fotosuratlari shu fonda yaxshi ko‘rinadi. Ranglar `src/app/globals.css` faylining boshida token sifatida berilgan.
