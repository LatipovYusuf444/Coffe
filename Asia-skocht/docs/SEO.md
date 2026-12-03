# SEO: Google va Yandex

## Saytda qilingan ishlar

- Har bir til uchun sarlavha (title), tavsif (description) va kalit so‘zlar: `src/locales/*.ts` → `meta`. Matnda odamlar qidiradigan so‘zlar bor: “skotch”, “скотч оптом”, “qadoqlash lentasi”.
- Sahifada bitta H1: “Asia Scotch — skotch va qadoqlash lentalari”.
- Tuzilgan ma’lumotlar (JSON-LD):
  - `Organization`: logo, telefon, Instagram;
  - `WebSite`;
  - `WebPage`;
  - `FAQPage`: savol-javoblar.
- `sitemap.xml` (oxirgi o‘zgarish sanasi bilan), `robots.txt`, canonical va hreflang (uz `/`, ru `/ru/`, en `/en/`).
- Ulashish rasmi (Open Graph) har bir til uchun alohida.

## Google Search Console (eng muhim qadam)

1. https://search.google.com/search-console ga o‘ting va **Domain** turini tanlang. Unga `asia-scotch.uz` deb yozing.
2. Google **TXT** yozuvi beradi (`google-site-verification=...`). Uni nusxalang.
3. Eskiz → **DNS yozuvlar** → **+ Qo‘shish**:
   - Type: **TXT**
   - Name: `@`
   - Value: Google bergan qator.
4. 10–30 daqiqadan so‘ng Search Console’da **Verify** ni bosing.
5. Chap menyuda **Sitemaps** bo‘limiga `sitemap.xml` deb yozing va **Submit** ni bosing.
6. **URL inspection** → `https://asia-scotch.uz/` → **Request indexing**. `/ru/` va `/en/` uchun ham shunday qiling.

## Yandex Webmaster (rus tilida qidiruv uchun)

1. https://webmaster.yandex.com ga o‘ting va `https://asia-scotch.uz` saytini qo‘shing.
2. Tasdiqlash usuli sifatida **DNS-запись** ni tanlang. Eskiz’da Yandex bergan TXT yozuvini xuddi yuqoridagidek qo‘shing.
3. **Индексирование → Файлы Sitemap** bo‘limiga `https://asia-scotch.uz/sitemap.xml` ni yozing.

Meta-teg orqali tasdiqlash ham mumkin: Vercel’da `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` yoki `NEXT_PUBLIC_YANDEX_VERIFICATION` o‘zgaruvchisiga kodni yozing (faqat `content="..."` ichidagi qism).

## Pozitsiyani ko‘tarish uchun

- **Google Biznes profili** (business.google.com) va **Yandex Bizness**: haqiqiy manzil bo‘lsa, xaritada chiqasiz. Lokal qidiruvda bu eng katta ta’sir qiladi.
- **2GIS**, **OLX** do‘kon sahifasi, sanoat va biznes kataloglari: har birida saytga havola qoldiring.
- **Instagram** va **Telegram** profilida `asia-scotch.uz` havolasi bo‘lsin.
- Saytga haqiqiy manzil, ish vaqti va rekvizitlarni qo‘shing (`src/lib/site.ts`). Bu ham Google uchun ishonch belgisi.
- Mijozlardan Google xaritasida haqiqiy sharh so‘rang. Soxta sharh yozmang: Google ularni aniqlaydi.

**Muddatlar:**
- “Asia Scotch” nomi bilan qidiruvda sayt odatda 1–4 hafta ichida chiqadi.
- “skotch optom” kabi umumiy so‘zlarda o‘rin bir necha oy davomida asta-sekin ko‘tariladi. Buni hech kim kafolatlay olmaydi.
