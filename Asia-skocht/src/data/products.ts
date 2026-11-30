/**
 * DEMO PRODUCT DATA — configurable placeholder content.
 *
 * These entries are NOT a verified ASIA SKOCH catalog. Technical values are
 * left as `null` on purpose and render as “to be confirmed”. Replace with real
 * data (and add `images` / `model` paths) when the company supplies it.
 */
import type { Localized } from "@/lib/i18n";
import type { TapeVariant } from "@/lib/tape";

export const productCategories = ["transparent", "brown", "printed", "industrial", "specialty"] as const;
export type ProductCategory = (typeof productCategories)[number];

export interface ProductSpecs {
  width: Localized | null;
  length: Localized | null;
  thickness: Localized | null;
  adhesive: Localized | null;
}

export interface Product {
  id: string;
  category: ProductCategory;
  /** First variant is the default. */
  variants: TapeVariant[];
  name: Localized;
  summary: Localized;
  usage: Localized<string[]>;
  specs: ProductSpecs;
  /** Optional real photos in /public/images/products (leave empty until supplied). */
  images?: string[];
  /** Optional GLB model in /public/models (see docs/3D-MODELS.md). */
  model?: string;
}

const tbc: ProductSpecs = { width: null, length: null, thickness: null, adhesive: null };

export const products: Product[] = [
  {
    id: "transparent-packing",
    category: "transparent",
    variants: ["transparent"],
    name: {
      uz: "Shaffof qadoqlash lentasi",
      ru: "Прозрачная упаковочная лента",
      en: "Transparent Packing Tape",
    },
    summary: {
      uz: "Qadoq ko‘rinishini saqlaydigan universal shaffof lenta.",
      ru: "Универсальная прозрачная лента, сохраняющая вид упаковки.",
      en: "Versatile clear tape that keeps packaging looking clean.",
    },
    usage: {
      uz: ["Karton qutilarni yopish", "Do‘kon va onlayn savdo qadoqlari", "Kundalik ofis ishlari"],
      ru: ["Заклейка картонных коробок", "Упаковка для магазинов и e-commerce", "Повседневные офисные задачи"],
      en: ["Sealing cardboard boxes", "Retail and e-commerce packaging", "Everyday office use"],
    },
    specs: tbc,
  },
  {
    id: "brown-packing",
    category: "brown",
    variants: ["brown"],
    name: {
      uz: "Jigarrang qadoqlash lentasi",
      ru: "Коричневая упаковочная лента",
      en: "Brown Packing Tape",
    },
    summary: {
      uz: "Gofrokarton rangiga mos, ombor va logistika uchun.",
      ru: "В тон гофрокартону — для склада и логистики.",
      en: "Matches corrugated board — made for warehouses and logistics.",
    },
    usage: {
      uz: ["Ombor qadoqlari", "Yuk tashish qutilari", "Arxiv qutilari"],
      ru: ["Складская упаковка", "Транспортные коробки", "Архивные коробки"],
      en: ["Warehouse packing", "Shipping cartons", "Archive boxes"],
    },
    specs: tbc,
  },
  {
    id: "custom-printed",
    category: "printed",
    variants: ["printed", "white"],
    name: {
      uz: "Bosma brend lentasi",
      ru: "Лента с фирменной печатью",
      en: "Custom Printed Branding Tape",
    },
    summary: {
      uz: "Logotip yoki yozuv tushirilgan lenta — buyurtma asosida.",
      ru: "Лента с логотипом или надписью — под заказ.",
      en: "Tape carrying your logo or message — made to order.",
    },
    usage: {
      uz: ["Brendli jo‘natmalar", "Ochilganini ko‘rsatuvchi qadoq", "Marketing va reklama"],
      ru: ["Брендированные отправки", "Контроль вскрытия упаковки", "Маркетинг и реклама"],
      en: ["Branded shipments", "Tamper-evident packaging", "Marketing and promotion"],
    },
    specs: tbc,
  },
  {
    id: "industrial-heavy",
    category: "industrial",
    variants: ["brown", "transparent"],
    name: {
      uz: "Sanoat qadoqlash lentasi",
      ru: "Промышленная упаковочная лента",
      en: "Industrial Packaging Tape",
    },
    summary: {
      uz: "Katta hajmdagi va og‘ir qadoqlar uchun mo‘ljallangan toifa.",
      ru: "Категория для больших объёмов и тяжёлой упаковки.",
      en: "A category intended for high-volume and heavier packaging.",
    },
    usage: {
      uz: ["Ishlab chiqarish liniyalari", "Og‘ir qutilar", "Avtomatik qadoqlash"],
      ru: ["Производственные линии", "Тяжёлые коробки", "Автоматическая упаковка"],
      en: ["Production lines", "Heavier cartons", "Automated packing"],
    },
    specs: tbc,
  },
  {
    id: "white-packing",
    category: "specialty",
    variants: ["white"],
    name: {
      uz: "Oq qadoqlash lentasi",
      ru: "Белая упаковочная лента",
      en: "White Packing Tape",
    },
    summary: {
      uz: "Oq va rangli qutilar uchun toza, yozish mumkin bo‘lgan yuza.",
      ru: "Чистая поверхность для белых и цветных коробок, на ней можно писать.",
      en: "A clean, writable surface for white and coloured boxes.",
    },
    usage: {
      uz: ["Oq qutilar", "Belgilash va yozuvlar", "Ko‘rgazma qadoqlari"],
      ru: ["Белые коробки", "Маркировка и надписи", "Выставочная упаковка"],
      en: ["White boxes", "Labelling and notes", "Display packaging"],
    },
    specs: tbc,
  },
  {
    id: "fragile-warning",
    category: "specialty",
    variants: ["printed"],
    name: {
      uz: "Ogohlantiruvchi bosma lenta",
      ru: "Предупреждающая лента с печатью",
      en: "Printed Warning Tape",
    },
    summary: {
      uz: "“Ehtiyot bo‘ling” kabi belgilar tushirilgan lenta toifasi.",
      ru: "Категория лент с надписями вроде «Осторожно».",
      en: "A category of tapes carrying notices such as “Fragile”.",
    },
    usage: {
      uz: ["Mo‘rt yuklar", "Maxsus ishlov talab qiladigan qadoqlar"],
      ru: ["Хрупкие грузы", "Упаковка, требующая особого обращения"],
      en: ["Fragile goods", "Packages needing special handling"],
    },
    specs: tbc,
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
