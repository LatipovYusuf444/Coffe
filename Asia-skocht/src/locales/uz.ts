/**
 * O‘zbekcha (asosiy til). Boshqa tillar shu tuzilmaga to‘liq mos bo‘lishi shart —
 * `Dictionary` turi buni TypeScript orqali tekshiradi.
 */
const uz = {
  meta: {
    title: "Asia Scotch — qadoqlash lentalari, izolenta va ofis lentalari",
    description:
      "O‘zbekistonda ishlab chiqarilgan Asia Scotch lentalari: shaffof qadoqlash lentasi 36–60 mm × 300 m gacha, logotipli lenta, izolenta, ofis, alyumin va signal lentalari. Ulgurji narx uchun so‘rov qoldiring.",
    ogAlt: "Asia Scotch — qadoqlash lentalari",
  },
  common: {
    requestQuote: "Narx so‘rash",
    demoBadge: "Namuna kontent",
    toBeConfirmed: "So‘rov bo‘yicha",
    close: "Yopish",
  },
  nav: {
    skip: "Asosiy kontentga o‘tish",
    home: "Bosh sahifa",
    products: "Katalog",
    about: "Biz haqimizda",
    quality: "Ishlab chiqarish",
    advantages: "Afzalliklar",
    pricing: "Tariflar",
    faq: "Savollar",
    contact: "Aloqa",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    primary: "Asosiy navigatsiya",
    language: "Til",
    toLight: "Yorug‘ mavzuga o‘tish",
    toDark: "Qorong‘i mavzuga o‘tish",
  },
  hero: {
    ctaPrimary: "Katalogni ko‘rish",
    ctaSecondary: "Narx so‘rash",
    orCall: "Yoki hoziroq qo‘ng‘iroq qiling:",
    chipDelivery: "Yetkazib berish xizmati",
    chipMin: "Buyurtma 5 qutidan",
    scroll: "Pastga aylantiring",
    carouselLabel: "Mahsulot taqdimoti",
    slideLabel: "{n}-slayd, jami {total}",
    prev: "Oldingi slayd",
    next: "Keyingi slayd",
    pause: "Avtomatik almashishni to‘xtatish",
    play: "Avtomatik almashishni yoqish",
    slides: [
      {
        eyebrow: "Shaffof qadoqlash lentasi",
        title: "36 dan 60 mm gacha.",
        accent: "300 metrgacha.",
        tail: "",
        description:
          "Asia Scotch’ning asosiy lentasi: tekis o‘ralgan rulon, brendli vtulka va 4 xil kenglikda 20 dan ortiq o‘lcham.",
      },
      {
        eyebrow: "Logotipli lenta",
        title: "Har bir qutida —",
        accent: "Asia Scotch",
        tail: "",
        description:
          "Butun uzunligi bo‘ylab brend tushirilgan lenta: jo‘natma tanib olinadi va ochilishdan himoyalanadi.",
      },
      {
        eyebrow: "Izolenta",
        title: "Besh rang.",
        accent: "Bitta ishonch.",
        tail: "",
        description:
          "Qizil, sariq, yashil, ko‘k va qora izolenta — simlarni izolyatsiyalash va fazalarni belgilash uchun.",
      },
      {
        eyebrow: "Ofis lentalari",
        title: "Stol ustida",
        accent: "rang va tartib.",
        tail: "",
        description:
          "Rangli vtulkali ixcham rulonlar — ofis, maktab va uy uchun yetti xil uyg‘unlikda.",
      },
      {
        eyebrow: "Sanoat rulonlari",
        title: "Katta hajm.",
        accent: "Kam to‘xtash.",
        tail: "",
        description:
          "Avtomatik liniyalar uchun keng va uzun rulonlar — ishlab chiqarish to‘xtovsiz ishlasin.",
      },
    ],
  },
  marquee: ["Shaffof lenta", "Logotipli lenta", "Izolenta", "Ofis lentasi", "Sanoat rulonlari", "Alyumin lenta", "Signal lenta", "Ko‘pikli lenta"],
  three: {
    loading: "3D model yuklanmoqda…",
    fallbackAlt: "Qadoqlash lentasi rulonining tasviri",
    unsupported: "Qurilmangizda 3D ko‘rinish mavjud emas — rasm ko‘rsatilmoqda.",
    contextLost: "3D ko‘rinish vaqtincha to‘xtadi — rasm ko‘rsatilmoqda.",
    canvasLabel: "Qadoqlash lentasining interaktiv 3D modeli",
  },
  viewer: {
    eyebrow: "360° ko‘rinish",
    title: "Rulonni qo‘lingizga olgandek ko‘ring",
    description:
      "Aylantiring, yaqinlashtiring va lenta turlarini solishtiring: plyonka qatlamlari, karton vtulka va qirralardagi yaltiroqlik — hammasi real vaqtda.",
    variantLabel: "Lenta turi",
    autoRotateOn: "Avtomatik aylanishni yoqish",
    autoRotateOff: "Avtomatik aylanishni to‘xtatish",
    reset: "Kamerani qaytarish",
    zoomIn: "Yaqinlashtirish",
    zoomOut: "Uzoqlashtirish",
    fullscreen: "To‘liq ekran",
    exitFullscreen: "To‘liq ekrandan chiqish",
    hint: "Aylantirish uchun suring, kattalashtirish uchun chimdiring yoki g‘ildirakdan foydalaning.",
    load: "3D ko‘rinishni yuklash",
    staticNote: "Tejamkor rejim: 3D faqat so‘rov bo‘yicha yuklanadi.",
    variants: {
      transparent: "Shaffof",
      brown: "Jigarrang",
      white: "Oq",
      printed: "Bosma",
    },
  },
  products: {
    eyebrow: "Katalog",
    title: "Asia Scotch mahsulotlari",
    description:
      "{products} ta mahsulot va {variants} ta o‘lcham hamda rang varianti — hammasi haqiqiy fotosuratlarda. Mahsulotni oching: o‘lchamni tanlang, tavsif va xususiyatlarini ko‘ring.",
    searchLabel: "Katalogdan qidirish",
    searchPlaceholder: "Masalan: 45 100, izolenta, ofis",
    filterLabel: "Toifa bo‘yicha saralash",
    all: "Barchasi",
    results: "{n} ta mahsulot",
    emptyTitle: "Bunday mahsulot topilmadi",
    emptyText: "Boshqa so‘z yoki o‘lcham bilan qidiring yoki filtrni tozalang. Kerakli lentani topa olmasangiz — so‘rov qoldiring.",
    reset: "Filtrni tozalash",
    details: "Batafsil",
    quote: "Narx so‘rash",
    popular: "Ommabop",
    ctaTitle: "Kerakli o‘lchamni topmadingizmi?",
    ctaText: "Kenglik, uzunlik yoki rangni yozing — mos variantni topib, narx bilan qaytamiz.",
    variant: "Variant",
    variantsCount: { size: "{n} ta o‘lcham", color: "{n} ta rang", type: "{n} ta variant" },
    variantKinds: { size: "O‘lcham", color: "Rang", type: "Variant" },
    gallery: "Mahsulot rasmlari",
    showImage: "{n}-rasmni ko‘rsatish",
    view3d: "3D",
    viewImages: "Foto",
    specsTitle: "Xususiyatlari",
    specsNote: "O‘lchamlar rulon yorlig‘idan olingan (masalan, 3,6×75 = 36 mm × 75 m). Qalinlik va narx so‘rov bo‘yicha.",
    usageTitle: "Qayerda ishlatiladi",
    related: "O‘xshash mahsulotlar",
    terms: "Buyurtma 5 qutidan · Yetkazib berish xizmati bor",
    specs: {
      width: "Kengligi",
      length: "Uzunligi",
      code: "Yorliqdagi kod",
      label: "Yorliq",
    },
    categories: {
      packing: "Qadoqlash",
      printed: "Logotipli",
      industrial: "Sanoat",
      office: "Ofis",
      electrical: "Izolenta",
      specialty: "Maxsus",
    },
  },
  gallery: {
    eyebrow: "Galereya",
    title: "Har bir rulon — yaqindan",
    description: "Barcha mahsulotlarimizning haqiqiy fotosuratlari. Rasm ustiga bosing — mahsulot va uning o‘lchamlari ochiladi.",
  },
  manufacturing: {
    eyebrow: "Ishlab chiqarish",
    title: "Plyonkadan tayyor rulongacha",
    description:
      "Sifatli lenta olti bosqichdan o‘tadi. Har birida bitta maqsad bor: rulon tekis o‘ralsin, mustahkam yopishsin va qutida ochilib ketmasin.",
    imageNote: "Illyustrativ tasvir",
    stepLabel: "Bosqich",
    steps: [
      {
        title: "Xomashyo tanlash",
        text: "Asos plyonka (odatda BOPP) va yelim tarkibi lentaning vazifasiga qarab tanlanadi: kundalik qadoq, og‘ir yuk yoki sovuq sharoit.",
      },
      {
        title: "Yelim qatlamini surtish",
        text: "Plyonka yuzasiga yelim mikron aniqligida bir tekis surtiladi va quritiladi — yopishish kuchi aynan shu bosqichda belgilanadi.",
      },
      {
        title: "Jumbo rulonga o‘rash",
        text: "Tayyor plyonka eni bir metrdan oshadigan katta “jumbo” rulonlarga o‘raladi va keyingi ishlovgacha dam oldiriladi.",
      },
      {
        title: "Kesish va qayta o‘rash",
        text: "Jumbo rulon aylanma pichoqlarda kerakli kenglikka kesilib, karton vtulkalarga tarang va tekis o‘raladi.",
      },
      {
        title: "Sifat nazorati",
        text: "Rulonlar ko‘rinishi, o‘ralish zichligi, qalinligi va yopishish kuchi bo‘yicha tekshiriladi. Nuqsonli rulon partiyaga qo‘shilmaydi.",
      },
      {
        title: "Qadoqlash va yetkazish",
        text: "Rulonlar qutilarga, qutilar paletlarga joylanadi va buyurtmachiga butun holda yetib boradi.",
      },
    ],
  },
  advantages: {
    eyebrow: "Nega Asia Scotch",
    title: "Qadoqlashda mayda narsa bo‘lmaydi",
    description: "Yaxshi lenta sezilmaydi — u shunchaki ishlaydi. Biz uni aynan shunday tanlashga yordam beramiz.",
    items: [
      {
        title: "Ishonchli yopishish",
        text: "Lentani qadoq materiali, yuk og‘irligi va harorat sharoitiga qarab tanlashda maslahat beramiz.",
      },
      {
        title: "Barqaror sifat",
        text: "Bir partiyadagi rulonlar bir xil uzunlik, rang va o‘ralishda bo‘lishiga e’tibor qaratamiz.",
      },
      {
        title: "Tez qadoqlash",
        text: "To‘g‘ri kenglik va uzunlikdagi lenta bilan qadoqlash tezlashadi, lenta sarfi esa kamayadi.",
      },
      {
        title: "Hammasi bir joyda",
        text: "Qadoqlash lentasidan izolentagacha, ofis lentasidan sanoat rulonigacha — bitta buyurtmada.",
      },
      {
        title: "Ulgurji hamkorlik",
        text: "Hajm, yetkazish muddati va to‘lov shartlari har bir mijoz bilan alohida kelishiladi.",
      },
    ],
  },
  story: {
    logoNote: "Asia Scotch · 3D logotip",
    eyebrow: "Biz haqimizda",
    title: "Har bir jo‘natma — ishonch belgisi",
    lead:
      "Mijozingiz qutini qo‘liga olgan birinchi soniyada sizning brendingiz haqida fikr shakllanadi. Ozoda yopilgan quti — g‘amxo‘rlik belgisi.",
    body:
      "Asia Scotch qadoqlash lentalari bilan shug‘ullanadi. Maqsadimiz oddiy: biznesingizga mos lentani tez topish, aniq narx berish va o‘z vaqtida yetkazish.",
    imageAlt: "Karton quti shaffof lenta bilan yopilmoqda",
    principles: [
      { title: "Aniqlik", text: "Mahsulot haqida faqat tekshirilgan ma’lumot beramiz va va’dalarni bo‘rttirmaymiz." },
      { title: "Ochiqlik", text: "Narx, muddat va shartlar so‘rov bo‘yicha aniq va yozma ravishda aytiladi." },
      { title: "Hamkorlik", text: "Har bir buyurtmani hajmidan qat’i nazar mijoz ehtiyojidan boshlaymiz." },
    ],
  },
  partners: {
    eyebrow: "Hamkorlar",
    title: "Bizga ishonganlar",
    emptyTitle: "Hamkorlar ro‘yxati tayyorlanmoqda",
    emptyText:
      "Hamkor kompaniyalar logotiplari ularning roziligi bilan shu yerda ko‘rsatiladi.",
  },
  delivery: {
    eyebrow: "Buyurtma va yetkazib berish",
    title: "5 qutidan buyurtma — eshigingizgacha yetkazamiz",
    description:
      "Asia Scotch lentalari ulgurji, qutilab sotiladi. Minimal buyurtma — 5 quti. Buyurtmangizni yetkazib berish xizmatimiz manzilingizga olib boradi.",
    badgeTitle: "qutidan boshlab",
    badgeText: "Buyurtmalar 5 va undan ko‘p qutidan qabul qilinadi.",
    notSold: "1 yoki 2 quti alohida sotilmaydi.",
    cards: [
      { title: "Minimal buyurtma — 5 quti", text: "Lentalar qutilab yetkaziladi. Bitta buyurtmada turli mahsulot va o‘lchamlarni jamlab, jami 5 qutidan boshlab buyurtma berishingiz mumkin." },
      { title: "Yetkazib berish xizmati", text: "Buyurtmangizni ko‘rsatilgan manzilga yetkazib beramiz. Yetkazish narxi va muddati manzil va hajmga qarab kelishiladi." },
      { title: "Telefon orqali buyurtma", text: "{phone} raqamiga qo‘ng‘iroq qiling yoki saytda so‘rov qoldiring — buyurtmani tez rasmiylashtiramiz." },
    ],
    stepsTitle: "Buyurtma qanday beriladi",
    steps: [
      { title: "Tanlang", text: "Katalogdan lenta turi va o‘lchamini tanlang." },
      { title: "Bog‘laning", text: "Qo‘ng‘iroq qiling yoki so‘rov qoldiring — kamida 5 quti." },
      { title: "Tasdiqlang", text: "Narx, miqdor va yetkazish manzilini kelishib olamiz." },
      { title: "Qabul qiling", text: "Buyurtma manzilingizga yetkaziladi." },
    ],
  },
  inquiry: {
    eyebrow: "Ulgurji so‘rov",
    orCall: "Tezroq bo‘lsa — qo‘ng‘iroq qiling, buyurtmani telefonda qabul qilamiz.",
    title: "Narxni bir kunda biling",
    description:
      "Lenta turi va taxminiy hajmni yozing — mos variant va narx bilan qaytamiz. Aniq o‘lchamni bilmasangiz ham bo‘ladi: birgalikda tanlaymiz.",
    name: "Ismingiz",
    phone: "Telefon raqam",
    phoneHint: "Masalan: +998 90 123 45 67",
    company: "Kompaniya",
    optional: "ixtiyoriy",
    product: "Mahsulot",
    productPlaceholder: "Mahsulotni tanlang",
    productOther: "Boshqa / hali aniq emas",
    quantity: "Miqdori (quti)",
    boxes: "quti",
    less: "Kamaytirish",
    more: "Ko‘paytirish",
    deliveryLabel: "Yetkazib berish",
    deliveryYes: "Kerak",
    deliveryNo: "O‘zim olaman",
    deliveryHint: "Manzilni xabar qismida yozing.",
    pickupHint: "Olib ketish joyi va vaqtini telefonda kelishamiz.",
    quantityHint: "Minimal buyurtma — 5 quti.",
    message: "Xabar",
    messageHint: "Kenglik, rang, bosma dizayn yoki yetkazish manzili",
    consent: "Ma’lumotlarim so‘rovga javob berish uchun ishlatilishiga roziman.",
    submit: "So‘rov yuborish",
    sending: "Yuborilmoqda…",
    required: "majburiy",
    errors: {
      name: "Ismingizni kiriting (kamida 2 ta belgi).",
      phone: "To‘g‘ri telefon raqam kiriting.",
      product: "Mahsulotni tanlang.",
      quantity: "Minimal buyurtma — 5 quti. 1–2 quti alohida sotilmaydi.",
      message: "Xabar 1000 belgidan oshmasin.",
      consent: "Davom etish uchun roziligingiz kerak.",
      summary: "Iltimos, belgilangan maydonlarni to‘g‘rilang.",
      tooFast: "Shakl juda tez yuborildi. Iltimos, qaytadan urinib ko‘ring.",
    },
    success: "Rahmat! So‘rovingiz qabul qilindi. Tez orada bog‘lanamiz.",
    failure: "So‘rovni yuborib bo‘lmadi. Iltimos, keyinroq qayta urinib ko‘ring.",
    notConfiguredTitle: "Onlayn yuborish hali ulanmagan",
    notConfiguredText:
      "So‘rovingiz hech qayerga yuborilmadi. Quyidagi matnni nusxalab, kompaniya bilan bevosita bog‘lanishingiz mumkin.",
    copy: "Matnni nusxalash",
    copied: "Nusxalandi",
    via: "Orqali yuborish:",
    summaryTitle: "Narx so‘rovi",
    variantLine: "Tanlangan variant",
  },
  pricing: {
    eyebrow: "Tariflar",
    title: "Biznesingiz hajmiga mos hamkorlik",
    description:
      "Bir nechta qutidan tortib ishlab chiqarish liniyasigacha — har bir hajm uchun o‘z shartlari bor. O‘zingizga mos tarifni tanlang, narxni hisoblab beramiz.",
    priceLabel: "Narx",
    priceOnRequest: "So‘rov bo‘yicha",
    popular: "Ko‘p tanlanadi",
    cta: "Narxni bilish",
    note: "Narx lenta turi, o‘lchami, hajmi va yetkazish shartlariga qarab hisoblanadi. Aniq taklifni so‘rovingizdan keyin yuboramiz.",
    tiers: [
      {
        name: "Start",
        for: "Kichik biznes, onlayn do‘konlar va ofislar uchun.",
        min: "5 qutidan boshlab",
        features: [
          "Katalogdagi barcha standart o‘lchamlar",
          "Mos lentani tanlashda bepul maslahat",
          "Tez javob va oddiy buyurtma jarayoni",
          "Qayta buyurtma berish oson",
        ],
      },
      {
        name: "Biznes",
        for: "Ulgurji savdo, omborlar va logistika kompaniyalari uchun.",
        min: "Ulgurji hajmlar — quti va paletlab",
        features: [
          "Hajmga qarab alohida ulgurji narx",
          "Barcha toifalar, jumladan sanoat lentalari",
          "Muntazam yetkazib berish jadvalini kelishish",
          "Buyurtmalar bo‘yicha shaxsiy menejer",
        ],
      },
      {
        name: "Korporativ",
        for: "Ishlab chiqaruvchilar va yirik brendlar uchun.",
        min: "Katta hajm va uzoq muddatli hamkorlik",
        features: [
          "Logotipli lenta — individual dizayn bilan",
          "Avtomatik liniyalar uchun mashina rulonlari",
          "Maxsus o‘lcham va talablar bo‘yicha taklif",
          "Shartnoma va hisob-hujjatlar bilan ishlash",
        ],
      },
    ],
  },
  company: {
    title: "Kompaniya haqida qisqacha",
    text: "Asia Scotch — qadoqlash lentalari va qadoqlash aksessuarlariga ixtisoslashgan kompaniya. Asosiy ma’lumotlar quyida.",
    facts: [
      { label: "Minimal buyurtma", value: "5 quti" },
      { label: "Yetkazib berish", value: "Yetkazib berish xizmati mavjud" },
      { label: "Faoliyat yo‘nalishi", value: "Qadoqlash lentalari va aksessuarlar savdosi" },
      { label: "Assortiment", value: "Qadoqlash va logotipli lentalar, sanoat rulonlari, izolenta, ofis, alyumin, signal va ko‘pikli lentalar" },
      { label: "Ishlab chiqarilgan joy", value: "O‘zbekiston (mahsulot yorlig‘ida ko‘rsatilgan)" },
      { label: "Kimlar uchun", value: "Kichik biznes, ulgurji savdo, omborlar va ishlab chiqaruvchilar" },
      { label: "Xizmat ko‘rsatish tillari", value: "O‘zbek, rus, ingliz" },
      { label: "Buyurtma berish", value: "Sayt orqali so‘rov — narx va shartlar alohida kelishiladi" },
    ],
    legalName: "Yuridik nomi",
    founded: "Tashkil etilgan yil",
    tin: "STIR",
    workingHours: "Ish vaqti",
  },
  faq: {
    eyebrow: "Savollar",
    title: "Ko‘p beriladigan savollar",
    draftNote: "Javob topmadingizmi? So‘rov shaklida savolingizni yozing.",
    items: [
      {
        q: "Qaysi lentani tanlashim kerak?",
        a: "Kundalik qutilar uchun shaffof yoki jigarrang lenta yetarli. Og‘ir yuklar uchun sanoat lentasi, avtomatik liniya uchun uzun mashina rulonlari, brend uchun esa logotipli lenta mos keladi. Ikkilansangiz — so‘rov qoldiring, birga tanlaymiz.",
      },
      {
        q: "Ulgurji hajmda buyurtma berish mumkinmi?",
        a: "Ha, biz qutilab sotamiz. Minimal buyurtma — 5 quti, 1–2 quti alohida sotilmaydi. Bitta buyurtmada turli mahsulotlarni jamlash mumkin.",
      },
      {
        q: "Yetkazib berish bormi?",
        a: "Ha, yetkazib berish xizmatimiz bor. Buyurtmani ko‘rsatilgan manzilga olib boramiz; narx va muddat manzil va hajmga qarab kelishiladi. Xohlasangiz, o‘zingiz olib ketishingiz ham mumkin.",
      },
      {
        q: "Narxni qanday bilaman?",
        a: "Sahifadagi “Narx so‘rash” shaklini to‘ldiring. Narx lenta turi, o‘lchami va hajmiga bog‘liq, shuning uchun aniq taklif so‘rovdan keyin beriladi.",
      },
      {
        q: "Logotipli lenta buyurtma qilsa bo‘ladimi?",
        a: "Ha, bosma lenta individual dizayn asosida tayyorlanadi. Logotip faylingiz, ranglar va taxminiy tirajni so‘rovda yozing.",
      },
      {
        q: "O‘lchamlar qanday yoziladi?",
        a: "Rulon yorlig‘ida kenglik santimetrda, uzunlik metrda yoziladi: masalan, 3,6×75 — 36 mm × 75 m, 6,0×300 — 60 mm × 300 m. Qalinlik va narxni so‘rov orqali aniqlashtiramiz.",
      },
    ],
  },
  contact: {
    eyebrow: "Aloqa",
    title: "Keling, gaplashamiz",
    description: "Savolingiz yoki buyurtmangiz bormi? So‘rov qoldiring — mos yechim bilan qaytamiz.",
    phone: "Telefon",
    email: "Elektron pochta",
    address: "Manzil",
    social: "Ijtimoiy tarmoqlar",
    pendingTitle: "Aloqa ma’lumotlari tez orada",
    pendingText:
      "Telefon, pochta va manzil shu yerga qo‘shiladi. Hozircha so‘rov shaklidan foydalaning — u eng tez yo‘l.",
    toForm: "So‘rov shakliga o‘tish",
    callToOrder: "Buyurtma uchun qo‘ng‘iroq",
    call: "Qo‘ng‘iroq qilish",
    mapTitle: "Xaritada joylashuv",
  },
  footer: {
    description: "Qadoqlash lentalari: shaffof, jigarrang, logotipli, sanoat va maxsus yechimlar.",
    navTitle: "Bo‘limlar",
    productsTitle: "Katalog",
    contactTitle: "Aloqa",
    contactPending: "Aloqa ma’lumotlari qo‘shilmoqda",
    rights: "Barcha huquqlar himoyalangan.",
    backToTop: "Yuqoriga qaytish",
    demo: "Katalogdagi rasmlar — haqiqiy mahsulot fotosuratlari. Ishlab chiqarish bo‘limidagi tasvirlar illyustrativ.",
  },
};

export default uz;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type Dictionary = Widen<typeof uz>;
