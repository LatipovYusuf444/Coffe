/**
 * O‘zbekcha (asosiy til). Boshqa tillar shu tuzilmaga to‘liq mos bo‘lishi shart —
 * `Dictionary` turi buni TypeScript orqali tekshiradi.
 */
const uz = {
  meta: {
    title: "ASIA SKOCH — qadoqlash lentalari: shaffof, jigarrang, bosma",
    description:
      "Qadoqlash lentalarining to‘liq katalogi: shaffof, jigarrang, logotipli, sanoat va maxsus lentalar hamda dispenserlar. Ulgurji narx uchun so‘rov qoldiring.",
    ogAlt: "ASIA SKOCH — qadoqlash lentalari",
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
    scroll: "Pastga aylantiring",
    carouselLabel: "Mahsulot taqdimoti",
    slideLabel: "{n}-slayd, jami {total}",
    prev: "Oldingi slayd",
    next: "Keyingi slayd",
    pause: "Avtomatik almashishni to‘xtatish",
    play: "Avtomatik almashishni yoqish",
    slides: [
      {
        eyebrow: "Shaffof lenta",
        title: "Qadoq yopiq.",
        accent: "Ko‘rinishi toza.",
        tail: "",
        description:
          "Yorliq va yozuvlarni yashirmaydigan shaffof lenta — onlayn do‘kon, ombor va ofisdagi kundalik jo‘natmalar uchun.",
      },
      {
        eyebrow: "Jigarrang lenta",
        title: "Karton bilan",
        accent: "bir rangda,",
        tail: "bir butun",
        description:
          "Gofrokarton rangidagi lenta qutini ozoda qiladi va qayta ochilganini darhol ko‘rsatadi. Ombor va logistika uchun klassika.",
      },
      {
        eyebrow: "Logotipli lenta",
        title: "Har bir quti —",
        accent: "brendingiz",
        tail: "elchisi",
        description:
          "Logotip va ranglaringiz tushirilgan lenta jo‘natmani tanib bo‘ladigan qiladi va ochilishdan himoya qiladi.",
      },
      {
        eyebrow: "Sanoat yechimlari",
        title: "Katta hajm.",
        accent: "Kam to‘xtash.",
        tail: "",
        description:
          "Qalin lentalar va avtomatik mashinalar uchun uzun rulonlar — ishlab chiqarish liniyangiz to‘xtovsiz ishlashi uchun.",
      },
    ],
  },
  marquee: ["Shaffof", "Jigarrang", "Logotipli", "Sanoat", "Bo‘yoq lentasi", "Ikki tomonlama", "Rangli", "Dispenserlar"],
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
    title: "Har bir vazifa uchun o‘z lentasi",
    description:
      "Kundalik jo‘natmadan avtomatik liniyagacha — 13 ta mahsulot, 6 ta toifa. Mahsulotni oching: tavsif, qo‘llanilishi va texnik ko‘rsatkichlarini ko‘rasiz.",
    searchLabel: "Katalogdan qidirish",
    searchPlaceholder: "Masalan: shaffof, ombor, bo‘yoq",
    filterLabel: "Toifa bo‘yicha saralash",
    all: "Barchasi",
    results: "{n} ta mahsulot",
    emptyTitle: "Bunday mahsulot topilmadi",
    emptyText: "Boshqa so‘z bilan qidiring yoki filtrni tozalang. Kerakli lentani topa olmasangiz — so‘rov qoldiring.",
    reset: "Filtrni tozalash",
    details: "Batafsil",
    quote: "Narx so‘rash",
    popular: "Ommabop",
    ctaTitle: "Kerakli lentani topmadingizmi?",
    ctaText: "O‘lcham, rang yoki maxsus talabni yozing — mos variantni topib, narx bilan qaytamiz.",
    variant: "Rang varianti",
    gallery: "Mahsulot tasvirlari",
    showImage: "{n}-tasvirni ko‘rsatish",
    view3d: "3D",
    viewImages: "Foto",
    specsTitle: "Texnik ko‘rsatkichlar",
    specsNote: "Bozordagi odatiy qiymatlar. Aniq o‘lcham va mavjudligini so‘rov orqali tasdiqlang.",
    usageTitle: "Qayerda ishlatiladi",
    optionsTitle: "Variantlar",
    related: "O‘xshash mahsulotlar",
    specs: {
      material: "Asos",
      width: "Kengligi",
      length: "Uzunligi",
      thickness: "Qalinligi",
      adhesive: "Yelim turi",
      color: "Rangi",
    },
    categories: {
      transparent: "Shaffof",
      brown: "Jigarrang",
      printed: "Bosma",
      industrial: "Sanoat",
      specialty: "Maxsus",
      accessories: "Aksessuarlar",
    },
    demoNote:
      "Rasmlar — studiya vizualizatsiyasi. Narx, o‘lcham va mavjudlik so‘rov orqali tasdiqlanadi.",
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
    eyebrow: "Nega ASIA SKOCH",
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
        text: "To‘g‘ri lenta va dispenser bilan bitta quti soniyalarda yopiladi, lenta sarfi esa kamayadi.",
      },
      {
        title: "Hammasi bir joyda",
        text: "Shaffofdan logotiplisigacha, bo‘yoq lentasidan dispensergacha — bitta buyurtmada.",
      },
      {
        title: "Ulgurji hamkorlik",
        text: "Hajm, yetkazish muddati va to‘lov shartlari har bir mijoz bilan alohida kelishiladi.",
      },
    ],
  },
  story: {
    eyebrow: "Biz haqimizda",
    title: "Har bir jo‘natma — ishonch belgisi",
    lead:
      "Mijozingiz qutini qo‘liga olgan birinchi soniyada sizning brendingiz haqida fikr shakllanadi. Ozoda yopilgan quti — g‘amxo‘rlik belgisi.",
    body:
      "ASIA SKOCH qadoqlash lentalari bilan shug‘ullanadi. Maqsadimiz oddiy: biznesingizga mos lentani tez topish, aniq narx berish va o‘z vaqtida yetkazish.",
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
  inquiry: {
    eyebrow: "Ulgurji so‘rov",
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
    quantity: "Miqdori",
    quantityHint: "Masalan: 200 rulon yoki 10 quti",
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
      quantity: "Miqdorni kiriting.",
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
        min: "Kichik hajmdagi buyurtmalar",
        features: [
          "Katalogdagi standart lentalar va dispenserlar",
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
    text: "ASIA SKOCH — qadoqlash lentalari va qadoqlash aksessuarlariga ixtisoslashgan kompaniya. Asosiy ma’lumotlar quyida.",
    facts: [
      { label: "Faoliyat yo‘nalishi", value: "Qadoqlash lentalari va aksessuarlar savdosi" },
      { label: "Assortiment", value: "13 ta mahsulot, 6 ta toifa: shaffof, jigarrang, bosma, sanoat, maxsus lentalar va dispenserlar" },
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
        a: "Ha. Ulgurji so‘rovda kerakli mahsulot va taxminiy hajmni ko‘rsating — minimal partiya, narx va yetkazish muddati shu asosda kelishiladi.",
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
        q: "Katalogdagi texnik ko‘rsatkichlar aniqmi?",
        a: "Katalogda har bir lenta turi uchun bozordagi odatiy qiymatlar keltirilgan. Aniq kenglik, uzunlik va qalinlik mavjudligini so‘rov orqali tasdiqlaymiz.",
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
    demo: "Saytdagi rasmlar — studiya vizualizatsiyasi.",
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
