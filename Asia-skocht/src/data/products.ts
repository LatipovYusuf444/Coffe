/**
 * ASIA SCOTCH CATALOG — real products photographed by the company.
 *
 * Sizes come from the roll labels (e.g. "3,6x75" = 36 mm wide × 75 m long).
 * Values that are not printed on the product (thickness, adhesive, prices)
 * are intentionally not stated here — they are given on request.
 * Photos live in /public/images/catalog as `{name}.webp` + `{name}-sm.webp`.
 */
import type { Localized } from "@/lib/i18n";
import type { TapeVariant } from "@/lib/tape";

export const productCategories = ["packing", "printed", "industrial", "office", "electrical", "specialty"] as const;
export type ProductCategory = (typeof productCategories)[number];

export interface ProductVariant {
  id: string;
  label: Localized;
  /** Size code as printed on the roll label, e.g. "3,6×75". */
  code?: string;
  widthMm?: number;
  lengthM?: number;
  /** Photo names (without extension). The first one is the cover. */
  images: string[];
  /** Roll label shows a partner mark instead of the Asia Scotch label. */
  privateLabel?: string;
}

export interface Product {
  id: string;
  category: ProductCategory;
  featured?: boolean;
  /** Procedural 3D look for the interactive viewer, when it fits the product. */
  variant3d?: TapeVariant;
  /** What the variant chips represent. */
  variantKind: "size" | "color" | "type";
  name: Localized;
  summary: Localized;
  description: Localized;
  usage: Localized<string[]>;
  /** Extra facts that are visible on the product itself. */
  facts?: { label: Localized; value: Localized }[];
  variants: ProductVariant[];
}

const L = (uz: string, ru: string, en: string): Localized => ({ uz, ru, en });
const LL = (uz: string[], ru: string[], en: string[]): Localized<string[]> => ({ uz, ru, en });

/** Size variant helper: "3,6×75" → 36 mm × 75 m. */
function size(widthMm: number, lengthM: number, images: string[], privateLabel?: string): ProductVariant {
  const w = (widthMm / 10).toFixed(1).replace(".", ",");
  return {
    id: `${widthMm}x${lengthM}`,
    code: `${w}×${lengthM}`,
    widthMm,
    lengthM,
    images,
    privateLabel,
    label: L(`${widthMm} mm × ${lengthM} m`, `${widthMm} мм × ${lengthM} м`, `${widthMm} mm × ${lengthM} m`),
  };
}
const variant = (id: string, label: Localized, images: string[]): ProductVariant => ({ id, label, images });

const madeIn = { label: L("Ishlab chiqarilgan", "Производство", "Made in"), value: L("O‘zbekiston", "Узбекистан", "Uzbekistan") };
const core = (uz: string, ru: string, en: string) => ({ label: L("Vtulka", "Втулка", "Core"), value: L(uz, ru, en) });

export const products: Product[] = [
  {
    id: "clear-packing",
    category: "packing",
    featured: true,
    variant3d: "transparent",
    variantKind: "size",
    name: L("Shaffof qadoqlash lentasi", "Прозрачная упаковочная лента", "Clear Packing Tape"),
    summary: L(
      "36, 42, 45 va 60 mm kenglik, 35 metrdan 300 metrgacha — har qanday hajm uchun.",
      "Ширина 36, 42, 45 и 60 мм, длина от 35 до 300 метров — под любой объём.",
      "36, 42, 45 and 60 mm wide, from 35 to 300 metres — for any volume.",
    ),
    description: L(
      "Asia Scotch’ning asosiy mahsuloti: sarg‘ish-shaffof plyonka, tekis va zich o‘ralgan rulon, brendli karton vtulka. Kichik do‘kon uchun qisqa rulondan ombor va ishlab chiqarish uchun 300 metrlik rulongacha — kerakli o‘lchamni tanlang.",
      "Основной продукт Asia Scotch: желтовато-прозрачная плёнка, ровная плотная намотка, фирменная картонная втулка. От короткого рулона для магазина до 300-метрового для склада и производства — выберите нужный размер.",
      "Asia Scotch’s core product: amber-clear film, tight even winding and a branded cardboard core. From short rolls for shops to 300-metre rolls for warehouses and production — pick the size you need.",
    ),
    usage: LL(
      ["Karton qutilarni yopish", "Ombor va logistika", "Onlayn savdo jo‘natmalari", "Ishlab chiqarish liniyalari"],
      ["Заклейка картонных коробок", "Склад и логистика", "Отправки интернет-магазинов", "Производственные линии"],
      ["Sealing cardboard boxes", "Warehousing and logistics", "E-commerce shipping", "Production lines"],
    ),
    facts: [core("Karton, Asia Scotch brendli", "Картонная, с логотипом Asia Scotch", "Cardboard, Asia Scotch branded"), madeIn],
    variants: [
      size(36, 35, ["clear-36x35"]),
      size(36, 50, ["clear-36x50"]),
      size(36, 75, ["clear-36x75", "clear-36x75-b"]),
      size(36, 150, ["clear-36x150"]),
      size(36, 200, ["clear-36x200"]),
      size(36, 250, ["clear-36x250"], "OLMAZOR"),
      size(36, 300, ["clear-36x300"]),
      size(42, 200, ["clear-42x200"]),
      size(42, 250, ["clear-42x250"]),
      size(42, 300, ["clear-42x300"]),
      size(45, 50, ["clear-45x50"]),
      size(45, 75, ["clear-45x75"]),
      size(45, 100, ["clear-45x100"]),
      size(45, 150, ["clear-45x150"]),
      size(45, 200, ["clear-45x200"], "OLMAZOR"),
      size(60, 50, ["clear-60x50"]),
      size(60, 75, ["clear-60x75"]),
      size(60, 100, ["clear-60x100"]),
      size(60, 150, ["clear-60x150"], "OLMAZOR"),
      size(60, 200, ["clear-60x200"]),
      size(60, 250, ["clear-60x250"], "OLMAZOR"),
      size(60, 300, ["clear-60x300"], "OLMAZOR"),
    ],
  },
  {
    id: "logo-printed",
    category: "printed",
    featured: true,
    variant3d: "printed",
    variantKind: "size",
    name: L("Asia Scotch logotipli lenta", "Лента с логотипом Asia Scotch", "Asia Scotch Branded Tape"),
    summary: L(
      "Butun uzunligi bo‘ylab brend tushirilgan lenta — qadoq tanib olinadi va himoyalanadi.",
      "Лента с брендом по всей длине — упаковку узнают, а вскрытие сразу видно.",
      "Branded along its full length — parcels are recognisable and tamper-evident.",
    ),
    description: L(
      "Lenta yuzasiga “Asia Scotch — O‘zbekistonda ishlab chiqarilgan” yozuvi va logotip tushirilgan. Bunday lenta qutini qayta ochishni qiyinlashtiradi va jo‘natmaga ishonch qo‘shadi. O‘z logotipingiz bilan buyurtma qilish shartlarini so‘rov orqali bilib oling.",
      "На ленту нанесены логотип и надпись «Asia Scotch — произведено в Узбекистане». Такая лента затрудняет незаметное вскрытие и добавляет отправке доверия. Условия печати с вашим логотипом — по запросу.",
      "The film carries the logo and the line “Asia Scotch — made in Uzbekistan”. It makes unnoticed re-opening harder and adds trust to every shipment. Ask about printing your own logo.",
    ),
    usage: LL(
      ["Brendli jo‘natmalar", "Ochilishdan himoya", "Do‘kon qadoqlari"],
      ["Брендированные отправки", "Защита от вскрытия", "Магазинная упаковка"],
      ["Branded shipments", "Tamper evidence", "Retail packaging"],
    ),
    facts: [madeIn],
    variants: [
      size(36, 20, ["logo-36x20"]),
      size(45, 20, ["logo-45x20"]),
      size(60, 20, ["logo-60x20"]),
      size(60, 35, ["logo-60x35"]),
      variant("arrow", L("Yashil strelkali uchi bilan", "С зелёной стрелкой-началом", "With green arrow tab"), ["logo-arrow", "logo-arrow-b"]),
    ],
  },
  {
    id: "crystal-clear",
    category: "packing",
    variant3d: "transparent",
    variantKind: "size",
    name: L("Kristall shaffof lenta", "Кристально прозрачная лента", "Crystal Clear Tape"),
    summary: L(
      "Sarg‘ish tusi yo‘q, deyarli ko‘rinmaydigan lenta — premium qadoqlar uchun.",
      "Без желтизны, почти незаметная — для премиальной упаковки.",
      "No amber tint, almost invisible — for premium packaging.",
    ),
    description: L(
      "Oddiy shaffof lentadan farqli o‘laroq, bu plyonka oq-tiniq. Oq va rangli qutilarda, sovg‘a qadoqlarida va yorliqlar ustida ko‘rinmay turadi.",
      "В отличие от обычной прозрачной ленты, эта плёнка бело-прозрачная. Незаметна на белых и цветных коробках, подарочной упаковке и поверх этикеток.",
      "Unlike standard clear tape, this film is water-white. It disappears on white and coloured boxes, gift packaging and over labels.",
    ),
    usage: LL(["Premium va sovg‘a qadoqlari", "Oq qutilar", "Yorliqlarni himoyalash"], ["Премиум и подарочная упаковка", "Белые коробки", "Защита этикеток"], ["Premium and gift packaging", "White boxes", "Protecting labels"]),
    facts: [madeIn],
    variants: [size(60, 200, ["crystal-60x200"])],
  },
  {
    id: "color-packing",
    category: "packing",
    variantKind: "color",
    name: L("Rangli qadoqlash lentasi", "Цветная упаковочная лента", "Coloured Packing Tape"),
    summary: L(
      "Sariq, ko‘k va qizil — qutilarni rang bo‘yicha saralash uchun.",
      "Жёлтая, синяя и красная — для сортировки коробок по цвету.",
      "Yellow, blue and red — for colour-coding boxes.",
    ),
    description: L(
      "Har bir yo‘nalish, mijoz yoki partiyaga o‘z rangini bering — omborchilar qutini yorliqni o‘qimasdan ham to‘g‘ri joyga qo‘yadi. Yorqin rang qutini uzoqdan ko‘rinadigan qiladi.",
      "Назначьте свой цвет каждому направлению, клиенту или партии — кладовщики разложат коробки, даже не читая этикеток. Яркий цвет видно издалека.",
      "Give every route, client or batch its own colour — staff route boxes without reading labels. Bright colours stand out from afar.",
    ),
    usage: LL(["Ombor saralash", "Partiya belgilash", "Ko‘chishda xonalar bo‘yicha"], ["Складская сортировка", "Маркировка партий", "Переезд по комнатам"], ["Warehouse sorting", "Batch marking", "Room-by-room moving"]),
    facts: [madeIn],
    variants: [
      variant("yellow", L("Sariq", "Жёлтая", "Yellow"), ["color-yellow"]),
      variant("blue", L("Ko‘k", "Синяя", "Blue"), ["color-blue"]),
      variant("red", L("Qizil", "Красная", "Red"), ["color-red"]),
    ],
  },
  {
    id: "industrial-rolls",
    category: "industrial",
    featured: true,
    variant3d: "transparent",
    variantKind: "type",
    name: L("Sanoat rulonlari", "Промышленные рулоны", "Industrial Rolls"),
    summary: L(
      "Avtomatik qadoqlash mashinalari va katta hajmlar uchun keng va uzun rulonlar.",
      "Широкие и длинные рулоны для автоматических машин и больших объёмов.",
      "Wide, long rolls for automatic carton sealers and high volumes.",
    ),
    description: L(
      "Katta diametrli rulonlar liniyada kamroq almashtiriladi — ish to‘xtamaydi. Yashil strelkali uchi lentani tez topib, mashinaga to‘g‘ri yo‘nalishda o‘rnatishga yordam beradi. Kenglik va uzunlik buyurtma bo‘yicha.",
      "Рулоны большого диаметра реже меняются на линии — работа не останавливается. Зелёная стрелка-начало помогает быстро найти конец ленты и правильно заправить её в машину. Ширина и длина — под заказ.",
      "Large-diameter rolls need fewer changeovers, so the line keeps running. The green arrow tab helps find the tape end fast and load it the right way. Width and length to order.",
    ),
    usage: LL(["Avtomatik qadoqlash liniyalari", "Ishlab chiqarish sexlari", "Distribyutsiya markazlari"], ["Автоматические упаковочные линии", "Производственные цеха", "Распределительные центры"], ["Automated packing lines", "Production floors", "Distribution centres"]),
    facts: [madeIn],
    variants: [
      variant("wide", L("Keng rulon", "Широкий рулон", "Wide roll"), ["jumbo-single"]),
      variant("amber", L("Sarg‘ish, strelkali", "Жёлтый, со стрелкой", "Amber, arrow tab"), ["jumbo-amber-a", "jumbo-amber-b"]),
      variant("clear", L("Tiniq, katta diametr", "Прозрачный, большой диаметр", "Clear, large diameter"), ["jumbo-clear"]),
    ],
  },
  {
    id: "office-tape",
    category: "office",
    featured: true,
    variantKind: "color",
    name: L("Ofis lentasi (kanselyariya)", "Канцелярский скотч", "Office Tape"),
    summary: L(
      "Rangli plastik vtulkali ixcham rulonlar — ofis, maktab va uy uchun.",
      "Компактные рулоны на цветной пластиковой втулке — для офиса, школы и дома.",
      "Compact rolls on colourful plastic cores — for office, school and home.",
    ),
    description: L(
      "Stol dispenseriga mos ixcham rulonlar. Yetti xil rang uyg‘unligi: shaffof, sarg‘ish, laym va kofe tusli lenta binafsha, pushti yoki yashil vtulkada. Ulgurji qadoqda yetkazib beriladi.",
      "Компактные рулоны под настольный диспенсер. Семь цветовых сочетаний: прозрачная, янтарная, лаймовая и кофейная лента на фиолетовой, розовой или зелёной втулке. Поставка оптовыми упаковками.",
      "Compact rolls that fit desk dispensers. Seven colour combinations: clear, amber, lime and coffee film on purple, pink or green cores. Supplied in wholesale packs.",
    ),
    usage: LL(["Ofis va kanselyariya", "Maktab va o‘quv markazlari", "Uy va hunarmandchilik"], ["Офис и канцелярия", "Школы и учебные центры", "Дом и рукоделие"], ["Office and stationery", "Schools and training centres", "Home and crafts"]),
    facts: [core("Plastik, rangli", "Пластиковая, цветная", "Plastic, coloured")],
    variants: [
      variant("clear-purple", L("Shaffof · binafsha", "Прозрачный · фиолетовая", "Clear · purple"), ["office-purple-a", "office-purple-b", "office-purple-c"]),
      variant("clear-pink", L("Shaffof · pushti", "Прозрачный · розовая", "Clear · pink"), ["office-pink-a", "office-pink-b", "office-pink-c", "office-pink-d"]),
      variant("amber-purple", L("Sarg‘ish · binafsha", "Янтарный · фиолетовая", "Amber · purple"), ["office-amber-purple-a", "office-amber-purple-b"]),
      variant("amber-green", L("Sarg‘ish · yashil", "Янтарный · зелёная", "Amber · green"), ["office-amber-green-a", "office-amber-green-b", "office-amber-green-c", "office-amber-green-d"]),
      variant("lime", L("Laym · yashil", "Лайм · зелёная", "Lime · green"), ["office-lime-a", "office-lime-b"]),
      variant("coffee", L("Kofe · binafsha", "Кофейный · фиолетовая", "Coffee · purple"), ["office-coffee-a", "office-coffee-b"]),
      variant("peach", L("Shaftoli · pushti", "Персиковый · розовая", "Peach · pink"), ["office-peach-a", "office-peach-b"]),
    ],
  },
  {
    id: "insulation-tape",
    category: "electrical",
    featured: true,
    variantKind: "type",
    name: L("Izolyatsiya lentasi (izolenta)", "Изоляционная лента (изолента)", "Electrical Insulation Tape"),
    summary: L(
      "Besh rang: qizil, sariq, yashil, ko‘k va qora — simlarni izolyatsiyalash va belgilash uchun.",
      "Пять цветов: красный, жёлтый, зелёный, синий и чёрный — для изоляции и маркировки проводов.",
      "Five colours: red, yellow, green, blue and black — for insulating and marking wires.",
    ),
    description: L(
      "Elastik PVX izolenta sim ulanishlarini o‘raydi va fazalarni rang bo‘yicha belgilash imkonini beradi. Asia Scotch brendli karton vtulkada. Ranglarni alohida yoki to‘plam qilib buyurtma qilish mumkin.",
      "Эластичная ПВХ-изолента обматывает соединения проводов и позволяет маркировать фазы по цвету. На фирменной картонной втулке Asia Scotch. Цвета можно заказать отдельно или набором.",
      "Flexible PVC tape wraps wire joints and lets you colour-code phases. On a branded Asia Scotch cardboard core. Order colours individually or as a set.",
    ),
    usage: LL(["Elektr montaj ishlari", "Simlarni rang bo‘yicha belgilash", "Uy va avtomobil ta’miri"], ["Электромонтаж", "Цветовая маркировка проводов", "Ремонт дома и авто"], ["Electrical installation", "Colour-coding wires", "Home and car repairs"]),
    facts: [
      { label: L("Ranglar", "Цвета", "Colours"), value: L("Qizil, sariq, yashil, ko‘k, qora", "Красный, жёлтый, зелёный, синий, чёрный", "Red, yellow, green, blue, black") },
      madeIn,
    ],
    variants: [
      variant("set", L("5 rang to‘plami", "Набор 5 цветов", "5-colour set"), ["insul-line-a", "insul-row-a", "insul-scatter-a", "insul-tower", "insul-line-b", "insul-row-b"]),
      variant("stack", L("Rangli juftliklar", "Цветные сочетания", "Colour combos"), ["insul-stack-a", "insul-stack-b", "insul-stack-c", "insul-scatter-b", "insul-scatter-c", "insul-row-c", "insul-line-c"]),
    ],
  },
  {
    id: "aluminum-tape",
    category: "specialty",
    variantKind: "type",
    name: L("Alyumin (folga) lenta", "Алюминиевая лента", "Aluminium Foil Tape"),
    summary: L(
      "Issiqlik va namlikka chidamli — ventilyatsiya, quvurlar va izolyatsiya uchun.",
      "Стойкая к теплу и влаге — для вентиляции, труб и утеплителя.",
      "Resists heat and moisture — for ducts, pipes and insulation.",
    ),
    description: L(
      "Mustahkam alyumin folga asosli lenta havo kanallari, quvurlar va issiqlik izolyatsiyasi choklarini zich yopadi, yorug‘lik va issiqlikni qaytaradi.",
      "Лента на прочной алюминиевой фольге плотно герметизирует швы воздуховодов, труб и теплоизоляции, отражает свет и тепло.",
      "Strong aluminium-foil tape seals ducts, pipes and insulation seams tightly while reflecting light and heat.",
    ),
    usage: LL(["Ventilyatsiya kanallari", "Issiqlik izolyatsiyasi", "Quvur ishlari"], ["Вентиляционные каналы", "Теплоизоляция", "Трубные работы"], ["Ventilation ducts", "Thermal insulation", "Pipe work"]),
    facts: [madeIn],
    variants: [variant("standard", L("Standart", "Стандарт", "Standard"), ["aluminum-a", "aluminum-b", "aluminum-c"])],
  },
  {
    id: "hazard-tape",
    category: "specialty",
    variantKind: "type",
    name: L("Signal (ogohlantiruvchi) lenta", "Сигнальная лента", "Hazard Warning Tape"),
    summary: L(
      "Sariq-qora yo‘l-yo‘l lenta — xavfli zonalar va pol belgilash uchun.",
      "Жёлто-чёрная полосатая лента — для опасных зон и разметки пола.",
      "Yellow-black striped tape — for hazard zones and floor marking.",
    ),
    description: L(
      "Sariq-qora diagonal chiziqlar uzoqdan ko‘rinadi: omborda yo‘laklarni, zinapoyalar va to‘siqlarni belgilash, ishlab chiqarishda xavfli hududni ajratish uchun.",
      "Жёлто-чёрные диагональные полосы видны издалека: разметка проходов на складе, ступеней и препятствий, выделение опасных зон на производстве.",
      "Diagonal yellow-black stripes are visible from afar: marking warehouse aisles, steps and obstacles, and fencing off hazard areas.",
    ),
    usage: LL(["Pol va yo‘lak belgilash", "Zinapoya va to‘siqlar", "Xavfli zonalar"], ["Разметка пола и проходов", "Ступени и препятствия", "Опасные зоны"], ["Floor and aisle marking", "Steps and obstacles", "Hazard zones"]),
    facts: [madeIn],
    variants: [variant("standard", L("Sariq-qora", "Жёлто-чёрная", "Yellow-black"), ["hazard-a", "hazard-b"])],
  },
  {
    id: "foam-tape",
    category: "specialty",
    variantKind: "type",
    name: L("Ikki tomonlama ko‘pikli lenta", "Двусторонняя вспененная лента", "Double-Sided Foam Tape"),
    summary: L(
      "Yuqori yopishqoqli montaj lentasi — burg‘ulashsiz mahkamlash uchun.",
      "Высокоадгезивная монтажная лента — крепление без сверления.",
      "High-tack mounting tape — fix things without drilling.",
    ),
    description: L(
      "Ko‘pik asos notekis yuzalarga ham zich yopishadi. Ilgaklar, profillar, oynalar, reklama tablichkalari va avtomobil detallarini burg‘ulashsiz mahkamlash uchun.",
      "Вспененная основа плотно прилегает даже к неровным поверхностям. Для крючков, профилей, зеркал, табличек и автодеталей без сверления.",
      "The foam carrier conforms even to uneven surfaces. Mount hooks, profiles, mirrors, signs and car trim without drilling.",
    ),
    usage: LL(["Montaj ishlari", "Reklama va tablichkalar", "Avtomobil detallari"], ["Монтажные работы", "Реклама и таблички", "Автодетали"], ["Mounting", "Signs and displays", "Car trim"]),
    variants: [variant("standard", L("Oq ko‘pik", "Белая основа", "White foam"), ["foam"])],
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const imageUrl = (name: string, size: "lg" | "sm" = "lg") => `/images/catalog/${name}${size === "sm" ? "-sm" : ""}.webp`;
export const coverImage = (p: Product) => p.variants[0]?.images[0] ?? "";
export const allImages = (p: Product) => p.variants.flatMap((v) => v.images);
export const variantCount = products.reduce((n, p) => n + p.variants.length, 0);
