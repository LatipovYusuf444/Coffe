/**
 * O‘zbekcha (asosiy til). Boshqa tillar shu tuzilmaga to‘liq mos bo‘lishi shart —
 * `Dictionary` turi buni TypeScript orqali tekshiradi.
 *
 * Eslatma: mahsulot, ishlab chiqarish va FAQ matnlari — tahrirlanadigan
 * qoralama (draft) kontent. Tasdiqlangan ma’lumot kelgach yangilang.
 */
const uz = {
  meta: {
    title: "ASIA SKOCH — qadoqlash uchun yopishqoq lentalar",
    description:
      "ASIA SKOCH: shaffof, jigarrang, bosma va sanoat qadoqlash lentalari. Ulgurji so‘rov yuboring va mos yechimni tanlang.",
    ogAlt: "ASIA SKOCH — qadoqlash lentasi",
  },
  common: {
    requestQuote: "Narx so‘rash",
    demoBadge: "Namuna kontent",
    toBeConfirmed: "Aniqlashtiriladi",
    close: "Yopish",
  },
  nav: {
    skip: "Asosiy kontentga o‘tish",
    home: "Bosh sahifa",
    products: "Mahsulotlar",
    about: "Biz haqimizda",
    quality: "Sifat",
    advantages: "Afzalliklar",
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
    ctaPrimary: "Mahsulotlarni ko‘rish",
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
        title: "Har bir qutini",
        accent: "toza va ishonchli",
        tail: "yopish uchun",
        description:
          "Qadoq ko‘rinishini buzmaydigan shaffof lenta — kundalik jo‘natmalar va do‘kon qadoqlari uchun.",
      },
      {
        eyebrow: "Jigarrang lenta",
        title: "Gofrokarton bilan",
        accent: "uyg‘un",
        tail: "va mustahkam",
        description:
          "Karton rangiga mos jigarrang lenta — ombor va logistika qadoqlari uchun tabiiy tanlov.",
      },
      {
        eyebrow: "Bosma lenta",
        title: "Brendingiz",
        accent: "har bir jo‘natmada",
        tail: "",
        description:
          "Logotip yoki yozuv tushirilgan lenta — buyurtma asosida tayyorlash imkoniyati haqida so‘rang.",
      },
      {
        eyebrow: "Sanoat yechimlari",
        title: "Katta hajmdagi",
        accent: "qadoqlash",
        tail: "uchun",
        description:
          "Ishlab chiqarish va ulgurji savdo ehtiyojlari uchun mos lenta turini birgalikda tanlaymiz.",
      },
    ],
  },
  three: {
    loading: "3D model yuklanmoqda…",
    fallbackAlt: "Qadoqlash lentasi rulonining tasviri",
    unsupported: "Qurilmangizda 3D ko‘rinish mavjud emas — rasm ko‘rsatilmoqda.",
    contextLost: "3D ko‘rinish vaqtincha to‘xtadi — rasm ko‘rsatilmoqda.",
    canvasLabel: "Qadoqlash lentasining interaktiv 3D modeli",
  },
  viewer: {
    eyebrow: "360° ko‘rinish",
    title: "Lentani har tomondan ko‘ring",
    description:
      "Aylantiring, yaqinlashtiring va turli lenta variantlarini solishtiring. Model namoyish uchun yaratilgan; haqiqiy mahsulot fotosuratlari keyinroq qo‘shiladi.",
    variantLabel: "Lenta varianti",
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
    eyebrow: "Kolleksiya",
    title: "Qadoqlash lentalari",
    description:
      "Quyidagi toifalar namoyish uchun. Aniq assortiment, o‘lchamlar va texnik ko‘rsatkichlar so‘rov bo‘yicha taqdim etiladi.",
    searchLabel: "Mahsulot qidirish",
    searchPlaceholder: "Masalan: shaffof",
    filterLabel: "Toifa bo‘yicha saralash",
    all: "Barchasi",
    results: "{n} ta mahsulot",
    emptyTitle: "Hech narsa topilmadi",
    emptyText: "Boshqa so‘z bilan qidirib ko‘ring yoki filtrni tozalang.",
    reset: "Filtrni tozalash",
    details: "Batafsil",
    quote: "Narx so‘rash",
    variant: "Rang varianti",
    gallery: "Mahsulot tasvirlari",
    showImage: "{n}-tasvirni ko‘rsatish",
    view3d: "3D ko‘rinish",
    viewImages: "Tasvirlar",
    specsTitle: "Texnik ma’lumotlar",
    usageTitle: "Qo‘llanilishi",
    optionsTitle: "Mavjud variantlar",
    related: "O‘xshash mahsulotlar",
    specs: {
      width: "Kengligi",
      length: "Uzunligi",
      thickness: "Qalinligi",
      color: "Rangi",
      adhesive: "Yopishqoq turi",
    },
    categories: {
      transparent: "Shaffof",
      brown: "Jigarrang",
      printed: "Bosma",
      industrial: "Sanoat",
      specialty: "Maxsus",
    },
    demoNote:
      "Mahsulotlar namoyish uchun keltirilgan va ASIA SKOCHning tasdiqlangan katalogi emas.",
  },
  manufacturing: {
    eyebrow: "Ishlab chiqarish va sifat",
    title: "Lenta qanday tayyorlanadi",
    description:
      "Qadoqlash lentasi ishlab chiqarishning umumiy bosqichlari. ASIA SKOCHga oid aniq jarayon, uskunalar va sertifikatlar tasdiqlangach qo‘shiladi.",
    stepLabel: "Bosqich",
    steps: [
      {
        title: "Xomashyo tanlash",
        text: "Plyonka asos va yopishqoq tarkib mahsulotning maqsadiga qarab tanlanadi.",
      },
      {
        title: "Yopishqoq qatlam surtish",
        text: "Plyonka yuzasiga yopishqoq qatlam bir tekis surtiladi va quritiladi.",
      },
      {
        title: "Katta rulonga o‘rash",
        text: "Tayyor plyonka keyingi ishlov uchun katta “jumbo” rulonlarga o‘raladi.",
      },
      {
        title: "Kesish va o‘rash",
        text: "Jumbo rulon kerakli kenglikda kesilib, karton vtulkalarga o‘raladi.",
      },
      {
        title: "Sifat nazorati",
        text: "Rulonlar ko‘rinishi, o‘ralish sifati va yopishish xususiyati bo‘yicha tekshiriladi.",
      },
      {
        title: "Qadoqlash va yetkazish",
        text: "Tayyor mahsulot qutilarga joylanib, buyurtmachiga jo‘natiladi.",
      },
    ],
  },
  advantages: {
    eyebrow: "Nega ASIA SKOCH",
    title: "Qadoqlashga jiddiy yondashuv",
    description: "Biz uchun muhim bo‘lgan tamoyillar — va siz ularni tekshirib ko‘rishingiz mumkin.",
    items: [
      {
        title: "Ishonchli yopishish",
        text: "Lenta turini qadoq materiali va sharoitiga qarab tanlashga yordam beramiz.",
      },
      {
        title: "Barqaror sifat",
        text: "Har bir partiyada bir xil ko‘rinish va o‘ralishga e’tibor qaratamiz.",
      },
      {
        title: "Qadoqlash samaradorligi",
        text: "To‘g‘ri tanlangan lenta qadoqlash vaqtini va sarfni kamaytiradi.",
      },
      {
        title: "Qulay tanlov",
        text: "Shaffof, jigarrang, bosma va sanoat lentalari — bitta joyda.",
      },
      {
        title: "Ulgurji so‘rovlar",
        text: "Hajm va muddatlarni so‘rov orqali kelishib olish mumkin.",
      },
    ],
  },
  story: {
    eyebrow: "Biz haqimizda",
    title: "Har bir jo‘natma — ishonch belgisi",
    lead:
      "ASIA SKOCH qadoqlash lentalari bilan shug‘ullanadi. Bizning maqsadimiz — mijoz uchun to‘g‘ri lentani tanlashni oddiy va tushunarli qilish.",
    body:
      "Kompaniya tarixi, ishlab chiqarish quvvati va raqamli ko‘rsatkichlar tasdiqlangan ma’lumotlar bilan shu yerga qo‘shiladi. Hozircha biz va’dalar emas, yondashuvimiz haqida gapiramiz.",
    principles: [
      { title: "Aniqlik", text: "Mahsulot haqida faqat tasdiqlangan ma’lumot beramiz." },
      { title: "Ochiqlik", text: "Narx va shartlar so‘rov bo‘yicha aniq aytiladi." },
      { title: "Hamkorlik", text: "Har bir buyurtmani mijoz ehtiyojidan boshlaymiz." },
    ],
  },
  partners: {
    eyebrow: "Hamkorlar",
    title: "Bizga ishonganlar",
    emptyTitle: "Hamkorlar ro‘yxati tayyorlanmoqda",
    emptyText:
      "Hamkor kompaniyalar logotiplari ularning roziligi bilan va tasdiqlangandan keyin shu yerda ko‘rsatiladi.",
  },
  inquiry: {
    eyebrow: "Ulgurji so‘rov",
    title: "Narx so‘rovini yuboring",
    description:
      "Kerakli lenta turi va hajmini yozing — biz mos variant va narxni aniqlashtiramiz.",
    name: "Ismingiz",
    phone: "Telefon raqam",
    phoneHint: "Masalan: +998 90 123 45 67",
    company: "Kompaniya",
    optional: "ixtiyoriy",
    product: "Mahsulot",
    productPlaceholder: "Mahsulotni tanlang",
    productOther: "Boshqa / aniq emas",
    quantity: "Miqdori",
    quantityHint: "Masalan: 200 rulon yoki 10 quti",
    message: "Xabar",
    messageHint: "O‘lcham, rang yoki boshqa talablar",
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
  faq: {
    eyebrow: "Savollar",
    title: "Ko‘p beriladigan savollar",
    draftNote: "Javoblar qoralama holatda va tasdiqlangach yangilanadi.",
    items: [
      {
        q: "Qanday lenta turlari mavjud?",
        a: "Saytda shaffof, jigarrang, bosma, sanoat va maxsus lenta toifalari ko‘rsatilgan. Aniq assortimentni so‘rov orqali bilib olishingiz mumkin.",
      },
      {
        q: "Ulgurji hajmda buyurtma berish mumkinmi?",
        a: "Ha, ulgurji so‘rov yuborishingiz mumkin. Minimal hajm va shartlar so‘rov bo‘yicha kelishiladi.",
      },
      {
        q: "Narxni qanday bilsam bo‘ladi?",
        a: "“Narx so‘rash” shaklini to‘ldiring: mahsulot turi va miqdorni ko‘rsating. Narx shu ma’lumotlar asosida aniqlanadi.",
      },
      {
        q: "Qanday texnik ma’lumotlar beriladi?",
        a: "Kenglik, uzunlik, qalinlik, rang va yopishqoq turi kabi ko‘rsatkichlar mahsulot bo‘yicha alohida taqdim etiladi.",
      },
      {
        q: "Kompaniya bilan qanday bog‘lanaman?",
        a: "Sahifadagi so‘rov shaklidan foydalaning. Tasdiqlangan telefon va manzil “Aloqa” bo‘limiga qo‘shiladi.",
      },
    ],
  },
  contact: {
    eyebrow: "Aloqa",
    title: "Keling, gaplashamiz",
    description: "Savolingiz yoki buyurtmangiz bo‘lsa, so‘rov qoldiring.",
    phone: "Telefon",
    email: "Elektron pochta",
    address: "Manzil",
    social: "Ijtimoiy tarmoqlar",
    pendingTitle: "Aloqa ma’lumotlari tez orada",
    pendingText:
      "Tasdiqlangan telefon, pochta va manzil shu yerga qo‘shiladi. Hozircha so‘rov shaklidan foydalaning.",
    toForm: "So‘rov shakliga o‘tish",
    mapTitle: "Xaritada joylashuv",
  },
  footer: {
    description: "Qadoqlash uchun yopishqoq lentalar: shaffof, jigarrang, bosma va sanoat yechimlari.",
    navTitle: "Bo‘limlar",
    productsTitle: "Mahsulotlar",
    contactTitle: "Aloqa",
    contactPending: "Aloqa ma’lumotlari qo‘shilmoqda",
    rights: "Barcha huquqlar himoyalangan.",
    backToTop: "Yuqoriga qaytish",
    demo: "Saytdagi mahsulot va jarayon tavsiflari namoyish uchun.",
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
