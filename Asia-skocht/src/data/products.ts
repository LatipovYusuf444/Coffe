/**
 * PRODUCT CATALOG — editable content.
 *
 * Photos in /public/images/products are AI-generated studio visualisations
 * (see docs/IMAGES.md), not photos of verified ASIA SKOCH stock. Spec values are
 * typical market values for each tape type and are shown with a
 * “typical values — confirm availability” note. Replace with confirmed data.
 */
import type { Localized } from "@/lib/i18n";
import type { TapeVariant } from "@/lib/tape";

export const productCategories = ["transparent", "brown", "printed", "industrial", "specialty", "accessories"] as const;
export type ProductCategory = (typeof productCategories)[number];

export const specKeys = ["material", "width", "length", "thickness", "adhesive", "color"] as const;
export type SpecKey = (typeof specKeys)[number];

export interface Product {
  id: string;
  category: ProductCategory;
  /** Image base name in /public/images/products (`{image}.webp` + `{image}-sm.webp`). */
  image: string;
  /** Procedural 3D look for the interactive viewer (omit when 3D doesn't fit the product). */
  variant3d?: TapeVariant;
  /** Highlighted in the catalog (“Popular”). */
  featured?: boolean;
  name: Localized;
  summary: Localized;
  description: Localized;
  usage: Localized<string[]>;
  options: Localized<string[]>;
  specs: Partial<Record<SpecKey, Localized>>;
}

const L = (uz: string, ru: string, en: string): Localized => ({ uz, ru, en });
const LL = (uz: string[], ru: string[], en: string[]): Localized<string[]> => ({ uz, ru, en });

const acrylic = L("Akril (suvli emulsiya)", "Акрил (водная эмульсия)", "Acrylic (water-based)");
const hotmelt = L("Kauchukli (hot-melt)", "Каучуковый (hot-melt)", "Rubber (hot-melt)");
const bopp = L("BOPP plyonka", "Плёнка BOPP", "BOPP film");
const w48_72 = L("48 / 72 mm", "48 / 72 мм", "48 / 72 mm");
const len66_150 = L("66 / 100 / 150 m", "66 / 100 / 150 м", "66 / 100 / 150 m");
const t40_50 = L("40–50 mkm", "40–50 мкм", "40–50 µm");

export const products: Product[] = [
  {
    id: "transparent-packing",
    category: "transparent",
    image: "transparent-packing",
    variant3d: "transparent",
    featured: true,
    name: L("Shaffof qadoqlash lentasi", "Прозрачная упаковочная лента", "Clear Packing Tape"),
    summary: L(
      "Har kuni ishlatiladigan universal lenta — qadoq ko‘rinishini buzmaydi.",
      "Универсальная лента на каждый день — не портит вид упаковки.",
      "The everyday all-rounder that keeps packaging looking clean.",
    ),
    description: L(
      "Karton qutilarni mustahkam yopadi, qutidagi yozuv va yorliqlar ko‘rinib turadi. Onlayn do‘konlar, omborlar va ofislar uchun eng ko‘p tanlanadigan lenta.",
      "Надёжно заклеивает картонные коробки, а надписи и этикетки остаются видимыми. Самый востребованный выбор для интернет-магазинов, складов и офисов.",
      "Seals cardboard boxes securely while keeping labels and print visible. The most popular choice for online stores, warehouses and offices.",
    ),
    usage: LL(
      ["Karton qutilarni yopish", "Onlayn savdo jo‘natmalari", "Ombor va ofis ishlari"],
      ["Заклейка картонных коробок", "Отправки интернет-магазинов", "Склад и офис"],
      ["Sealing cardboard boxes", "E-commerce shipments", "Warehouse and office"],
    ),
    options: LL(
      ["Turli kenglik va uzunliklar", "Ulgurji qadoqda (quti)"],
      ["Разная ширина и длина", "Оптовая упаковка (коробка)"],
      ["Various widths and lengths", "Wholesale cartons"],
    ),
    specs: { material: bopp, width: w48_72, length: len66_150, thickness: t40_50, adhesive: acrylic, color: L("Shaffof", "Прозрачный", "Clear") },
  },
  {
    id: "crystal-clear",
    category: "transparent",
    image: "crystal-clear",
    variant3d: "transparent",
    name: L("Kristall shaffof lenta", "Кристально прозрачная лента", "Crystal Clear Tape"),
    summary: L(
      "Deyarli ko‘rinmaydigan, oynadek tiniq lenta — premium qadoqlar uchun.",
      "Почти невидимая, стеклянно-прозрачная лента для премиальной упаковки.",
      "Glass-clear, almost invisible tape for premium packaging.",
    ),
    description: L(
      "Sarg‘ish tusga ega emas, shuning uchun sovg‘a qutilari va brend qadoqlarida e’tiborni tortmaydi. Qadoqning o‘zi asosiy rolda qoladi.",
      "Без желтоватого оттенка — не отвлекает внимание на подарочных коробках и брендированной упаковке. Главной остаётся сама упаковка.",
      "Free of the usual yellow tint, it disappears on gift boxes and branded packaging — the package stays the star.",
    ),
    usage: LL(
      ["Sovg‘a va premium qadoqlar", "Do‘kon vitrinalari", "Brendli qutilar"],
      ["Подарочная и премиум-упаковка", "Витрины магазинов", "Брендированные коробки"],
      ["Gift and premium packaging", "Retail displays", "Branded boxes"],
    ),
    options: LL(["Standart va keng format"], ["Стандартный и широкий формат"], ["Standard and wide formats"]),
    specs: { material: bopp, width: w48_72, length: L("66 / 100 m", "66 / 100 м", "66 / 100 m"), thickness: t40_50, adhesive: acrylic, color: L("Kristall shaffof", "Кристально прозрачный", "Crystal clear") },
  },
  {
    id: "brown-packing",
    category: "brown",
    image: "brown-packing",
    variant3d: "brown",
    featured: true,
    name: L("Jigarrang qadoqlash lentasi", "Коричневая упаковочная лента", "Brown Packing Tape"),
    summary: L(
      "Gofrokarton rangiga mos — qutilar bir butun va tartibli ko‘rinadi.",
      "В тон гофрокартону — коробки выглядят цельно и аккуратно.",
      "Matches corrugated board for a neat, seamless look.",
    ),
    description: L(
      "Karton bilan bir rangda bo‘lgani uchun qadoq ozoda ko‘rinadi va qayta yopilgani darhol sezilib qoladi. Ombor, logistika va ko‘chish uchun klassik tanlov.",
      "Сливается с картоном, поэтому упаковка выглядит аккуратно, а повторное вскрытие сразу заметно. Классика для склада, логистики и переездов.",
      "Blends with cardboard for a tidy finish and makes any re-opening easy to spot. The classic for warehousing, logistics and moving.",
    ),
    usage: LL(
      ["Ombor va logistika", "Yuk tashish qutilari", "Ko‘chish va arxiv"],
      ["Склад и логистика", "Транспортные коробки", "Переезд и архив"],
      ["Warehousing and logistics", "Shipping cartons", "Moving and archiving"],
    ),
    options: LL(["Turli kenglik va uzunliklar", "Ulgurji qadoqda"], ["Разная ширина и длина", "Оптовая упаковка"], ["Various widths and lengths", "Wholesale cartons"]),
    specs: { material: bopp, width: w48_72, length: len66_150, thickness: t40_50, adhesive: acrylic, color: L("Jigarrang", "Коричневый", "Brown") },
  },
  {
    id: "brown-wide",
    category: "brown",
    image: "brown-wide",
    variant3d: "brown",
    name: L("Keng jigarrang lenta", "Широкая коричневая лента", "Wide Brown Tape"),
    summary: L(
      "Katta va og‘ir qutilar uchun keng format — bir o‘tishda yopadi.",
      "Широкий формат для больших и тяжёлых коробок — закрывает за один проход.",
      "Wide format for large, heavy boxes — seals in a single pass.",
    ),
    description: L(
      "Kengroq lenta qutining tikuvini to‘liq qoplaydi va yuk tashishda ochilib ketish xavfini kamaytiradi. Mebel, texnika va katta gabaritli yuklar uchun qulay.",
      "Широкая лента полностью перекрывает шов и снижает риск вскрытия при транспортировке. Удобна для мебели, техники и крупногабаритных грузов.",
      "A wider tape fully covers the seam and reduces the risk of opening in transit. Ideal for furniture, appliances and bulky goods.",
    ),
    usage: LL(["Katta gabaritli qutilar", "Mebel va texnika", "Eksport yuklari"], ["Крупногабаритные коробки", "Мебель и техника", "Экспортные грузы"], ["Oversized boxes", "Furniture and appliances", "Export shipments"]),
    options: LL(["Keng format"], ["Широкий формат"], ["Wide format"]),
    specs: { material: bopp, width: L("72 / 96 mm", "72 / 96 мм", "72 / 96 mm"), length: L("66 / 100 m", "66 / 100 м", "66 / 100 m"), thickness: L("45–55 mkm", "45–55 мкм", "45–55 µm"), adhesive: acrylic, color: L("To‘q jigarrang", "Тёмно-коричневый", "Dark brown") },
  },
  {
    id: "custom-printed",
    category: "printed",
    image: "custom-printed",
    variant3d: "printed",
    featured: true,
    name: L("Logotipli bosma lenta", "Лента с логотипом", "Custom Printed Tape"),
    summary: L(
      "Brendingiz har bir jo‘natmada — qadoq reklamaga aylanadi.",
      "Ваш бренд в каждой отправке — упаковка становится рекламой.",
      "Your brand on every shipment — packaging becomes advertising.",
    ),
    description: L(
      "Logotip, sayt manzili yoki shior tushirilgan lenta qutini tanib bo‘ladigan qiladi va ochilganini darhol ko‘rsatadi. Dizayn, rang va tiraj so‘rov bo‘yicha kelishiladi.",
      "Лента с логотипом, сайтом или слоганом делает коробку узнаваемой и сразу показывает вскрытие. Дизайн, цвета и тираж согласуются по запросу.",
      "Tape carrying your logo, website or slogan makes boxes recognisable and shows tampering at a glance. Design, colours and run size are agreed on request.",
    ),
    usage: LL(["Brendli jo‘natmalar", "Ochilishdan himoya", "Marketing"], ["Брендированные отправки", "Защита от вскрытия", "Маркетинг"], ["Branded shipments", "Tamper evidence", "Marketing"]),
    options: LL(
      ["Oq, shaffof yoki jigarrang asos", "1–3 rangli bosma", "Individual dizayn"],
      ["Белая, прозрачная или коричневая основа", "Печать в 1–3 цвета", "Индивидуальный дизайн"],
      ["White, clear or brown base", "1–3 colour print", "Custom artwork"],
    ),
    specs: { material: bopp, width: w48_72, length: L("66 / 100 m", "66 / 100 м", "66 / 100 m"), thickness: t40_50, adhesive: acrylic, color: L("Dizayn bo‘yicha", "По дизайну", "Per design") },
  },
  {
    id: "fragile-warning",
    category: "printed",
    image: "fragile-warning",
    variant3d: "printed",
    name: L("“Ehtiyot bo‘ling” lentasi", "Лента «Осторожно, хрупкое»", "Fragile Warning Tape"),
    summary: L(
      "Mo‘rt yukni bir qarashda ko‘rsatadi — ehtiyotkor muomala uchun.",
      "Сразу показывает хрупкий груз — для бережного обращения.",
      "Flags fragile goods at a glance for careful handling.",
    ),
    description: L(
      "Yorqin ogohlantiruvchi belgilar yuk tashuvchi va omborchilarga qutini ehtiyot bilan ko‘tarish kerakligini eslatadi. Shisha, keramika va elektronika uchun.",
      "Яркие предупреждающие знаки напоминают перевозчикам и кладовщикам об аккуратном обращении. Для стекла, керамики и электроники.",
      "Bold warning graphics remind carriers and warehouse staff to handle with care. For glass, ceramics and electronics.",
    ),
    usage: LL(["Shisha va keramika", "Elektronika", "Qimmatbaho yuklar"], ["Стекло и керамика", "Электроника", "Ценные грузы"], ["Glass and ceramics", "Electronics", "High-value goods"]),
    options: LL(["Turli tillardagi yozuvlar"], ["Надписи на разных языках"], ["Text in several languages"]),
    specs: { material: bopp, width: L("48 mm", "48 мм", "48 mm"), length: L("66 m", "66 м", "66 m"), thickness: t40_50, adhesive: acrylic, color: L("Oq / qizil / qora", "Белый / красный / чёрный", "White / red / black") },
  },
  {
    id: "industrial-heavy",
    category: "industrial",
    image: "industrial-heavy",
    variant3d: "brown",
    featured: true,
    name: L("Sanoat qadoqlash lentasi", "Промышленная упаковочная лента", "Industrial Packing Tape"),
    summary: L(
      "Og‘ir yuklar va katta hajmdagi qadoqlash uchun qalinroq lenta.",
      "Более толстая лента для тяжёлых грузов и больших объёмов.",
      "A thicker tape for heavy loads and high-volume packing.",
    ),
    description: L(
      "Qalinroq plyonka va kuchliroq yopishqoq qatlam og‘ir qutilarda ham choklarni ushlab turadi. Ishlab chiqarish sexlari va distribyutsiya markazlari uchun.",
      "Более толстая плёнка и усиленный клеевой слой держат швы даже на тяжёлых коробках. Для производственных цехов и распределительных центров.",
      "Thicker film and a stronger adhesive layer hold seams even on heavy cartons. Built for production floors and distribution centres.",
    ),
    usage: LL(["Og‘ir qutilar", "Ishlab chiqarish liniyalari", "Distribyutsiya markazlari"], ["Тяжёлые коробки", "Производственные линии", "Распределительные центры"], ["Heavy cartons", "Production lines", "Distribution centres"]),
    options: LL(["Shaffof va jigarrang", "Paletli yetkazib berish"], ["Прозрачная и коричневая", "Поставка на паллетах"], ["Clear and brown", "Palletised delivery"]),
    specs: { material: bopp, width: w48_72, length: len66_150, thickness: L("50–65 mkm", "50–65 мкм", "50–65 µm"), adhesive: L("Akril yoki hot-melt", "Акрил или hot-melt", "Acrylic or hot-melt"), color: L("Shaffof / jigarrang", "Прозрачный / коричневый", "Clear / brown") },
  },
  {
    id: "machine-roll",
    category: "industrial",
    image: "machine-roll",
    variant3d: "transparent",
    name: L("Mashina uchun uzun rulon", "Длинный рулон для машин", "Machine-Length Roll"),
    summary: L(
      "Avtomatik qadoqlash mashinalari uchun uzun rulon — kam to‘xtash.",
      "Длинный рулон для автоматических заклеечных машин — меньше остановок.",
      "Long rolls for automatic carton sealers — fewer stops.",
    ),
    description: L(
      "Rulon uzunroq bo‘lgani uchun liniyada almashtirish kamroq bo‘ladi va ish unumdorligi oshadi. Standart karton sealer mashinalariga mos.",
      "Благодаря большей длине рулон реже меняется на линии, а производительность растёт. Подходит для стандартных заклеечных машин.",
      "Longer rolls mean fewer changeovers on the line and higher throughput. Fits standard carton-sealing machines.",
    ),
    usage: LL(["Avtomatik qadoqlash liniyalari", "Karton sealer mashinalari"], ["Автоматические упаковочные линии", "Заклеечные машины"], ["Automated packing lines", "Carton sealers"]),
    options: LL(["Shaffof va jigarrang"], ["Прозрачная и коричневая"], ["Clear and brown"]),
    specs: { material: bopp, width: w48_72, length: L("500 / 990 m", "500 / 990 м", "500 / 990 m"), thickness: t40_50, adhesive: hotmelt, color: L("Shaffof / jigarrang", "Прозрачный / коричневый", "Clear / brown") },
  },
  {
    id: "white-packing",
    category: "specialty",
    image: "white-packing",
    variant3d: "white",
    name: L("Oq qadoqlash lentasi", "Белая упаковочная лента", "White Packing Tape"),
    summary: L(
      "Oq qutilar uchun toza ko‘rinish va ustiga yozish mumkin bo‘lgan yuza.",
      "Чистый вид на белых коробках и поверхность, на которой можно писать.",
      "A clean look on white boxes and a surface you can write on.",
    ),
    description: L(
      "Matli oq yuzasiga marker bilan yozish qulay — qutini belgilash uchun alohida stiker kerak emas. Oq va rangli qadoqlarda nafis ko‘rinadi.",
      "На матовой белой поверхности удобно писать маркером — не нужны отдельные наклейки. Аккуратно смотрится на белой и цветной упаковке.",
      "Its matte white surface takes marker easily, so no extra labels are needed. Looks refined on white and coloured packaging.",
    ),
    usage: LL(["Oq qutilar", "Belgilash va yozuvlar", "Ko‘rgazma qadoqlari"], ["Белые коробки", "Маркировка и надписи", "Выставочная упаковка"], ["White boxes", "Labelling and notes", "Display packaging"]),
    options: LL(["Matli yuza"], ["Матовая поверхность"], ["Matte finish"]),
    specs: { material: bopp, width: w48_72, length: L("66 / 100 m", "66 / 100 м", "66 / 100 m"), thickness: t40_50, adhesive: acrylic, color: L("Oq", "Белый", "White") },
  },
  {
    id: "color-tapes",
    category: "specialty",
    image: "color-tapes",
    name: L("Rangli lentalar to‘plami", "Цветные ленты", "Colour-Coding Tapes"),
    summary: L(
      "Qutilarni rang bo‘yicha saralash — ombor tartibi bir qarashda.",
      "Сортировка коробок по цвету — порядок на складе с первого взгляда.",
      "Sort boxes by colour — warehouse order at a glance.",
    ),
    description: L(
      "Har bir yo‘nalish, mijoz yoki partiya uchun alohida rang belgilang — xodimlar qutini o‘qimasdan ham to‘g‘ri joyga qo‘yadi.",
      "Назначьте свой цвет каждому направлению, клиенту или партии — сотрудники разложат коробки, даже не читая этикеток.",
      "Assign a colour to each route, client or batch so staff can route boxes without reading labels.",
    ),
    usage: LL(["Ombor saralash", "Partiya belgilash", "Ko‘chishda xonalar bo‘yicha"], ["Складская сортировка", "Маркировка партий", "Переезд по комнатам"], ["Warehouse sorting", "Batch marking", "Room-by-room moving"]),
    options: LL(["Qizil, ko‘k, yashil, sariq, qora"], ["Красный, синий, зелёный, жёлтый, чёрный"], ["Red, blue, green, yellow, black"]),
    specs: { material: bopp, width: L("48 mm", "48 мм", "48 mm"), length: L("66 m", "66 м", "66 m"), thickness: t40_50, adhesive: acrylic, color: L("5 xil rang", "5 цветов", "5 colours") },
  },
  {
    id: "masking-tape",
    category: "specialty",
    image: "masking-tape",
    variant3d: "white",
    name: L("Bo‘yoq (malyar) lentasi", "Малярная лента", "Masking Tape"),
    summary: L(
      "Qo‘lda yirtiladi, iz qoldirmay ko‘chadi — ta’mir va bo‘yoq ishlari uchun.",
      "Рвётся руками и снимается без следов — для ремонта и покраски.",
      "Tears by hand and peels off cleanly — for painting and repairs.",
    ),
    description: L(
      "Krep qog‘oz asos sirtga tekis yopishadi va bo‘yoq chegaralarini aniq chiqaradi. Olib tashlanganda yuzada yelim qoldirmaydi.",
      "Основа из крепированной бумаги ровно прилегает и даёт чёткие границы покраски. При снятии не оставляет клея на поверхности.",
      "The crepe paper backing conforms to surfaces for sharp paint lines and leaves no adhesive behind when removed.",
    ),
    usage: LL(["Bo‘yoq ishlari", "Ta’mir va qurilish", "Vaqtinchalik belgilash"], ["Малярные работы", "Ремонт и стройка", "Временная маркировка"], ["Painting", "Renovation", "Temporary marking"]),
    options: LL(["Turli kengliklar"], ["Разная ширина"], ["Various widths"]),
    specs: { material: L("Krep qog‘oz", "Крепированная бумага", "Crepe paper"), width: L("19 / 25 / 48 mm", "19 / 25 / 48 мм", "19 / 25 / 48 mm"), length: L("20 / 40 m", "20 / 40 м", "20 / 40 m"), thickness: L("≈ 120 mkm", "≈ 120 мкм", "≈ 120 µm"), adhesive: L("Kauchukli", "Каучуковый", "Rubber"), color: L("Bej", "Бежевый", "Beige") },
  },
  {
    id: "double-sided",
    category: "specialty",
    image: "double-sided",
    variant3d: "white",
    name: L("Ikki tomonlama lenta", "Двусторонняя лента", "Double-Sided Tape"),
    summary: L(
      "Ko‘rinmas biriktirish — qadoq, reklama va montaj ishlari uchun.",
      "Невидимое крепление — для упаковки, рекламы и монтажа.",
      "Invisible bonding for packaging, displays and mounting.",
    ),
    description: L(
      "Ikki tomoni ham yopishqoq, himoya qatlami olingach detallarni bir-biriga ko‘rinmas tarzda biriktiradi. Konvert, POS-materiallar va yengil montaj uchun.",
      "Клеевая с обеих сторон: после снятия защитного слоя незаметно соединяет детали. Для конвертов, POS-материалов и лёгкого монтажа.",
      "Adhesive on both sides — peel the liner to join parts invisibly. For envelopes, POS displays and light mounting.",
    ),
    usage: LL(["Konvert va paketlar", "POS-materiallar", "Yengil montaj"], ["Конверты и пакеты", "POS-материалы", "Лёгкий монтаж"], ["Envelopes and mailers", "POS displays", "Light mounting"]),
    options: LL(["Turli kengliklar"], ["Разная ширина"], ["Various widths"]),
    specs: { material: L("Plyonka yoki to‘qima asos", "Плёночная или тканевая основа", "Film or tissue carrier"), width: L("12 / 19 / 25 mm", "12 / 19 / 25 мм", "12 / 19 / 25 mm"), length: L("10 / 25 / 50 m", "10 / 25 / 50 м", "10 / 25 / 50 m"), adhesive: acrylic, color: L("Oq / shaffof", "Белый / прозрачный", "White / clear") },
  },
  {
    id: "tape-dispenser",
    category: "accessories",
    image: "dispenser",
    name: L("Lenta dispenseri (pistolet)", "Диспенсер для ленты (пистолет)", "Tape Dispenser Gun"),
    summary: L(
      "Qutilarni bir qo‘l bilan tez va tekis yopish uchun.",
      "Для быстрой и ровной заклейки коробок одной рукой.",
      "Seal boxes fast and straight with one hand.",
    ),
    description: L(
      "Lentani bir harakatda tortib, yopishtirib, kesadi — qadoqlash bir necha barobar tezlashadi va lenta tejaladi. Metall ramka va himoyalangan pichoq.",
      "Одним движением тянет, приклеивает и отрезает ленту — упаковка в разы быстрее, а лента расходуется экономнее. Металлическая рама и защищённый нож.",
      "Pulls, applies and cuts in one motion — packing gets several times faster and less tape is wasted. Metal frame with guarded blade.",
    ),
    usage: LL(["Omborlar", "Onlayn savdo", "Ko‘chish"], ["Склады", "Интернет-торговля", "Переезды"], ["Warehouses", "E-commerce", "Moving"]),
    options: LL(["48 va 72 mm lentalar uchun"], ["Для ленты 48 и 72 мм"], ["For 48 and 72 mm tape"]),
    specs: { material: L("Metall va plastik", "Металл и пластик", "Metal and plastic"), width: L("48 / 72 mm gacha", "до 48 / 72 мм", "up to 48 / 72 mm") },
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const productImage = (p: Product, size: "lg" | "sm" = "lg") =>
  `/images/products/${p.image}${size === "sm" ? "-sm" : ""}.webp`;
