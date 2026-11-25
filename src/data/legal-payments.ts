/**
 * Public offer (/oferta) and payment & refund rules (/tolov-va-qaytarish), asked
 * for by Uzum Bank for internet acquiring (Uzum Pay): 1) a public offer,
 * 2) how fraud risk is limited with the bank's tools, 3) payment and refund
 * methods in detail. Same shape as legal.ts: Uzbek renders, the build writes
 * ru/en (ko/tr show English).
 *
 * COMPANY: the seller's details as on its bank account; the build warns if one is emptied.
 */
import { uzType } from "./uz-type";

export const COMPANY = {
  // The bank account (and the acquiring contract) is in the name of this individual entrepreneur.
  name: {
    uz: "YaTT Jorayev Avazbek Davron o'g'li",
    ru: "ИП JORAYEV AVAZBEK DAVRON OG'LI",
    en: "Individual entrepreneur Jorayev Avazbek Davron o'g'li",
  },
  address: {
    uz: "160100, O'zbekiston Respublikasi, Namangan sh., Islomobod ko'chasi, 80-uy",
    ru: "160100, Республика Узбекистан, г. Наманган, ул. Исломобод, 80",
    en: "80 Islomobod Street, Namangan 160100, Republic of Uzbekistan",
  },
  inn: "52808005960061",
  account: "20218000407492352001",
  currency: "UZS",
  bank: {
    uz: "«KAPITALBANK» ATB bosh ofisi, Toshkent sh.",
    ru: "ГОЛОВНОЙ ОФИС АКБ «КАПИТАЛБАНК», г. Ташкент",
    en: "Kapitalbank JSCB head office, Tashkent",
  },
  mfo: "01158",
  director: "Avazbek Jorayev Davron o'g'li",
  phone: "+998 94 150 03 30, +998 50 188 66 69",
  email: "support@octopos.uz",
};

export const MISSING_COMPANY = (["inn", "account", "mfo", "director"] as const).filter((k) => !COMPANY[k]);
const v = (s: string) => s || "________";

const REQ = {
  uz: [
    COMPANY.name.uz,
    `Yuridik manzil: ${COMPANY.address.uz}`,
    `STIR/JShShIR: ${v(COMPANY.inn)}`,
    `Hisob raqami: ${v(COMPANY.account)} (${COMPANY.currency})`,
    `Bank: ${COMPANY.bank.uz}`,
    `Bank kodi (MFO): ${v(COMPANY.mfo)}`,
    `Direktor: ${v(COMPANY.director)}`,
    `Telefon: ${COMPANY.phone}`,
    `Email: ${COMPANY.email}`,
  ].join("\n"),
  ru: [
    COMPANY.name.ru,
    `Юридический адрес: ${COMPANY.address.ru}`,
    `ИНН/ПИНФЛ: ${v(COMPANY.inn)}`,
    `Расчётный счёт: ${v(COMPANY.account)} (${COMPANY.currency})`,
    `Банк: ${COMPANY.bank.ru}`,
    `МФО: ${v(COMPANY.mfo)}`,
    `Директор: ${v(COMPANY.director)}`,
    `Телефон: ${COMPANY.phone}`,
    `Email: ${COMPANY.email}`,
  ].join("\n"),
  en: [
    COMPANY.name.en,
    `Registered address: ${COMPANY.address.en}`,
    `Tax ID / PINFL: ${v(COMPANY.inn)}`,
    `Bank account: ${v(COMPANY.account)} (${COMPANY.currency})`,
    `Bank: ${COMPANY.bank.en}`,
    `Bank code (MFO): ${v(COMPANY.mfo)}`,
    `Director: ${v(COMPANY.director)}`,
    `Phone: ${COMPANY.phone}`,
    `Email: ${COMPANY.email}`,
  ].join("\n"),
};

type T = { uz: string; ru: string; en: string };

/** Refund window and timings, used in both pages. */
const REFUND_DAYS = 14;
const OUR_DAYS = 3;
const BANK_DAYS = "3–10";

const SECURITY: { t: T; b: T } = {
  t: {
    uz: "To'lov xavfsizligi va firibgarlikka qarshi choralar",
    ru: "Безопасность платежей и защита от мошенничества",
    en: "Payment security and fraud prevention",
  },
  b: {
    uz: [
      "• Karta ma'lumotlari faqat bank yoki to'lov tizimining himoyalangan to'lov sahifasida kiritiladi. Octopos karta raqami, amal qilish muddati va SMS-kodlarni ko'rmaydi va saqlamaydi.",
      "• Har bir to'lov karta egasi tomonidan karta emitenti yuborgan bir martalik SMS-kod (yoki 3-D Secure) bilan tasdiqlanadi.",
      "• To'lovlar Uzum Bank, Payme va Click'ning firibgarlikka qarshi monitoring tizimlari orqali tekshiriladi; internet-ekvayring va to'lov xizmatlari shartnomalarida belgilangan limit va cheklovlar (bitta to'lov summasi, to'lovlar soni va boshqalar) qo'llaniladi. Shubhali to'lovni bank rad etishi yoki to'xtatib turishi mumkin.",
      "• Octopos shubhali to'lovni (masalan, bir xil kartadan qisqa vaqtda ko'p urinish, hisob egasiga tegishli bo'lmagan karta) bajarmaslik, xizmatni vaqtincha to'xtatish va to'lovchidan shaxsini tasdiqlashni so'rash huquqiga ega.",
      "• Pul faqat to'lov qilingan kartaga qaytariladi — boshqa karta, naqd pul yoki uchinchi shaxs hisobiga qaytarilmaydi.",
      "• Octopos xodimlari hech qachon telefon, Telegram yoki email orqali karta raqami, CVV yoki SMS-kodni so'ramaydi. Bunday so'rov kelsa, javob bermang va bizga xabar bering.",
      `• Kartangizdan siz qilmagan to'lov yechilgan bo'lsa, darhol kartangizni bloklash uchun bankingizga va ${COMPANY.email} manziliga yoki ${COMPANY.phone} raqamiga murojaat qiling.`,
    ].join("\n"),
    ru: [
      "• Данные карты вводятся только на защищённой платёжной странице банка или платёжной системы. Octopos не видит и не хранит номер карты, срок действия и SMS-коды.",
      "• Каждый платёж подтверждается держателем карты одноразовым SMS-кодом от банка-эмитента (или 3-D Secure).",
      "• Платежи проверяются системами антифрод-мониторинга Uzum Bank, Payme и Click; действуют лимиты и ограничения, установленные договорами интернет-эквайринга и платёжных услуг (сумма одного платежа, количество платежей и др.). Подозрительный платёж банк может отклонить или приостановить.",
      "• Octopos вправе не проводить подозрительный платёж (например, много попыток с одной карты за короткое время, карта, не принадлежащая владельцу аккаунта), временно приостановить услугу и попросить плательщика подтвердить личность.",
      "• Деньги возвращаются только на карту, с которой была оплата, — не на другую карту, не наличными и не на счёт третьего лица.",
      "• Сотрудники Octopos никогда не спрашивают номер карты, CVV или SMS-код по телефону, в Telegram или по email. Если вас об этом просят — не отвечайте и сообщите нам.",
      `• Если с вашей карты списан платёж, который вы не совершали, сразу обратитесь в свой банк для блокировки карты и к нам: ${COMPANY.email}, ${COMPANY.phone}.`,
    ].join("\n"),
    en: [
      "• Card details are entered only on the secure payment page of the bank or payment system. Octopos never sees or stores the card number, expiry date or SMS codes.",
      "• Every payment is confirmed by the cardholder with a one-time SMS code from the card issuer (or 3-D Secure).",
      "• Payments are checked by the anti-fraud monitoring of Uzum Bank, Payme and Click, and the limits and restrictions set by the internet acquiring and payment service agreements apply (amount per payment, number of payments and others). The bank may decline or hold a suspicious payment.",
      "• Octopos may refuse a suspicious payment (for example, many attempts from one card in a short time, or a card that does not belong to the account holder), suspend the service temporarily, and ask the payer to confirm their identity.",
      "• Money is refunded only to the card that paid — never to another card, in cash or to a third party's account.",
      "• Octopos staff never ask for a card number, CVV or SMS code by phone, Telegram or email. If anyone asks, don't answer and tell us.",
      `• If a payment you didn't make was taken from your card, contact your bank at once to block the card, and contact us: ${COMPANY.email}, ${COMPANY.phone}.`,
    ].join("\n"),
  },
};

const REFUND_RULES: T = {
  uz: [
    `• Birinchi to'lovdan keyin ${REFUND_DAYS} kalendar kun ichida so'ralsa — to'lov to'liq qaytariladi.`,
    `• ${REFUND_DAYS} kundan keyin joriy to'langan davr uchun pul qaytarilmaydi; obunani bekor qilsangiz, keyingi davr uchun pul yechilmaydi va xizmat to'langan davr oxirigacha ishlaydi.`,
    "• Ikki marta yechilgan, xato summada yechilgan yoki Octopos aybi bilan xizmat ko'rsatilmagan to'lov muddatidan qat'i nazar to'liq qaytariladi.",
    "• Bepul tarif uchun to'lov olinmaydi, shuning uchun qaytarish ham bo'lmaydi.",
  ].join("\n"),
  ru: [
    `• Если запросить возврат в течение ${REFUND_DAYS} календарных дней после первого платежа — платёж возвращается полностью.`,
    `• После ${REFUND_DAYS} дней деньги за текущий оплаченный период не возвращаются; если вы отмените подписку, за следующий период деньги не списываются, а услуга работает до конца оплаченного периода.`,
    "• Двойное списание, списание неверной суммы или платёж за услугу, не оказанную по вине Octopos, возвращаются полностью независимо от срока.",
    "• За бесплатный тариф деньги не взимаются, поэтому и возврата по нему нет.",
  ].join("\n"),
  en: [
    `• If you ask within ${REFUND_DAYS} calendar days of your first payment, it is refunded in full.`,
    `• After ${REFUND_DAYS} days, the current paid period is not refunded; if you cancel, nothing is charged for the next period and the service keeps working until the paid period ends.`,
    "• A double charge, a wrong amount, or a payment for a service not provided through Octopos's fault is refunded in full, whenever you ask.",
    "• The free plan is never charged, so there is nothing to refund.",
  ].join("\n"),
};

const REFUND_HOW: T = {
  uz: `Qaytarish uchun ${COMPANY.email} manziliga yozing yoki ${COMPANY.phone} raqamiga qo'ng'iroq qiling: hisob (muassasa) nomi, to'lov sanasi va summasi hamda kartaning oxirgi 4 raqamini ko'rsating. So'rovni ${OUR_DAYS} ish kuni ichida ko'rib chiqamiz va javob beramiz. Tasdiqlangan qaytarish to'lov qilingan kartaga o'tkaziladi; pul kartaga bankingizga qarab odatda ${BANK_DAYS} ish kuni ichida tushadi. Har bir qaytarish uchun qaytarish fiskal cheki beriladi.`,
  ru: `Чтобы вернуть деньги, напишите на ${COMPANY.email} или позвоните по ${COMPANY.phone}: укажите название аккаунта (заведения), дату и сумму платежа и последние 4 цифры карты. Мы рассмотрим запрос и ответим в течение ${OUR_DAYS} рабочих дней. Одобренный возврат отправляется на карту, с которой была оплата; деньги поступают на карту обычно за ${BANK_DAYS} рабочих дней в зависимости от вашего банка. На каждый возврат выдаётся фискальный чек возврата.`,
  en: `To ask for a refund, email ${COMPANY.email} or call ${COMPANY.phone} with your account (venue) name, the payment date and amount, and the last 4 digits of the card. We review the request and reply within ${OUR_DAYS} working days. An approved refund is sent to the card that paid; it usually reaches the card within ${BANK_DAYS} working days, depending on your bank. Every refund gets a fiscal refund receipt.`,
};

const METHODS: T = {
  uz: [
    "• Uzum Bank (Uzum Pay), Payme va Click orqali — Uzcard va Humo kartalari;",
    "• Dodo Payments orqali — xalqaro Visa va Mastercard kartalari.",
    "To'lov Dash'dagi «Tarif» bo'limidan amalga oshiriladi: tarif va davrni (oylik yoki yillik) tanlaysiz, to'lov usulini (Uzum, Payme, Click yoki xalqaro karta) tanlab, uning to'lov sahifasiga o'tasiz, karta ma'lumotlarini kiritib, SMS-kod bilan tasdiqlaysiz. To'lovdan keyin elektron chek beriladi.",
  ].join("\n"),
  ru: [
    "• через Uzum Bank (Uzum Pay), Payme и Click — карты Uzcard и Humo;",
    "• через Dodo Payments — международные карты Visa и Mastercard.",
    "Оплата проводится в разделе «Тариф» в Dash: выбираете тариф и период (месяц или год), способ оплаты (Uzum, Payme, Click или международная карта) и переходите на его платёжную страницу, вводите данные карты и подтверждаете SMS-кодом. После оплаты выдаётся электронный чек.",
  ].join("\n"),
  en: [
    "• through Uzum Bank (Uzum Pay), Payme and Click — Uzcard and Humo cards;",
    "• through Dodo Payments — international Visa and Mastercard cards.",
    "You pay in the «Plan» section of Dash: choose the plan and period (monthly or yearly) and the way to pay (Uzum, Payme, Click or an international card), go to its payment page, enter your card details and confirm with an SMS code. You get an electronic receipt after paying.",
  ].join("\n"),
};

const PRICE: T = {
  uz: "Tariflar narxi octopos.uz/pricing sahifasida AQSh dollarida ko'rsatiladi. O'zbekiston kartalari bilan to'lov so'mda, to'lov kunidagi O'zbekiston Respublikasi Markaziy banki kursi bo'yicha amalga oshiriladi; aniq summa to'lov sahifasida to'lovdan oldin ko'rsatiladi. Yillik to'lovda 10% chegirma beriladi. Bepul tarif uchun to'lov olinmaydi.",
  ru: "Цены тарифов указаны в долларах США на странице octopos.uz/pricing. Оплата картами Узбекистана проводится в сумах по курсу Центрального банка Республики Узбекистан на день платежа; точная сумма показывается на платёжной странице до оплаты. При оплате за год — скидка 10%. Бесплатный тариф не оплачивается.",
  en: "Plan prices are shown in US dollars at octopos.uz/pricing. Payments with Uzbek cards are made in so'm at the Central Bank of Uzbekistan rate on the day of payment; the exact amount is shown on the payment page before you pay. Paying yearly gives a 10% discount. The free plan is not charged.",
};

const ACCESS: T = {
  uz: "Xizmat to'lov bank yoki to'lov tizimi tomonidan tasdiqlangan zahoti ochiladi — odatda bir necha soniyada. Obuna har oy yoki har yil avtomatik yangilanadi. Obunani Dash'da istalgan vaqtda bekor qilishingiz mumkin: keyingi davr uchun pul yechilmaydi, xizmat to'langan davr oxirigacha ishlaydi.",
  ru: "Услуга открывается сразу после подтверждения платежа банком или платёжной системой — обычно за несколько секунд. Подписка продлевается автоматически каждый месяц или год. Отменить её можно в Dash в любой момент: за следующий период деньги не списываются, услуга работает до конца оплаченного периода.",
  en: "The service opens as soon as the bank or payment system confirms the payment — usually within seconds. The subscription renews automatically every month or year. You can cancel any time in Dash: nothing is charged for the next period and the service works until the paid period ends.",
};

type Entry = Partial<Record<"uz" | "ru" | "en" | "ko" | "tr", string>>;
const entry = (t: T): Entry => ({ uz: uzType(t.uz), ru: t.ru, en: t.en, ko: t.en, tr: t.en });

const sections = (page: string, list: { t: T; b: T }[]): Record<string, Entry> =>
  Object.fromEntries(list.flatMap((s, i) => [[`legal.${page}.s${i + 1}t`, entry(s.t)], [`legal.${page}.s${i + 1}b`, entry(s.b)]]));

const n = (i: number, t: T): T => ({ uz: `${i}. ${t.uz}`, ru: `${i}. ${t.ru}`, en: `${i}. ${t.en}` });

const OFERTA: { t: T; b: T }[] = [
  {
    t: { uz: "Umumiy qoidalar", ru: "Общие положения", en: "General provisions" },
    b: {
      uz: `Ushbu hujjat ${COMPANY.name.uz} (keyingi o'rinlarda — «Ijrochi») tomonidan Octopos dasturiy ta'minotidan foydalanish huquqini berish bo'yicha ommaviy ofertadir (O'zbekiston Respublikasi Fuqarolik kodeksining 367- va 369-moddalari). Ofertani qabul qilgan har qanday yuridik shaxs yoki yakka tartibdagi tadbirkor (keyingi o'rinlarda — «Mijoz») Ijrochi bilan shartnoma tuzgan hisoblanadi.\nMijoz octopos.uz yoki Octopos ilovalarida hisob ochganda yoki birinchi to'lovni amalga oshirganda oferta qabul qilingan (aksept) hisoblanadi (Fuqarolik kodeksining 370-moddasi). Aksept ushbu ofertaning barcha shartlariga to'liq va so'zsiz rozilikni bildiradi.`,
      ru: `Настоящий документ — публичная оферта ${COMPANY.name.ru} (далее — «Исполнитель») о предоставлении права использования программного обеспечения Octopos (статьи 367 и 369 Гражданского кодекса Республики Узбекистан). Любое юридическое лицо или индивидуальный предприниматель, принявший оферту (далее — «Клиент»), считается заключившим договор с Исполнителем.\nОферта считается принятой (акцепт), когда Клиент создаёт аккаунт на octopos.uz или в приложениях Octopos либо совершает первый платёж (статья 370 Гражданского кодекса). Акцепт означает полное и безоговорочное согласие со всеми условиями оферты.`,
      en: `This document is a public offer by ${COMPANY.name.en} (the “Provider”) to grant the right to use the Octopos software (Articles 367 and 369 of the Civil Code of the Republic of Uzbekistan). Any legal entity or individual entrepreneur who accepts it (the “Client”) is deemed to have entered into an agreement with the Provider.\nThe offer is accepted when the Client creates an account on octopos.uz or in the Octopos apps, or makes a first payment (Article 370 of the Civil Code). Acceptance means full and unconditional agreement with all terms of this offer.`,
    },
  },
  {
    t: { uz: "Shartnoma predmeti", ru: "Предмет договора", en: "Subject of the agreement" },
    b: {
      uz: "Ijrochi Mijozga tanlangan tarif doirasida Octopos dasturlari — RestaurantPOS, MarketPOS, Kitchen, Display, Order, Store, Dispatch va Dash — dan internet orqali foydalanish huquqini beradi, Mijoz esa tarifni o'z vaqtida to'laydi. Har bir tarifga kiradigan imkoniyatlar octopos.uz/pricing sahifasida ko'rsatilgan.",
      ru: "Исполнитель предоставляет Клиенту право использовать через интернет программы Octopos — RestaurantPOS, MarketPOS, Kitchen, Display, Order, Store, Dispatch и Dash — в рамках выбранного тарифа, а Клиент своевременно оплачивает тариф. Возможности каждого тарифа указаны на странице octopos.uz/pricing.",
      en: "The Provider grants the Client the right to use the Octopos programs — RestaurantPOS, MarketPOS, Kitchen, Display, Order, Store, Dispatch and Dash — over the internet within the chosen plan, and the Client pays for the plan on time. What each plan includes is listed at octopos.uz/pricing.",
    },
  },
  { t: { uz: "Narxlar", ru: "Цены", en: "Prices" }, b: PRICE },
  {
    t: { uz: "To'lov tartibi", ru: "Порядок оплаты", en: "How payment works" },
    b: {
      uz: `To'lov tanlangan davr (oy yoki yil) uchun oldindan amalga oshiriladi.\n${METHODS.uz}\nTo'lov usullari va qaytarish tartibi «To'lov va qaytarish» sahifasida batafsil yozilgan.`,
      ru: `Оплата вносится заранее за выбранный период (месяц или год).\n${METHODS.ru}\nСпособы оплаты и порядок возврата подробно описаны на странице «Оплата и возврат».`,
      en: `Payment is made in advance for the chosen period (month or year).\n${METHODS.en}\nPayment methods and refunds are described in detail on the «Payment and refunds» page.`,
    },
  },
  { t: { uz: "Xizmatni taqdim etish va obuna", ru: "Предоставление услуги и подписка", en: "Service and subscription" }, b: ACCESS },
  {
    t: { uz: "Pulni qaytarish", ru: "Возврат денег", en: "Refunds" },
    b: { uz: `${REFUND_RULES.uz}\n${REFUND_HOW.uz}`, ru: `${REFUND_RULES.ru}\n${REFUND_HOW.ru}`, en: `${REFUND_RULES.en}\n${REFUND_HOW.en}` },
  },
  SECURITY,
  {
    t: { uz: "Tomonlarning majburiyatlari", ru: "Обязанности сторон", en: "Obligations of the parties" },
    b: {
      uz: "Ijrochi: xizmatni tanlangan tarif bo'yicha taqdim etadi; Mijoz ma'lumotlarini Maxfiylik siyosatiga muvofiq himoya qiladi; 24/7 qo'ng'iroq markazi va Telegram orqali yordam ko'rsatadi; tariflar o'zgarishi haqida kamida 14 kun oldin xabar beradi.\nMijoz: ro'yxatdan o'tishda to'g'ri ma'lumot beradi; xizmatdan qonunga muvofiq foydalanadi; login va parollarni sir saqlaydi; xizmat uchun o'z vaqtida to'laydi.",
      ru: "Исполнитель: предоставляет услугу по выбранному тарифу; защищает данные Клиента согласно Политике конфиденциальности; оказывает поддержку через колл-центр 24/7 и Telegram; сообщает об изменении тарифов не менее чем за 14 дней.\nКлиент: указывает достоверные данные при регистрации; использует услугу в соответствии с законом; хранит логины и пароли в тайне; своевременно оплачивает услугу.",
      en: "The Provider: provides the service under the chosen plan; protects the Client's data under the Privacy Policy; gives support through the 24/7 call centre and Telegram; announces plan price changes at least 14 days in advance.\nThe Client: gives accurate details when registering; uses the service lawfully; keeps logins and passwords secret; pays for the service on time.",
    },
  },
  {
    t: { uz: "Javobgarlik va nizolar", ru: "Ответственность и споры", en: "Liability and disputes" },
    b: {
      uz: "Tomonlarning javobgarligi Foydalanish shartlari va O'zbekiston Respublikasi qonunchiligi bilan belgilanadi. Nizolar avvalo muzokaralar yo'li bilan hal qilinadi; Mijoz da'vosiga 10 ish kuni ichida javob beriladi. Kelishuvga erishilmasa, nizo O'zbekiston Respublikasi qonunchiligiga muvofiq sudda ko'rib chiqiladi.",
      ru: "Ответственность сторон определяется Условиями использования и законодательством Республики Узбекистан. Споры сначала решаются переговорами; на претензию Клиента даётся ответ в течение 10 рабочих дней. Если согласие не достигнуто, спор рассматривается в суде в соответствии с законодательством Республики Узбекистан.",
      en: "The parties' liability is set by the Terms of Service and the law of the Republic of Uzbekistan. Disputes are first settled by negotiation; a Client's claim is answered within 10 working days. If no agreement is reached, the dispute goes to court under the law of the Republic of Uzbekistan.",
    },
  },
  {
    t: { uz: "Amal qilish muddati va o'zgartirish", ru: "Срок действия и изменения", en: "Term and changes" },
    b: {
      uz: "Shartnoma aksept qilingan kundan boshlab Mijoz hisobini yopguncha amal qiladi. Ijrochi ofertani o'zgartirishi mumkin; yangi tahrir octopos.uz/oferta sahifasida e'lon qilingan kundan kuchga kiradi, to'langan davr shartlari esa uning oxirigacha o'zgarmaydi.",
      ru: "Договор действует со дня акцепта до закрытия аккаунта Клиента. Исполнитель может изменить оферту; новая редакция вступает в силу со дня публикации на странице octopos.uz/ru/oferta, а условия оплаченного периода не меняются до его окончания.",
      en: "The agreement runs from acceptance until the Client closes the account. The Provider may change this offer; a new version takes effect when published at octopos.uz/en/oferta, and the terms of a paid period don't change until it ends.",
    },
  },
  { t: { uz: "Ijrochi rekvizitlari", ru: "Реквизиты Исполнителя", en: "Provider details" }, b: REQ },
].map((s, i) => ({ t: n(i + 1, s.t), b: s.b }));

const PAYMENTS: { t: T; b: T }[] = [
  { t: { uz: "To'lov usullari", ru: "Способы оплаты", en: "Payment methods" }, b: METHODS },
  { t: { uz: "Narx va valyuta", ru: "Цена и валюта", en: "Price and currency" }, b: PRICE },
  { t: { uz: "Xizmatni olish va obuna", ru: "Получение услуги и подписка", en: "Getting the service and subscription" }, b: ACCESS },
  { t: { uz: "Pulni qaytarish shartlari", ru: "Условия возврата", en: "When you get a refund" }, b: REFUND_RULES },
  { t: { uz: "Qaytarish qanday amalga oshiriladi", ru: "Как оформить возврат", en: "How to get a refund" }, b: REFUND_HOW },
  SECURITY,
  { t: { uz: "Sotuvchi", ru: "Продавец", en: "Seller" }, b: REQ },
].map((s, i) => ({ t: n(i + 1, s.t), b: s.b }));

export const PAYMENT_LEGAL: Record<string, Entry> = {
  "legal.oferta.title": entry({ uz: "Ommaviy oferta", ru: "Публичная оферта", en: "Public offer" }),
  "legal.oferta.heading": entry({ uz: "Ommaviy oferta", ru: "Публичная оферта", en: "Public offer" }),
  "legal.oferta.effective": entry({ uz: "Oxirgi yangilanish: 2026-yil 25-noyabr", ru: "Последнее обновление: 25 ноября 2026 г.", en: "Last updated: 25 November 2026" }),
  "legal.oferta.intro": entry({
    uz: "Octopos dasturiy ta'minotidan foydalanish huquqini berish shartnomasi: narxlar, to'lov, qaytarish, to'lov xavfsizligi va Ijrochi rekvizitlari.",
    ru: "Договор о предоставлении права использования программного обеспечения Octopos: цены, оплата, возврат, безопасность платежей и реквизиты Исполнителя.",
    en: "The agreement granting the right to use the Octopos software: prices, payment, refunds, payment security and the Provider's details.",
  }),
  ...sections("oferta", OFERTA),
  "legal.payments.title": entry({ uz: "To'lov va qaytarish", ru: "Оплата и возврат", en: "Payment and refunds" }),
  "legal.payments.heading": entry({ uz: "To'lov va qaytarish", ru: "Оплата и возврат", en: "Payment and refunds" }),
  "legal.payments.effective": entry({ uz: "Oxirgi yangilanish: 2026-yil 25-noyabr", ru: "Последнее обновление: 25 ноября 2026 г.", en: "Last updated: 25 November 2026" }),
  "legal.payments.intro": entry({
    uz: "Octopos obunasi uchun qanday to'lash, pulni qanday qaytarish va to'lovlaringiz firibgarlikdan qanday himoyalanishi.",
    ru: "Как оплатить подписку Octopos, как вернуть деньги и как ваши платежи защищены от мошенничества.",
    en: "How to pay for an Octopos subscription, how to get a refund, and how your payments are protected from fraud.",
  }),
  ...sections("payments", PAYMENTS),
};

export const PAYMENT_SECTIONS = { oferta: OFERTA.length, payments: PAYMENTS.length } as const;
