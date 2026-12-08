/**
 * Local landing pages for search: one page per region (a hub) and one per
 * region × topic ("Namanganda POS tizim", "Namanganda market
 * avtomatlashtirish", …), plus the index that lists every region.
 *
 * URLs (Uzbek only on purpose — this is local search, not a product feature;
 * the i18n-static step leaves these pages alone, see CITY_ONLY there):
 *
 *   /hududlar/                        every region
 *   /namangan/                        the region hub
 *   /namangan/pos-tizim/              region × topic
 *
 * Text is written once per topic; the region parts (name, locative form,
 * districts) are filled in per page, which is what makes each URL different
 * to a reader and to Google.
 */
import { SOLUTIONS } from "./solutions";

export interface Region {
  slug: string;
  /** "Namangan" */
  name: string;
  /** "Namanganda" — the locative form, used in sentences and headings */
  loc: string;
  /** "Namanganning" — the genitive form */
  gen: string;
  /** Cities and districts, for the local service block and internal relevance */
  districts: string[];
}

export const REGIONS: Region[] = [
  {
    slug: "toshkent-shahri",
    name: "Toshkent shahri",
    loc: "Toshkent shahrida",
    gen: "Toshkent shahrining",
    districts: ["Chilonzor", "Yunusobod", "Yakkasaroy", "Mirzo Ulug'bek", "Shayxontohur", "Olmazor", "Sergeli", "Uchtepa", "Mirobod", "Yashnobod", "Bektemir"],
  },
  {
    slug: "toshkent-viloyati",
    name: "Toshkent viloyati",
    loc: "Toshkent viloyatida",
    gen: "Toshkent viloyatining",
    districts: ["Nurafshon", "Chirchiq", "Angren", "Olmaliq", "Bekobod", "Yangiyo'l", "Parkent", "Bo'stonliq", "Qibray", "Zangiota", "Chinoz", "Oqqo'rg'on", "Piskent", "Ohangaron"],
  },
  {
    slug: "andijon",
    name: "Andijon",
    loc: "Andijonda",
    gen: "Andijonning",
    districts: ["Andijon shahri", "Asaka", "Xonobod", "Shahrixon", "Qo'rg'ontepa", "Paxtaobod", "Baliqchi", "Bo'z", "Izboskan", "Marhamat", "Oltinko'l", "Ulug'nor", "Xo'jaobod"],
  },
  {
    slug: "buxoro",
    name: "Buxoro",
    loc: "Buxoroda",
    gen: "Buxoroning",
    districts: ["Buxoro shahri", "Kogon", "G'ijduvon", "Vobkent", "Romitan", "Shofirkon", "Qorako'l", "Olot", "Peshku", "Jondor"],
  },
  {
    slug: "fargona",
    name: "Farg'ona",
    loc: "Farg'onada",
    gen: "Farg'onaning",
    districts: ["Farg'ona shahri", "Qo'qon", "Marg'ilon", "Quvasoy", "Rishton", "Beshariq", "Bog'dod", "Dang'ara", "Oltiariq", "Qo'shtepa", "Toshloq", "Uchko'prik", "Yozyovon"],
  },
  {
    slug: "jizzax",
    name: "Jizzax",
    loc: "Jizzaxda",
    gen: "Jizzaxning",
    districts: ["Jizzax shahri", "G'allaorol", "Do'stlik", "Zomin", "Zarbdor", "Zafarobod", "Paxtakor", "Forish", "Arnasoy", "Baxmal", "Yangiobod"],
  },
  {
    slug: "xorazm",
    name: "Xorazm",
    loc: "Xorazmda",
    gen: "Xorazmning",
    districts: ["Urganch", "Xiva", "Hazorasp", "Shovot", "Yangiariq", "Gurlan", "Xonqa", "Bog'ot", "Qo'shko'pir", "Tuproqqal'a"],
  },
  {
    slug: "namangan",
    name: "Namangan",
    loc: "Namanganda",
    gen: "Namanganning",
    districts: ["Namangan shahri", "Chust", "Pop", "To'raqo'rg'on", "Uychi", "Chortoq", "Kosonsoy", "Mingbuloq", "Norin", "Uchqo'rg'on", "Yangiqo'rg'on"],
  },
  {
    slug: "navoiy",
    name: "Navoiy",
    loc: "Navoiyda",
    gen: "Navoiyning",
    districts: ["Navoiy shahri", "Zarafshon", "Uchquduq", "Karmana", "Qiziltepa", "Konimex", "Nurota", "Xatirchi", "Tomdi"],
  },
  {
    slug: "qashqadaryo",
    name: "Qashqadaryo",
    loc: "Qashqadaryoda",
    gen: "Qashqadaryoning",
    districts: ["Qarshi", "Shahrisabz", "Kitob", "Koson", "Muborak", "G'uzor", "Chiroqchi", "Yakkabog'", "Dehqonobod", "Kasbi", "Nishon", "Qamashi"],
  },
  {
    slug: "qoraqalpogiston",
    name: "Qoraqalpog'iston",
    loc: "Qoraqalpog'istonda",
    gen: "Qoraqalpog'istonning",
    districts: ["Nukus", "Xo'jayli", "Chimboy", "Qo'ng'irot", "Mo'ynoq", "Beruniy", "To'rtko'l", "Taxiatosh", "Ellikqal'a", "Kegeyli", "Qonliko'l"],
  },
  {
    slug: "samarqand",
    name: "Samarqand",
    loc: "Samarqandda",
    gen: "Samarqandning",
    districts: ["Samarqand shahri", "Kattaqo'rg'on", "Urgut", "Bulung'ur", "Ishtixon", "Jomboy", "Nurobod", "Oqdaryo", "Paxtachi", "Payariq", "Pastdarg'om", "Qo'shrabot", "Tayloq"],
  },
  {
    slug: "sirdaryo",
    name: "Sirdaryo",
    loc: "Sirdaryoda",
    gen: "Sirdaryoning",
    districts: ["Guliston", "Shirin", "Yangiyer", "Sirdaryo tumani", "Baxt", "Boyovut", "Mirzaobod", "Oqoltin", "Sardoba", "Xovos", "Sayxunobod"],
  },
  {
    slug: "surxondaryo",
    name: "Surxondaryo",
    loc: "Surxondaryoda",
    gen: "Surxondaryoning",
    districts: ["Termiz", "Denov", "Boysun", "Jarqo'rg'on", "Qumqo'rg'on", "Sherobod", "Sho'rchi", "Sariosiyo", "Uzun", "Oltinsoy", "Angor", "Muzrabot", "Qiziriq"],
  },
];

export interface TopicCard {
  t: string;
  d: string;
}

export interface Topic {
  slug: string;
  /** "POS tizim" */
  name: string;
  /** App whose screen heads the page (src/data/apps) */
  app: string;
  /** Solution page to link to, if one covers this topic */
  solution?: string;
  /** One line for the region hub */
  blurb: string;
  h1: (r: Region) => string;
  title: (r: Region) => string;
  desc: (r: Region) => string;
  lead: (r: Region) => string;
  featH: string;
  feat: TopicCard[];
  faq: (r: Region) => { q: string; a: string }[];
}

export const TOPICS: Topic[] = [
  {
    slug: "pos-tizim",
    name: "POS tizim",
    app: "pos-restaurant",
    solution: "pos-system",
    blurb: "Zal rejasi, buyurtmalar, to'lovlar va fiskal chek bitta planshetda.",
    h1: (r) => `${r.loc} POS tizim va avtomatlashtirish`,
    title: (r) => `POS tizim ${r.loc} — kassa va avtomatlashtirish | Octopos`,
    desc: (r) =>
      `POS tizim ${r.loc}: vizual zal rejasi, buyurtma, naqd va karta to'lovlari, fiskal chek. O'rnatish va o'qitish joyida, 2 soat ichida.`,
    lead: (r) =>
      `Octopos POS tizimi restoran, kafe va marketni bitta planshetda boshqaradi: zal rejasi, buyurtmalar, to'lovlar va chek. ${r.name} bo'ylab jamoamiz o'zi o'rnatadi va xodimlaringizni o'qitadi.`,
    featH: "POS tizim nima beradi",
    feat: [
      { t: "Jonli zal rejasi", d: "Stollar rangi bilan ajraladi — bo'sh, bron qilingan, band. Ofitsiant buyurtmani planshetda oladi." },
      { t: "Bir ekranda to'lov", d: "Naqd, karta, Payme va Click. Hisobni bo'lish va kechiktirilgan to'lov ham bor." },
      { t: "Fiskal chek o'zi ketadi", d: "Har bir savdo soliq tizimiga avtomatik yuboriladi, kassir qo'shimcha tugma bosmaydi." },
      { t: "Internetsiz ham ishlaydi", d: "Aloqa uzilsa kassa, printer va oshxona ekrani bir-biri bilan ishlayveradi." },
    ],
    faq: (r) => [
      { q: `POS tizim ${r.loc} qancha vaqtda ishga tushadi?`, a: "Odatda 2 soat ichida: menyu va narxlarni kiritamiz, uskunalarni ulaymiz va jamoani o'qitamiz." },
      { q: `${r.loc} qanday uskunalar kerak?`, a: "Planshet yoki kompyuter, termoprinter va karta terminali. Skaner va pul qutisi ham ulanadi." },
      { q: "Internet bo'lmasa ishlaydimi?", a: "Ha. Octopos Agent kompyuterda ishlaydi, aloqa qaytganda ma'lumot o'zi sinxronlanadi." },
    ],
  },
  {
    slug: "kassa-dasturi",
    name: "Kassa dasturi",
    app: "pos-market",
    solution: "cash-register-software",
    blurb: "Savdo, chek, qaytarish va kunlik hisobot — bitta dasturda.",
    h1: (r) => `${r.loc} kassa dasturi`,
    title: (r) => `Kassa dasturi ${r.loc} — Octopos`,
    desc: (r) =>
      `Kassa dasturi ${r.loc}: savdo, fiskal chek, ombor va hisobotlar bitta tizimda. Bepul tarif bor, o'rnatish 2 soat ichida.`,
    lead: (r) =>
      `Kassa dasturi restoran, kafe va do'konda savdoni yuritadi: chek, to'lov, qaytarish va kunlik hisobot. ${r.loc} ishlaydigan jamoamiz menyu yoki mahsulotlar ro'yxatini o'zi kiritadi va uskunalarni ulaydi.`,
    featH: "Kassa dasturi nima qiladi",
    feat: [
      { t: "Savdo bir necha bosishda", d: "Mahsulot shtrix-kod yoki rasmli katalogdan tanlanadi, chek printerga chiqadi." },
      { t: "Fiskal modul bilan", d: "Har bir chek virtual kassa orqali soliq tizimiga ketadi; qaytarish ham alohida chek bilan." },
      { t: "Smena hisoboti", d: "Kun oxirida yalpi savdo, chegirmalar, qaytarishlar va naqd pul bitta sahifada ko'rinadi." },
      { t: "Oflayn rejim", d: "Internet yo'q paytda ham savdo qilinadi, aloqa qaytgach ma'lumot o'zi yuboriladi." },
    ],
    faq: (r) => [
      { q: `Kassa dasturi ${r.loc} qancha turadi?`, a: "Bepul tarif bor, to'lovli tariflar oyiga 350 000 so'mdan boshlanadi." },
      { q: "Fiskal chek chiqaradimi?", a: "Ha, virtual kassa orqali. Chekda soliq QR-kodi bo'ladi va mijoz uni soliq tizimida tekshira oladi." },
      { q: "Eski kassadan ma'lumot ko'chiriladimi?", a: "Mahsulotlar ro'yxatini Excel'dan yuklaymiz, qolganini o'zimiz kiritamiz." },
    ],
  },
  {
    slug: "restoran-avtomatlashtirish",
    name: "Restoran avtomatlashtirish",
    app: "pos-restaurant",
    solution: "restaurant-software",
    blurb: "Buyurtma, oshxona, kassa va ombor — bitta tizimda.",
    h1: (r) => `${r.loc} restoran avtomatlashtirish`,
    title: (r) => `Restoran avtomatlashtirish ${r.loc} — Octopos`,
    desc: (r) =>
      `Restoran avtomatlashtirish ${r.loc}: zal rejasi, oshxona ekrani, ofitsiant plansheti, ombor va fiskal chek. Joyida o'rnatamiz.`,
    lead: (r) =>
      `Restoranni avtomatlashtirish — buyurtma, oshxona, kassa va omborning bitta tizimda ishlashi. ${r.loc} restoranlar uchun Octopos'ni o'zimiz o'rnatamiz: zal rejasidan oshpazlar ekranigacha.`,
    featH: "Restoranda nima o'zgaradi",
    feat: [
      { t: "Ofitsiant qo'lida planshet", d: "Buyurtma stolda olinadi va darhol oshxonaga tushadi — qog'ozga qayta yozish yo'q." },
      { t: "Oshxona ekrani", d: "Tiketlar stansiyalar bo'yicha ajratiladi, taymerlar kechikishni darhol ko'rsatadi." },
      { t: "Ombor avtomatik", d: "Har bir taom texnologik karta bo'yicha ombordan chiqadi, qoldiq real vaqtda yangilanadi." },
      { t: "Egasiga hisobot", d: "Savdo, o'rtacha chek, bekor qilishlar va eng ko'p sotilgan taomlar — telefondan." },
    ],
    faq: (r) => [
      { q: `Restoranni avtomatlashtirish ${r.loc} qancha vaqt oladi?`, a: "Odatda 2 soat. Menyu va zal rejasini birga kiritamiz, uskunalarni ulaymiz." },
      { q: "Ofitsiant va oshpazlar o'rgatiladimi?", a: "Ha, joyida o'qitamiz, keyin Telegramda yordam berib turamiz." },
      { q: "Kichik restoranga ham mos keladimi?", a: "Ha. Bitta zalli restoran ham, bir necha filial ham bitta tizimda ishlaydi." },
    ],
  },
  {
    slug: "kafe-avtomatlashtirish",
    name: "Kafe avtomatlashtirish",
    app: "pos-restaurant",
    solution: "cafe-automation",
    blurb: "Tez xizmat, QR-menyu va kunlik hisobot kichik jamoa uchun.",
    h1: (r) => `${r.loc} kafe avtomatlashtirish`,
    title: (r) => `Kafe avtomatlashtirish ${r.loc} — Octopos`,
    desc: (r) =>
      `Kafe avtomatlashtirish ${r.loc}: tez buyurtma, QR-menyu, naqd va karta to'lovi, fiskal chek. O'rnatish va o'qitish joyida.`,
    lead: (r) =>
      `Kafeda asosiy narsa — tezlik. Octopos buyurtmani uch bosishda qabul qiladi, mehmon stolda QR orqali o'zi buyurtma beradi, kun oxirida esa bitta hisobot chiqadi. ${r.loc} kafeler uchun o'rnatishni o'zimiz qilamiz.`,
    featH: "Kafe uchun nima muhim",
    feat: [
      { t: "Uch bosishda buyurtma", d: "Kofe, desert va garnituralar bir ekranda; o'lcham va qo'shimchalar tugma bilan tanlanadi." },
      { t: "QR-menyu stolda", d: "Mehmon telefonidan menyuni ko'radi, buyurtma beradi va ofitsiantni chaqiradi." },
      { t: "Chegirma va aksiya", d: "Kun vaqti yoki kategoriya bo'yicha chegirma; har biri hisobotda alohida ko'rinadi." },
      { t: "Kunlik yopilish", d: "Smena oxirida savdo, to'lov turlari va qoldiq bitta sahifada." },
    ],
    faq: (r) => [
      { q: `Kichik kafe uchun ${r.loc} qanday tarif mos?`, a: "Ko'pchilik kafelar Start yoki Growth tarifidan boshlaydi; aniq narxni ish hajmiga qarab aytamiz." },
      { q: "QR-menyu alohida to'lanadimi?", a: "Yo'q, u asosiy tarifga kiradi. Har bir stol uchun QR-kodni o'zimiz chiqaramiz." },
      { q: "Bitta planshet yetadimi?", a: "Ha. Kichik kafega bitta kassa plansheti va bitta printer yetadi." },
    ],
  },
  {
    slug: "magazin-avtomatlashtirish",
    name: "Magazin avtomatlashtirish",
    app: "pos-market",
    solution: "store-pos",
    blurb: "Do'kon uchun shtrix-kod, qoldiq va fiskal chek.",
    h1: (r) => `${r.loc} magazin avtomatlashtirish`,
    title: (r) => `Magazin avtomatlashtirish ${r.loc} — Octopos`,
    desc: (r) =>
      `Magazin avtomatlashtirish ${r.loc}: shtrix-kod bilan savdo, qoldiq hisobi, markirovka va fiskal chek. O'rnatish joyida.`,
    lead: (r) =>
      `Do'kon yoki magazin uchun kassa: shtrix-kod bilan tez savdo, qoldiqning avtomatik hisobi va soliq talab qilgan fiskal chek. ${r.loc} do'konlarida mahsulotlar ro'yxatini Excel'dan yuklaymiz — qo'lda kiritish shart emas.`,
    featH: "Do'konda nima o'zgaradi",
    feat: [
      { t: "Shtrix-kod bilan savdo", d: "Skaner bilan mahsulot tanlanadi, narx va qoldiq o'zi chiqadi; chek printerga ketadi." },
      { t: "Qoldiq nazorati", d: "Kirim, chiqim va inventarizatsiya farqi hisobotda ko'rinadi; kam qolganda ogohlantirish keladi." },
      { t: "Markirovka va MXIK", d: "Markirovkalangan mahsulotning har bir dona kodi chekka tushadi." },
      { t: "Egasi uchun hisobot", d: "Kunlik savdo, eng ko'p sotilgan mahsulot va kassir bo'yicha yakun — telefondan." },
    ],
    faq: (r) => [
      { q: `Magazin uchun kassa ${r.loc} qanday o'rnatiladi?`, a: "Planshet yoki kompyuterga dasturni o'rnatamiz, skaner va printerni ulaymiz, mahsulotlar ro'yxatini yuklaymiz." },
      { q: "Bir nechta do'kon bo'lsa?", a: "Har bir do'kon alohida kassa, ombor esa umumiy yoki alohida bo'lishi mumkin." },
      { q: "Qaytarish qanday rasmiylashtiriladi?", a: "Qaytarish alohida fiskal chek bilan yopiladi, sabab hisobotda saqlanadi." },
    ],
  },
  {
    slug: "market-avtomatlashtirish",
    name: "Market avtomatlashtirish",
    app: "pos-market",
    solution: "store-pos",
    blurb: "Ko'p mahsulot, tez kassa va qoldiqning aniq hisobi.",
    h1: (r) => `${r.loc} market avtomatlashtirish`,
    title: (r) => `Market avtomatlashtirish ${r.loc} — Octopos`,
    desc: (r) =>
      `Market avtomatlashtirish ${r.loc}: minglab mahsulot, tez kassa, qoldiq hisobi va fiskal chek. O'rnatish va o'qitish joyida.`,
    lead: (r) =>
      `Oziq-ovqat marketida navbat ham, qoldiq ham nazorat talab qiladi. Octopos minglab mahsulot bilan ishlaydi: shtrix-kod bilan tez savdo, avtomatik qoldiq va har savdoga fiskal chek. ${r.loc} marketlar uchun kassani o'zimiz sozlaymiz.`,
    featH: "Market uchun nima kerak",
    feat: [
      { t: "Minglab mahsulot", d: "Excel'dan yuklash, kategoriya va o'lchov birliklari; qidiruv shtrix-kod bo'yicha ham ishlaydi." },
      { t: "Tez kassa", d: "Kassir eng ko'p sotiladigan mahsulotlarni tez tugmalarga chiqaradi — navbat qisqaradi." },
      { t: "Qoldiq va kirim", d: "Har savdo qoldiqdan ayiriladi; kam qolgan mahsulot ro'yxati avtomatik tuziladi." },
      { t: "Smena va naqd pul", d: "Kassaga kiritilgan va olingan naqd pul, karta bo'yicha yakun bitta hisobotda." },
    ],
    faq: (r) => [
      { q: `Marketni avtomatlashtirish ${r.loc} qanchaga tushadi?`, a: "To'lovli tariflar oyiga 350 000 so'mdan boshlanadi. Kassalar soni narxga ta'sir qilmaydi: tarif filiallar soni va kerakli imkoniyatlarga qarab tanlanadi." },
      { q: "Tarozidagi mahsulotlar qanday kiritiladi?", a: "O'lchov birligi bilan mahsulot yaratiladi, kassir vazn yoki summani kiritadi." },
      { q: "Bir nechta kassa birga ishlaydimi?", a: "Ha, bir nechta kassa bitta ombor va bitta hisobotda ishlaydi." },
    ],
  },
  {
    slug: "qr-menyu",
    name: "QR menyu",
    app: "guest",
    solution: "qr-menu",
    blurb: "Mehmon stoldan menyuni ko'radi va o'zi buyurtma beradi.",
    h1: (r) => `${r.loc} QR menyu`,
    title: (r) => `QR menyu ${r.loc} — Octopos`,
    desc: (r) =>
      `QR menyu ${r.loc}: mehmon stoldagi kodni skanerlab menyuni ko'radi, buyurtma beradi va ofitsiantni chaqiradi. Ilova kerak emas.`,
    lead: (r) =>
      `Stoldagi QR-kod orqali mehmon jonli menyuni ochadi, o'zi buyurtma beradi va hisobni so'raydi — ilova o'rnatmasdan, telefon brauzerida. ${r.loc} restoran va kafelar uchun QR-kodlarni o'zimiz chop etib beramiz.`,
    featH: "QR menyu nima qiladi",
    feat: [
      { t: "Ilovasiz ishlaydi", d: "iOS yoki Android — farqi yo'q, hamma narsa brauzerda ochiladi." },
      { t: "Jonli menyu", d: "Narx va mavjudlik real vaqtda yangilanadi; tugagan taomni yashirish mumkin." },
      { t: "Ofitsiantni chaqirish", d: "Mehmon tugma bosadi, kassadagi zal rejasida o'sha stol belgilanadi." },
      { t: "To'g'ridan oshxonaga", d: "Buyurtma oshxona ekraniga tushadi, ofitsiant qayta yozmaydi." },
    ],
    faq: (r) => [
      { q: `QR menyu ${r.loc} qanday ishga tushadi?`, a: "Menyuni kiritamiz, har bir stol uchun QR-kod chiqaramiz va stolga qo'yamiz — bir kunda tayyor." },
      { q: "Menyuni o'zim o'zgartira olamanmi?", a: "Ha, narx va taomlarni istalgan vaqtda o'zgartirasiz, QR-kod o'zgarmaydi." },
      { q: "Internet kerakmi?", a: "Mehmonning telefonida internet bo'lishi kerak. Wi-Fi parolini stolga qo'yish mumkin." },
    ],
  },
  {
    slug: "ombor-hisobi",
    name: "Ombor hisobi",
    app: "dash",
    solution: "inventory-tracking",
    blurb: "Kirim, chiqim va qoldiq — har savdodan keyin o'zi yangilanadi.",
    h1: (r) => `${r.loc} ombor hisobi dasturi`,
    title: (r) => `Ombor hisobi dasturi ${r.loc} — Octopos`,
    desc: (r) =>
      `Ombor hisobi ${r.loc}: kirim, chiqim, qoldiq va inventarizatsiya bitta dasturda. Restoranda texnologik karta bo'yicha, do'konda shtrix-kod bo'yicha.`,
    lead: (r) =>
      `Ombor hisobini yuritish daftarda emas, kassa bilan bitta tizimda bo'lishi kerak: har savdo qoldiqdan o'zi ayiriladi, kirim nakladnoyi bilan kiritiladi, kamomad hisobotda ko'rinadi. ${r.loc} restoran va do'konlar uchun omborni o'zimiz sozlaymiz.`,
    featH: "Ombor hisobi nima beradi",
    feat: [
      { t: "Qoldiq real vaqtda", d: "Har savdo omborni o'zi kamaytiradi; restoranda taom texnologik karta bo'yicha chiqadi." },
      { t: "Kirim va chiqim", d: "Yetkazib beruvchidan kelgan tovar kiritiladi; nakladnoyni rasmga olib AI bilan yuklash mumkin." },
      { t: "Inventarizatsiya", d: "Sanalgan va hisobdagi qoldiq farqi hisobotda ko'rinadi — kamomad qayerdaligi aniq." },
      { t: "Ombor qiymati", d: "Ombordagi tovarlarning umumiy qiymati va harakat tarixi Dash'da." },
    ],
    faq: (r) => [
      { q: `Ombor hisobini ${r.loc} qancha vaqtda sozlaysiz?`, a: "Odatda 1–3 kun: mahsulotlar va texnologik kartalarni kiritamiz, qoldiqni birinchi inventarizatsiya bilan boshlaymiz." },
      { q: "Ombor hisobi kassa bilan bog'langanmi?", a: "Ha, bitta tizim: kassada sotilgan har bir taom yoki tovar ombordan o'zi chiqadi." },
      { q: "Bir nechta ombor yoki filial bo'lsa-chi?", a: "Har filialning qoldig'i alohida ko'rinadi, hammasi bitta Dash'da." },
    ],
  },
  {
    slug: "fiskal-chek",
    name: "Fiskal chek",
    app: "pos-market",
    solution: "cash-register-software",
    blurb: "Har savdoga soliq cheki, qaytarish ham chek bilan.",
    h1: (r) => `${r.loc} fiskal chek`,
    title: (r) => `Fiskal chek ${r.loc} — Octopos`,
    desc: (r) =>
      `Fiskal chek ${r.loc}: virtual kassa orqali har savdo soliq tizimiga avtomatik ketadi. QR-kod, qaytarish cheki, oflayn navbat.`,
    lead: (r) =>
      `Soliq tekshiruvi paytida chek yo'qligi eng katta muammo. Octopos har bir savdoga fiskal chek chiqaradi va uni virtual kassa orqali soliq tizimiga yuboradi. ${r.loc} do'kon va restoranlar uchun kassani talabga moslab sozlaymiz.`,
    featH: "Fiskal chek qanday ishlaydi",
    feat: [
      { t: "Avtomatik yuborish", d: "Kassir alohida amal qilmaydi: chek savdo bilan birga soliq tizimiga ketadi." },
      { t: "Chekda soliq QR-kodi", d: "Mijoz QR orqali chekni soliq tizimida tekshira oladi." },
      { t: "Qaytarish ham chek bilan", d: "Har qaytarish alohida fiskal chek bilan rasmiylashtiriladi." },
      { t: "Aloqa uzilsa navbat", d: "Modul javob bermasa chek navbatga tushadi va aloqa qaytgach o'zi yuboriladi." },
    ],
    faq: (r) => [
      { q: `Fiskal chek ${r.loc} qanday ulanadi?`, a: "Virtual kassa shartnomasini ochishga yordam beramiz va kassani soliq tizimiga ulaymiz." },
      { q: "2026-yil talablari bajariladimi?", a: "Ha: naqdsiz tovarlar, yagona QR-kod va markirovka kodlari chekda ko'rsatiladi." },
      { q: "Chek chiqmasa nima bo'ladi?", a: "Chek navbatga saqlanadi va aloqa tiklanishi bilan yuboriladi — yo'qolmaydi." },
    ],
  },
];

/* Shared copy across local pages. */
export const STEPS: { t: string; d: string }[] = [
  { t: "Yozing yoki qo'ng'iroq qiling", d: "Telegramga yozing yoki raqam qoldiring — ish vaqtida bog'lanamiz." },
  { t: "Biz sozlaymiz", d: "Menyu yoki mahsulotlar ro'yxatini kiritamiz (Excel'dan ham), uskunalarni ulaymiz." },
  { t: "Jamoangizni o'rgatamiz", d: "Kassir, ofitsiant va oshpazlarga ko'rsatamiz; odatda 2 soat ichida ishlay boshlaysiz." },
];

export const WHY: { t: string; d: string }[] = [
  { t: "Joyida o'rnatish", d: "Kassa, printer va oshxona ekranini o'zimiz ulaymiz, jamoaga o'zbek tilida ko'rsatamiz." },
  { t: "Telegramda yordam", d: "Savol bo'lsa yozasiz — ish vaqtida tez javob beramiz, masofadan ham ulana olamiz." },
  { t: "Internetsiz ishlaydi", d: "Aloqa uzilsa savdo to'xtamaydi, qaytgach hamma ma'lumot o'zi sinxronlanadi." },
];

export const REGION_HUB = "/hududlar/";
export const regionPath = (r: Region): string => `/${r.slug}/`;
export const topicPath = (r: Region, t: Topic): string => `/${r.slug}/${t.slug}/`;
export const topicBySlug = (slug: string): Topic | undefined => TOPICS.find((t) => t.slug === slug);
export const solutionPath = (key: string): string => `/yechimlar/${SOLUTIONS.find((s) => s.key === key)!.slugs.uz}/`;
