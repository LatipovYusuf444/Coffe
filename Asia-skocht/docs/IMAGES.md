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
