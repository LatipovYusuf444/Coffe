# Qulayliklar va ularni sozlash

## E’lon chizig‘i (sayt tepasida)

Fayl: `src/data/announcements.ts`.

- Matnlarni `messages` ro‘yxatida o‘zbek, rus va ingliz tilida o‘zgartiring. `short` telefon uchun qisqa matn.
- Yangi e’lon yoki aksiya qo‘yganda `id` ni ham o‘zgartiring, masalan `2027-01-aksiya`. Shunda avvalgi e’lonni yopgan mehmonlarga ham yangi e’lon ko‘rinadi.
- E’lonni butunlay o‘chirish uchun `enabled: false` qiling.
- Faqat haqiqiy ma’lumot yozing: yo‘q chegirma yoki muddat yozmang.

## Ko‘p so‘raladigan o‘lchamlar

Fayl: `src/data/popular.ts`. Katalog qidiruvi ostidagi tezkor tugmalar shu ro‘yxatdan olinadi. Hozirgi ro‘yxat taxminiy: haqiqiy savdo ma’lumotiga qarab o‘zgartiring. Mahsulot va o‘lcham `id` lari `src/data/products.ts` faylidagi bilan bir xil bo‘lishi kerak. Buni test tekshiradi.

## Qidiruv

Yozish bilan birga mos mahsulot va o‘lchamlar ro‘yxati chiqadi. Masalan, “45 100” deb yozilsa, “45 mm × 100 m” chiqadi. Ro‘yxatni sichqoncha yoki ↑ ↓ Enter tugmalari bilan boshqarish mumkin. Kompyuterda `/` tugmasi qidiruvga o‘tkazadi.

## Mahsulot havolasi

Mahsulot oynasi ochilganda manzil satri o‘zgaradi: `asia-scotch.uz/?p=clear-packing&v=45x100`. “Ulashish” tugmasi:

- telefonda Telegram, WhatsApp va boshqa ilovalar oynasini ochadi;
- kompyuterda havolani nusxalaydi.

Havolani ochgan odamga o‘sha mahsulot va o‘lcham darhol ko‘rinadi.

## Solishtirish

Mahsulot kartasidagi tarozi belgisi yoki mahsulot oynasidagi “Solishtirish” tugmasi mahsulotni solishtirishga qo‘shadi. Pastda panel chiqadi. Solishtirish oynasida ikki mahsulot yonma-yon ko‘rinadi: toifa, variantlar soni, kenglik, uzunlik, ranglar, vtulka, qo‘llanilishi. Har bir ustundagi ro‘yxatdan boshqa mahsulotni tanlash mumkin. Tanlov shu brauzer oynasi yopilguncha saqlanadi.
