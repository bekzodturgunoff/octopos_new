/**
 * Comparison guides: Octopos vs iiko, r_keeper, Poster and Clopos (uz/ru/en), part of GUIDES.
 *
 * Every competitor figure is quoted from the page listed in its sources, read on
 * 25 November 2026; where a page did not state something, the guide says so
 * instead of guessing. Octopos claims are only what octopos.uz already states
 * (FAQ, plans). Re-check the sources before changing a figure.
 */
import type { Guide, GuideLang } from "./guides";

const CHECKED = "2026-11-25";

const NOTE: Record<GuideLang, string> = {
  uz: "Raqobatchilar narxi va shartlari ularning o'zi yoki dilerlari saytlaridan 2026-yil 25-noyabrda olingan va o'zgarishi mumkin. Tanlashdan oldin rasmiy dilerdan yozma tijoriy taklif so'rang.",
  ru: "Цены и условия конкурентов взяты с их сайтов или сайтов их дилеров 25 ноября 2026 года и могут измениться. Перед выбором запросите письменное коммерческое предложение у официального дилера.",
  en: "Competitors' prices and terms are taken from their own or their dealers' websites on 25 November 2026 and may change. Before you choose, ask an official dealer for a written quote.",
};

/** The checklist every comparison ends with. */
const ASK: Record<GuideLang, { h: string; list: string[] }> = {
  uz: {
    h: "Tanlashdan oldin har ikkala tomondan so'rang",
    list: [
      "bir yil uchun umumiy narx: litsenziya yoki obuna, uskuna, o'rnatish, o'qitish va yordam;",
      "fiskal chek qaysi virtual kassa yoki kassa orqali chiqadi va u Soliq qo'mitasi reyestrida bormi;",
      "internet uzilsa kassa, printerlar va oshxona ekrani ishlashda davom etadimi;",
      "yordam qaysi tilda, qaysi kanalda va qancha vaqtda javob beradi;",
      "menyu va savdo ma'lumotlarini eksport qilib olish mumkinmi.",
    ],
  },
  ru: {
    h: "Что спросить у обеих сторон до выбора",
    list: [
      "общую стоимость за год: лицензия или подписка, оборудование, установка, обучение и поддержка;",
      "через какую виртуальную кассу или ККМ выдаётся фискальный чек и есть ли она в реестре Налогового комитета;",
      "продолжают ли работать касса, принтеры и кухонный экран, если пропал интернет;",
      "на каком языке, в каком канале и как быстро отвечает поддержка;",
      "можно ли выгрузить меню и данные о продажах.",
    ],
  },
  en: {
    h: "What to ask both sides before you choose",
    list: [
      "the total cost for a year: licence or subscription, hardware, installation, training and support;",
      "which virtual cash register or till issues the fiscal receipt, and whether it is in the Tax Committee's register;",
      "whether the till, printers and kitchen screen keep working when the internet drops;",
      "which language and channel support uses, and how fast it answers;",
      "whether you can export your menu and sales data.",
    ],
  },
};

/** Moving over: the same in every comparison, from the FAQ. */
const SWITCH: Record<GuideLang, (name: string) => { h: string; p: string[] }> = {
  uz: (name) => ({
    h: `${name}'dan Octopos'ga o'tish`,
    p: [
      "Menyu, narxlar va ombor qoldiqlari Excel'dan import qilinadi. O'tish davrida eski tizim bilan parallel ishlash mumkin: masalan, avval bitta kassada sinab ko'rasiz, keyin to'liq o'tasiz. Odatda ishga tushirish 2 soat oladi.",
    ],
  }),
  ru: (name) => ({
    h: `Переход с ${name} на Octopos`,
    p: [
      "Меню, цены и складские остатки загружаются из Excel. На время перехода можно работать параллельно со старой системой: например, сначала попробовать на одной кассе, потом перейти полностью. Обычно запуск занимает 2 часа.",
    ],
  }),
  en: (name) => ({
    h: `Moving from ${name} to Octopos`,
    p: [
      "Your menu, prices and stock levels are imported from Excel. During the move you can run both systems side by side: for example, try Octopos on one till first, then switch fully. Going live usually takes 2 hours.",
    ],
  }),
};

/** Stands in the Octopos price cell; GuidePage fills it from the plans API at build time. */
export const OCTOPOS_PRICE_CELL = "{octopos-price}";
const OCTOPOS_PRICE: Record<GuideLang, string> = { uz: OCTOPOS_PRICE_CELL, ru: OCTOPOS_PRICE_CELL, en: OCTOPOS_PRICE_CELL };

/** If the plans API is down at build time. */
const PRICE_FALLBACK: Record<GuideLang, string> = {
  uz: "Bepul tarif bor; pullik tariflar — octopos.uz/pricing sahifasida",
  ru: "Есть бесплатный тариф; платные — на странице octopos.uz/ru/pricing",
  en: "There is a free plan; paid plans are on octopos.uz/en/pricing",
};

const branches = (n: number, lang: GuideLang): string => {
  if (lang === "uz") return `${n} ta filial`;
  if (lang === "en") return n === 1 ? "1 location" : `${n} locations`;
  const m10 = n % 10, m100 = n % 100;
  const w = m10 === 1 && m100 !== 11 ? "филиал" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "филиала" : "филиалов";
  return `${n} ${w}`;
};

/** "Free — $0 (1 ta filial); Starter — $29 oyiga (1 ta filial); …", from plans.get. */
export function octoposPriceText(plans: any[] | null, lang: GuideLang): string {
  if (!plans?.length) return PRICE_FALLBACK[lang];
  const month = { uz: "oyiga", ru: "в месяц", en: "a month" }[lang];
  const parts = [...plans]
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((p) => {
      const price = (p.prices ?? []).find((x: any) => x.billingCycle === "monthly") ?? p.prices?.[0];
      const usd = Number(price?.value?.majorAmount ?? 0);
      const loc = Number((p.quotas ?? []).find((q: any) => q?.meter === "location" && !(q.channels ?? []).length)?.max) || 0;
      return `${p.name} — $${usd.toLocaleString("en-US")}${usd ? " " + month : ""}${loc ? ` (${branches(loc, lang)})` : ""}`;
    });
  const yearly = { uz: "yillik to'lovda 10% tejamkorlik", ru: "при оплате за год экономия 10%", en: "10% less when paid yearly" }[lang];
  return `${parts.join("; ")}; ${yearly}`;
}
const OCTOPOS_FISCAL: Record<GuideLang, string> = {
  uz: "Savdo yopilganda virtual kassa orqali avtomatik (Starter tarifidan)",
  ru: "Автоматически через виртуальную кассу при закрытии продажи (с тарифа Starter)",
  en: "Automatically through a virtual cash register when a sale closes (from the Starter plan)",
};
const OCTOPOS_DEVICES: Record<GuideLang, string> = {
  uz: "iPad, iPhone, Android planshet, Windows, macOS va Linux kompyuterlar, ESC/POS printer, pul qutisi, barkod skaner",
  ru: "iPad, iPhone, Android-планшеты, компьютеры на Windows, macOS и Linux, ESC/POS-принтеры, денежные ящики, сканеры штрихкодов",
  en: "iPad, iPhone, Android tablets, Windows, macOS and Linux computers, ESC/POS printers, cash drawers, barcode scanners",
};
const OCTOPOS_SUPPORT: Record<GuideLang, string> = {
  uz: "24/7 qo'ng'iroq markazi; har bir tarifda Telegram orqali yordam; qo'shimcha xizmatlar alohida",
  ru: "Колл-центр 24/7; поддержка в Telegram на любом тарифе; дополнительные услуги — отдельно",
  en: "24/7 call centre; support on Telegram in every plan; extra services are charged separately",
};
const OCTOPOS_OFFLINE: Record<GuideLang, string> = {
  uz: "Octopos Agent: kassa, printerlar va oshxona ekrani ishlashda davom etadi, internet qaytgach sinxronlanadi",
  ru: "Octopos Agent: касса, принтеры и кухонный экран продолжают работать, после восстановления связи всё синхронизируется",
  en: "Octopos Agent: the till, printers and kitchen screen keep working and sync when the connection is back",
};

/** What else comes with Octopos: only features octopos.uz already shows (AI section, apps, 3D floor plan). */
const EXTRA: Record<GuideLang, { h: string; p: string[]; list: string[] }> = {
  uz: {
    h: "Octopos'da yana nima bor",
    p: ["Bularning barchasi kassa bilan bitta tizimda ishlaydi — alohida dastur yoki integratsiya kerak emas."],
    list: [
      "AI yordamchi: savdo, xarajat, ombor va xodimlar haqida o'z so'zlaringiz bilan so'raysiz — javob hisobotlaringizdan, raqam va jadvallar bilan;",
      "texnologik karta suratdan: kalkulyatsiyani suratga olasiz, retsept taomga bog'lanadi va chiqim o'zi hisoblanadi;",
      "yetkazib beruvchining yuk xati suratdan: qatorlar omboringiz bilan solishtiriladi, xarid yozilishidan oldin tekshirasiz;",
      "taom suratlari AI bilan: fonni tozalash, almashtirish yoki nomidan yangi surat yaratish — yagona uslubda;",
      "menyuni yetishmayotgan tillarga AI bilan tarjima qilish — yozishdan oldin tekshirasiz;",
      "zal rejasi 3D'da: stollar va ularning holati jonli ko'rinadi;",
      "stoldagi QR-kod orqali buyurtma: mehmon ilovasiz menyuni ko'radi, buyurtma beradi va uning holatini kuzatadi;",
      "o'z domeningizdagi onlayn do'kon va sayt: Payme, Click va Uzum orqali to'lov, buyurtma to'g'ridan-to'g'ri kassaga tushadi;",
      "o'z kuryerlaringiz uchun yetkazib berish: buyurtmani tayinlaysiz yoki taklif qilasiz, kuzatuv real vaqtda;",
      "zal ekrani: tayyor buyurtma raqamlari katta shrift va ovozli chaqiriq bilan.",
    ],
  },
  ru: {
    h: "Что ещё есть в Octopos",
    p: ["Всё это работает в одной системе с кассой — без отдельных программ и интеграций."],
    list: [
      "AI-помощник: спрашиваете своими словами о продажах, расходах, складе и сотрудниках — ответ из ваших отчётов, с цифрами и таблицами;",
      "технологическая карта по фото: фотографируете калькуляцию, рецепт привязывается к блюду, списание считается само;",
      "накладная поставщика по фото: строки сверяются с вашим складом, вы проверяете всё до проведения закупки;",
      "фото блюд с AI: очистить, заменить фон или создать новое фото по названию — в едином стиле;",
      "перевод меню на недостающие языки с AI — проверяете до сохранения;",
      "план зала в 3D: столы и их статус видны вживую;",
      "заказ по QR-коду на столе: гость без приложения смотрит меню, заказывает и следит за статусом заказа;",
      "онлайн-магазин и сайт на вашем домене: оплата через Payme, Click и Uzum, заказы сразу попадают в кассу;",
      "доставка своими курьерами: назначаете или предлагаете заказ, отслеживание в реальном времени;",
      "экран в зале: номера готовых заказов крупным шрифтом и со звуковым вызовом.",
    ],
  },
  en: {
    h: "What else Octopos does",
    p: ["All of this runs in one system with the till — no separate apps or integrations."],
    list: [
      "an AI assistant: ask in your own words about sales, costs, stock and staff — answers come from your reports, with figures and tables;",
      "recipe cards from a photo: snap the costing sheet, the recipe links to the dish and usage is calculated for you;",
      "supplier invoices from a photo: lines are matched to your stock, and you check everything before the purchase is posted;",
      "AI dish photos: clean up, change the background or create a new photo from the name — all in one style;",
      "AI menu translation into missing languages — you check it before it's saved;",
      "a 3D floor plan: tables and their status, live;",
      "ordering from a QR code on the table: guests see the menu, order and follow the order's status, with no app;",
      "an online store and website on your own domain: Payme, Click and Uzum payments, orders go straight to the till;",
      "delivery with your own couriers: assign or offer an order, with real-time tracking;",
      "a hall display: ready order numbers in large type, with a sound call.",
    ],
  },
};

export const COMPARISONS: Guide[] = [
  {
    key: "vs-iiko",
    slugs: { uz: "octopos-yoki-iiko", ru: "octopos-ili-iiko", en: "octopos-vs-iiko" },
    app: "pos-restaurant",
    checked: CHECKED,
    sources: [{ label: "Enter-co.uz: iiko tariflari, Toshkentdagi iiko dileri (narx bitta buyurtma terminali uchun, uskunasiz)", url: "https://enter-co.uz/", date: CHECKED }],
    note: NOTE,
    content: {
      uz: {
        title: "Octopos yoki iiko: restoran va kafe uchun qaysi tizim (2026)",
        desc: "iiko alternativasini qidiryapsizmi? Octopos va iiko'ni narx, sotilish usuli, fiskal chek, ishga tushirish va uskunalar bo'yicha manbali raqamlar bilan solishtiramiz va Octopos'da yana nima borligini ko'rsatamiz.",
        h1: "Octopos yoki iiko",
        lead: "iiko O'zbekistonda dilerlar orqali sotiladi va o'rnatiladi, narx esa har bir buyurtma terminali uchun oylik litsenziya. Octopos'ga to'g'ridan-to'g'ri obuna bo'linadi. Quyida raqamlar manbasi bilan va Octopos qachon mantiqiyroq.",
        sections: [
          {
            h: "Qisqacha",
            p: [
              "Ikkala tizim ham buyurtma, oshxona, ombor va hisobotlarni bitta joyga yig'adi va fiskal chekni virtual kassa orqali chiqaradi. Asosiy farq — tizim qanday sotilishi, narx nimaga qarab hisoblanishi va ishga tushirish kimga bog'liqligida.",
            ],
          },
          {
            h: "Yonma-yon",
            p: [],
            table: [
              ["", "Octopos", "iiko"],
              ["Qanday sotiladi", "To'g'ridan-to'g'ri obuna", "Diler orqali, oylik litsenziya"],
              ["Narx", OCTOPOS_PRICE.uz, "Enter-co dileri: oyiga 484 000 so'm (kafe), 991 500 so'm (Pro), 1 332 000 so'm (Enterprise) — bitta terminal uchun, uskunasiz"],
              ["Fiskal chek", OCTOPOS_FISCAL.uz, "Dilerning iiko bilan integratsiyalangan virtual kassasi orqali"],
              ["Ishga tushirish", "Odatda 2 soat ichida: jamoamiz joyida menyuni kiritadi, uskunani ulaydi va xodimlarni o'qitadi", "Diler ma'lumotiga ko'ra 3 soatdan 4 kungacha"],
              ["Uskunalar", OCTOPOS_DEVICES.uz, "Litsenziya narxiga kirmaydi; diler o'z uskunasini taklif qiladi"],
              ["Yordam", OCTOPOS_SUPPORT.uz, "Diler orqali; Enter-co so'rovlarni 24/7 qabul qiladi"],
            ],
          },
          {
            h: "Narxni to'g'ri solishtirish",
            p: [
              "iiko litsenziyasi har bir buyurtma terminali uchun hisoblanadi, shuning uchun zalda nechta kassa va ofitsiant terminali bo'lishi narxni o'zgartiradi. Unga uskuna, o'rnatish va diler xizmati qo'shiladi.",
              "Octopos'da narx tarifga bog'liq va funksiyalar tarifga qarab ochiladi: fiskal chek va oshxona ekrani — Starter'dan, ombor va inventarizatsiya — Growth'dan, filiallarni markazdan boshqarish — Scale'da. Ikkala holatda ham faqat oylik to'lovni emas, bir yillik umumiy xarajatni solishtiring.",
            ],
          },
          {
            h: "Qachon Octopos mantiqiyroq",
            p: [],
            list: [
              "tez boshlamoqchisiz: jamoamiz joyida o'rnatib, sozlab beradi, yoki bepul tarifda karta ma'lumotisiz o'zingiz sinab ko'rasiz;",
              "kassa, oshxona ekrani, QR-menyu, onlayn do'kon va yetkazib berish bitta tizimda kerak;",
              "internet tez-tez uziladi: Octopos Agent tufayli savdo to'xtamaydi;",
              "to'lovlar naqd, karta, QR, Payme va Click orqali — barchasi avtomatik hisobga olinadi.",
            ],
          },
          EXTRA.uz,
          SWITCH.uz("iiko"),
          { ...ASK.uz, p: [] },
        ],
      },
      ru: {
        title: "Octopos или iiko: какую систему выбрать ресторану и кафе (2026)",
        desc: "Ищете альтернативу iiko? Сравниваем Octopos и iiko по цене, модели продаж, фискальному чеку, запуску и оборудованию — с источниками цифр — и показываем, что ещё есть в Octopos.",
        h1: "Octopos или iiko",
        lead: "iiko в Узбекистане продают и внедряют дилеры, а цена — ежемесячная лицензия за каждый терминал приёма заказов. На Octopos подписываются напрямую. Ниже — цифры с источниками и когда разумнее Octopos.",
        sections: [
          {
            h: "Коротко",
            p: [
              "Обе системы собирают заказы, кухню, склад и отчёты в одном месте и выдают фискальный чек через виртуальную кассу. Главное различие — как система продаётся, от чего считается цена и от кого зависит запуск.",
            ],
          },
          {
            h: "Рядом",
            p: [],
            table: [
              ["", "Octopos", "iiko"],
              ["Как продаётся", "Подписка напрямую", "Через дилера, ежемесячная лицензия"],
              ["Цена", OCTOPOS_PRICE.ru, "Дилер Enter-co: 484 000 сум (кафе), 991 500 сум (Pro), 1 332 000 сум (Enterprise) в месяц — за один терминал, без оборудования"],
              ["Фискальный чек", OCTOPOS_FISCAL.ru, "Через виртуальную кассу дилера, интегрированную с iiko"],
              ["Запуск", "Обычно за 2 часа: наша команда на месте заводит меню, подключает оборудование и обучает сотрудников", "По данным дилера — от 3 часов до 4 дней"],
              ["Оборудование", OCTOPOS_DEVICES.ru, "Не входит в лицензию; дилер предлагает своё"],
              ["Поддержка", OCTOPOS_SUPPORT.ru, "Через дилера; Enter-co принимает заявки 24/7"],
            ],
          },
          {
            h: "Как правильно сравнить цену",
            p: [
              "Лицензия iiko считается за каждый терминал приёма заказов, поэтому число касс и терминалов официантов в зале меняет итоговую сумму. К ней добавляются оборудование, установка и услуги дилера.",
              "В Octopos цена зависит от тарифа, и функции открываются по тарифам: фискальный чек и кухонный экран — с Starter, склад и инвентаризация — с Growth, централизованное управление филиалами — на Scale. В обоих случаях сравнивайте не ежемесячный платёж, а общие расходы за год.",
            ],
          },
          {
            h: "Когда разумнее Octopos",
            p: [],
            list: [
              "вы хотите быстро начать: наша команда установит и настроит всё на месте, или попробуйте сами на бесплатном тарифе без данных карты;",
              "нужны касса, кухонный экран, QR-меню, онлайн-магазин и доставка в одной системе;",
              "интернет часто пропадает: благодаря Octopos Agent продажи не останавливаются;",
              "оплата наличными, картой, по QR, через Payme и Click — всё учитывается автоматически.",
            ],
          },
          EXTRA.ru,
          SWITCH.ru("iiko"),
          { ...ASK.ru, p: [] },
        ],
      },
      en: {
        title: "Octopos vs iiko: which system for a restaurant or café (2026)",
        desc: "Looking for an iiko alternative? We compare Octopos and iiko on price, how each is sold, fiscal receipts, setup and hardware — with sourced figures — and show what else Octopos does.",
        h1: "Octopos vs iiko",
        lead: "In Uzbekistan iiko is sold and installed by dealers, and it is priced as a monthly licence for each order-taking terminal. Octopos is a direct subscription. Below are the figures with their sources, and when Octopos makes more sense.",
        sections: [
          {
            h: "In short",
            p: [
              "Both systems bring orders, the kitchen, stock and reports into one place, and both issue the fiscal receipt through a virtual cash register. The main difference is how the system is sold, what the price is based on, and who you depend on to go live.",
            ],
          },
          {
            h: "Side by side",
            p: [],
            table: [
              ["", "Octopos", "iiko"],
              ["How it's sold", "Direct subscription", "Through a dealer, monthly licence"],
              ["Price", OCTOPOS_PRICE.en, "Dealer Enter-co: UZS 484,000 (café), 991,500 (Pro), 1,332,000 (Enterprise) a month — per terminal, without hardware"],
              ["Fiscal receipt", OCTOPOS_FISCAL.en, "Through the dealer's virtual cash register, integrated with iiko"],
              ["Going live", "Usually within 2 hours: our team comes on site, enters the menu, connects the hardware and trains your staff", "3 hours to 4 days, according to the dealer"],
              ["Hardware", OCTOPOS_DEVICES.en, "Not included in the licence; the dealer sells its own"],
              ["Support", OCTOPOS_SUPPORT.en, "Through the dealer; Enter-co takes requests 24/7"],
            ],
          },
          {
            h: "How to compare the price properly",
            p: [
              "An iiko licence is charged per order-taking terminal, so the number of tills and waiter terminals in your hall changes the total. Hardware, installation and the dealer's services come on top.",
              "With Octopos the price depends on the plan, and features open by plan: fiscal receipts and the kitchen screen from Starter, stock and stocktakes from Growth, central control of branches on Scale. Either way, compare the total for a year, not the monthly fee.",
            ],
          },
          {
            h: "When Octopos makes more sense",
            p: [],
            list: [
              "you want to start quickly: our team installs and sets everything up on site, or you try it yourself on the free plan with no card details;",
              "you want the till, kitchen screen, QR menu, online store and delivery in one system;",
              "your internet drops often: Octopos Agent keeps sales going;",
              "you take cash, card, QR, Payme and Click — all recorded automatically.",
            ],
          },
          EXTRA.en,
          SWITCH.en("iiko"),
          { ...ASK.en, p: [] },
        ],
      },
    },
  },
  {
    key: "vs-r-keeper",
    slugs: { uz: "octopos-yoki-r-keeper", ru: "octopos-ili-r-keeper", en: "octopos-vs-r-keeper" },
    app: "pos-restaurant",
    checked: CHECKED,
    sources: [{ label: "Rkeeper.uz (BUSOFT, r_keeper dileri): xizmat ko'rsatish tariflari, muhandis chiqishi va o'qitish narxlari", url: "https://rkeeper.uz/tarifnye-plany-na-obsluzhivanie-i-podderzhku-r-keeper", date: CHECKED }],
    note: NOTE,
    content: {
      uz: {
        title: "Octopos yoki r_keeper: restoran uchun qaysi tizim (2026)",
        desc: "r_keeper narxi va alternativasi: Octopos va r_keeper'ni sotilish usuli, xizmat ko'rsatish narxi, ishga tushirish va uskunalar bo'yicha manbali raqamlar bilan solishtiramiz.",
        h1: "Octopos yoki r_keeper",
        lead: "r_keeper O'zbekistonda dilerlar orqali sotiladi, o'rnatiladi va xizmat ko'rsatiladi. Litsenziya narxi diler saytida ochiq ko'rsatilmagan, lekin xizmat, muhandis chiqishi va o'qitish narxlari yozilgan. Octopos'ga to'g'ridan-to'g'ri obuna bo'linadi.",
        sections: [
          {
            h: "Qisqacha",
            p: [
              "r_keeper — yirik restoranlarda ko'p yillardan beri ishlatiladigan, diler o'rnatib va xizmat ko'rsatib turadigan tizim. Octopos'ni ham jamoamiz joyida o'rnatadi, sozlaydi va xodimlarni o'qitadi, yordam esa 24/7 qo'ng'iroq markazi va Telegram orqali. Asosiy farq — narxda: r_keeper'da xizmat, muhandis chiqishi va o'qitish alohida to'lanadi, Octopos'da narx tarif bo'yicha ochiq ko'rsatilgan.",
            ],
          },
          {
            h: "Yonma-yon",
            p: [],
            table: [
              ["", "Octopos", "r_keeper"],
              ["Qanday sotiladi", "To'g'ridan-to'g'ri obuna", "Diler orqali: sotib olish yoki obuna"],
              ["Litsenziya narxi", OCTOPOS_PRICE.uz, "BUSOFT dileri saytida ko'rsatilmagan — tijoriy taklif so'raladi"],
              ["Doimiy xizmat", OCTOPOS_SUPPORT.uz, "BUSOFT: «Стандартное» tarif — oyiga 800 000 so'm (masofaviy ulanish, telefon maslahati, texnikaga chiqish)"],
              ["Alohida xizmatlar", "Alohida hisoblanadi", "BUSOFT: muhandis chiqishi 300 000 so'm, masofaviy seans 200 000 so'm, kassirlarni o'qitish 550 000 so'm, menejerlarni 600 000 so'm"],
              ["Ishga tushirish", "Odatda 2 soat ichida: jamoamiz joyida menyuni kiritadi, uskunani ulaydi va xodimlarni o'qitadi", "Diler bilan kelishiladi"],
              ["Uskunalar", OCTOPOS_DEVICES.uz, "Diler tanlaydi va o'rnatadi"],
            ],
          },
          {
            h: "Narxni to'g'ri solishtirish",
            p: [
              "r_keeper'da litsenziyadan tashqari xizmat ko'rsatish shartnomasi, o'qitish va muhandis chiqishlari alohida to'lanadi — bir yillik xarajatda ular sezilarli qismni tashkil qilishi mumkin. Dilerdan litsenziya, uskuna, o'rnatish va bir yillik xizmatni bitta yozma taklifda so'rang.",
              "Octopos'da funksiyalar tarifga qarab ochiladi: fiskal chek va oshxona ekrani — Starter'dan, ombor va inventarizatsiya — Growth'dan, filiallarni markazdan boshqarish — Scale'da.",
            ],
          },
          {
            h: "Qachon Octopos mantiqiyroq",
            p: [],
            list: [
              "tez boshlamoqchisiz: jamoamiz joyida o'rnatib, sozlab beradi, yoki bepul tarifda karta ma'lumotisiz o'zingiz sinab ko'rasiz;",
              "yordam uchun alohida oylik shartnoma tuzmasdan, 24/7 qo'ng'iroq markazi va Telegram orqali yordam olishni xohlaysiz;",
              "kassa, oshxona ekrani, QR-menyu, onlayn do'kon va yetkazib berish bitta tizimda kerak;",
              "internet tez-tez uziladi: Octopos Agent tufayli savdo to'xtamaydi.",
            ],
          },
          EXTRA.uz,
          SWITCH.uz("r_keeper"),
          { ...ASK.uz, p: [] },
        ],
      },
      ru: {
        title: "Octopos или r_keeper: какую систему выбрать ресторану (2026)",
        desc: "Цена r_keeper и альтернатива: сравниваем Octopos и r_keeper по модели продаж, стоимости обслуживания, запуску и оборудованию — с источниками цифр.",
        h1: "Octopos или r_keeper",
        lead: "r_keeper в Узбекистане продают, устанавливают и обслуживают дилеры. Цена лицензии на сайте дилера открыто не указана, зато указаны цены на обслуживание, выезд инженера и обучение. На Octopos подписываются напрямую.",
        sections: [
          {
            h: "Коротко",
            p: [
              "r_keeper — система, которую много лет используют крупные рестораны: её устанавливает и обслуживает дилер. Octopos тоже устанавливает, настраивает и обучает сотрудников наша команда на месте, а поддержка — в колл-центре 24/7 и в Telegram. Главное различие — в цене: у r_keeper обслуживание, выезды инженера и обучение оплачиваются отдельно, у Octopos цены тарифов открыто указаны.",
            ],
          },
          {
            h: "Рядом",
            p: [],
            table: [
              ["", "Octopos", "r_keeper"],
              ["Как продаётся", "Подписка напрямую", "Через дилера: покупка или подписка"],
              ["Цена лицензии", OCTOPOS_PRICE.ru, "На сайте дилера BUSOFT не указана — по коммерческому предложению"],
              ["Постоянное обслуживание", OCTOPOS_SUPPORT.ru, "BUSOFT: тариф «Стандартное» — 800 000 сум в месяц (удалённое подключение, консультации, выезды к технике)"],
              ["Разовые услуги", "Оплачиваются отдельно", "BUSOFT: выезд инженера 300 000 сум, сеанс удалённого доступа 200 000 сум, обучение кассиров 550 000 сум, менеджеров 600 000 сум"],
              ["Запуск", "Обычно за 2 часа: наша команда на месте заводит меню, подключает оборудование и обучает сотрудников", "По договорённости с дилером"],
              ["Оборудование", OCTOPOS_DEVICES.ru, "Подбирает и устанавливает дилер"],
            ],
          },
          {
            h: "Как правильно сравнить цену",
            p: [
              "У r_keeper кроме лицензии отдельно оплачиваются договор на обслуживание, обучение и выезды инженера — за год это может быть заметная часть расходов. Попросите у дилера лицензию, оборудование, установку и обслуживание на год одним письменным предложением.",
              "В Octopos функции открываются по тарифам: фискальный чек и кухонный экран — с Starter, склад и инвентаризация — с Growth, централизованное управление филиалами — на Scale.",
            ],
          },
          {
            h: "Когда разумнее Octopos",
            p: [],
            list: [
              "вы хотите быстро начать: наша команда установит и настроит всё на месте, или попробуйте сами на бесплатном тарифе без данных карты;",
              "вы хотите получать поддержку в колл-центре 24/7 и в Telegram без отдельного ежемесячного договора на обслуживание;",
              "нужны касса, кухонный экран, QR-меню, онлайн-магазин и доставка в одной системе;",
              "интернет часто пропадает: благодаря Octopos Agent продажи не останавливаются.",
            ],
          },
          EXTRA.ru,
          SWITCH.ru("r_keeper"),
          { ...ASK.ru, p: [] },
        ],
      },
      en: {
        title: "Octopos vs r_keeper: which system for a restaurant (2026)",
        desc: "r_keeper price and alternatives: we compare Octopos and r_keeper on how each is sold, service costs, setup and hardware — with sourced figures.",
        h1: "Octopos vs r_keeper",
        lead: "In Uzbekistan r_keeper is sold, installed and serviced by dealers. The dealer's site doesn't publish the licence price, but it does list service, engineer visits and training. Octopos is a direct subscription.",
        sections: [
          {
            h: "In short",
            p: [
              "r_keeper has been used by large restaurants for many years, installed and serviced by a dealer. Octopos is also installed and set up on site by our team, who train your staff, with support from a 24/7 call centre and on Telegram. The main difference is price: with r_keeper, service, engineer visits and training are paid separately, while Octopos publishes its plan prices.",
            ],
          },
          {
            h: "Side by side",
            p: [],
            table: [
              ["", "Octopos", "r_keeper"],
              ["How it's sold", "Direct subscription", "Through a dealer: purchase or subscription"],
              ["Licence price", OCTOPOS_PRICE.en, "Not listed on dealer BUSOFT's site — quote on request"],
              ["Ongoing service", OCTOPOS_SUPPORT.en, "BUSOFT: «Standard» plan — UZS 800,000 a month (remote access, phone advice, hardware visits)"],
              ["One-off services", "Charged separately", "BUSOFT: engineer visit UZS 300,000, remote session 200,000, cashier training 550,000, manager training 600,000"],
              ["Going live", "Usually within 2 hours: our team comes on site, enters the menu, connects the hardware and trains your staff", "Agreed with the dealer"],
              ["Hardware", OCTOPOS_DEVICES.en, "Chosen and installed by the dealer"],
            ],
          },
          {
            h: "How to compare the price properly",
            p: [
              "With r_keeper, the service contract, training and engineer visits are paid on top of the licence, and over a year they can be a large part of the cost. Ask the dealer for the licence, hardware, installation and a year of service in one written quote.",
              "With Octopos, features open by plan: fiscal receipts and the kitchen screen from Starter, stock and stocktakes from Growth, central control of branches on Scale.",
            ],
          },
          {
            h: "When Octopos makes more sense",
            p: [],
            list: [
              "you want to start quickly: our team installs and sets everything up on site, or you try it yourself on the free plan with no card details;",
              "you want a 24/7 call centre and Telegram support without a separate monthly service contract;",
              "you want the till, kitchen screen, QR menu, online store and delivery in one system;",
              "your internet drops often: Octopos Agent keeps sales going.",
            ],
          },
          EXTRA.en,
          SWITCH.en("r_keeper"),
          { ...ASK.en, p: [] },
        ],
      },
    },
  },
  {
    key: "vs-poster",
    slugs: { uz: "octopos-yoki-poster", ru: "octopos-ili-poster", en: "octopos-vs-poster" },
    app: "pos-restaurant",
    checked: CHECKED,
    sources: [
      { label: "Poster: «Фискализация в Узбекистане» (E-POS, ARCA, Fiscal Me / Fiscal Box)", url: "https://joinposter.com/fiscalization-in-uzbekistan", date: CHECKED },
      { label: "Poster: tariflar sahifasi (15 kunlik sinov, qurilmalar, uskuna obunaga kirmaydi)", url: "https://joinposter.com/ru/pricing", date: CHECKED },
    ],
    note: NOTE,
    content: {
      uz: {
        title: "Octopos yoki Poster: kafe va restoran uchun qaysi kassa (2026)",
        desc: "Poster alternativasi: Octopos va Poster'ni sinov, narx, O'zbekistonda fiskal chek, qurilmalar va internet uzilishi bo'yicha manbalar bilan solishtiramiz.",
        h1: "Octopos yoki Poster",
        lead: "Ikkalasi ham obuna bilan ishlaydigan bulutli kassa tizimi. Ikkalasi ham iPad, Android va Windows'da ishlaydi. Farq — O'zbekistonda fiskal chek qanday chiqishi, narx qayerda ko'rsatilgani va kassadan tashqari nima borligida.",
        sections: [
          {
            h: "Qisqacha",
            p: [
              "Poster kafe va fast-fud orasida mashhur xalqaro bulutli tizim; O'zbekistonda fiskal chekni uchta usulda chiqaradi: E-POS, ARCA yoki Fiscal Me / Fiscal Box. Octopos fiskal chekni virtual kassa orqali avtomatik chiqaradi va O'zbekiston uchun qurilgan.",
            ],
          },
          {
            h: "Yonma-yon",
            p: [],
            table: [
              ["", "Octopos", "Poster"],
              ["Qanday sotiladi", "Obuna", "Obuna"],
              ["Sinab ko'rish", "Bepul tarif, karta ma'lumotisiz", "15 kun bepul, Pro tarifida"],
              ["Narx", OCTOPOS_PRICE.uz, "Saytdagi tariflar grivnada; O'zbekiston uchun narxni Poster'dan so'rang"],
              ["Fiskal chek", OCTOPOS_FISCAL.uz, "E-POS, ARCA yoki Fiscal Me / Fiscal Box orqali"],
              ["Kassa qurilmalari", "iPad, iPhone, Android, Windows, macOS, Linux", "iOS, Android, Windows"],
              ["Internet uzilsa", OCTOPOS_OFFLINE.uz, "Tariflar jadvalida «Работа в офлайне» bor"],
            ],
          },
          {
            h: "Narxni to'g'ri solishtirish",
            p: [
              "Poster saytida uskuna obuna narxiga kirmasligi yozilgan, fiskal chek esa tanlangan usulga (E-POS, ARCA, Fiscal Me / Fiscal Box) bog'liq. Poster'dan obuna, fiskal usul va qo'shimcha kassalar narxini so'm yoki dollarda yozma so'rang.",
              "Octopos'da funksiyalar tarifga qarab ochiladi: fiskal chek va oshxona ekrani — Starter'dan, ombor va inventarizatsiya — Growth'dan, filiallarni markazdan boshqarish — Scale'da.",
            ],
          },
          {
            h: "Qachon Octopos mantiqiyroq",
            p: [],
            list: [
              "fiskal chek alohida qurilma yoki xizmat tanlamasdan, virtual kassa orqali avtomatik chiqishi kerak;",
              "sinov muddati tugashini kutmay, bepul tarifda ishlab ko'rmoqchisiz;",
              "kassa, oshxona ekrani, QR-menyu, onlayn do'kon va kuryerlar bitta tizimda kerak;",
              "to'lovlar naqd, karta, QR, Payme va Click orqali — barchasi avtomatik hisobga olinadi.",
            ],
          },
          EXTRA.uz,
          SWITCH.uz("Poster"),
          { ...ASK.uz, p: [] },
        ],
      },
      ru: {
        title: "Octopos или Poster: какую кассу выбрать кафе и ресторану (2026)",
        desc: "Альтернатива Poster: сравниваем Octopos и Poster по пробному периоду, цене, фискальному чеку в Узбекистане, устройствам и работе без интернета — с источниками.",
        h1: "Octopos или Poster",
        lead: "Обе — облачные кассовые системы по подписке. Обе работают на iPad, Android и Windows. Разница — в том, как в Узбекистане выдаётся фискальный чек, где указана цена и что есть кроме кассы.",
        sections: [
          {
            h: "Коротко",
            p: [
              "Poster — популярная международная облачная система для кафе и фастфуда; в Узбекистане она выдаёт фискальный чек одним из трёх способов: E-POS, ARCA или Fiscal Me / Fiscal Box. Octopos выдаёт фискальный чек автоматически через виртуальную кассу и создан для Узбекистана.",
            ],
          },
          {
            h: "Рядом",
            p: [],
            table: [
              ["", "Octopos", "Poster"],
              ["Как продаётся", "Подписка", "Подписка"],
              ["Попробовать", "Бесплатный тариф, без данных карты", "15 дней бесплатно на тарифе Pro"],
              ["Цена", OCTOPOS_PRICE.ru, "Тарифы на сайте в гривнах; цену для Узбекистана уточняйте у Poster"],
              ["Фискальный чек", OCTOPOS_FISCAL.ru, "Через E-POS, ARCA или Fiscal Me / Fiscal Box"],
              ["Устройства для кассы", "iPad, iPhone, Android, Windows, macOS, Linux", "iOS, Android, Windows"],
              ["Без интернета", OCTOPOS_OFFLINE.ru, "В таблице тарифов есть «Работа в офлайне»"],
            ],
          },
          {
            h: "Как правильно сравнить цену",
            p: [
              "На сайте Poster сказано, что оборудование не входит в стоимость подписки, а фискальный чек зависит от выбранного способа (E-POS, ARCA, Fiscal Me / Fiscal Box). Запросите у Poster письменно цену подписки, фискального способа и дополнительных касс в сумах или долларах.",
              "В Octopos функции открываются по тарифам: фискальный чек и кухонный экран — с Starter, склад и инвентаризация — с Growth, централизованное управление филиалами — на Scale.",
            ],
          },
          {
            h: "Когда разумнее Octopos",
            p: [],
            list: [
              "нужно, чтобы фискальный чек выдавался автоматически через виртуальную кассу, без выбора отдельного устройства или сервиса;",
              "хотите работать на бесплатном тарифе, а не ждать конца пробного периода;",
              "нужны касса, кухонный экран, QR-меню, онлайн-магазин и курьеры в одной системе;",
              "оплата наличными, картой, по QR, через Payme и Click — всё учитывается автоматически.",
            ],
          },
          EXTRA.ru,
          SWITCH.ru("Poster"),
          { ...ASK.ru, p: [] },
        ],
      },
      en: {
        title: "Octopos vs Poster: which till for a café or restaurant (2026)",
        desc: "A Poster alternative: we compare Octopos and Poster on trial, price, fiscal receipts in Uzbekistan, devices and working offline — with sources.",
        h1: "Octopos vs Poster",
        lead: "Both are cloud till systems sold by subscription. Both run on iPad, Android and Windows. The difference is how the fiscal receipt is issued in Uzbekistan, where the price is published, and what comes beyond the till.",
        sections: [
          {
            h: "In short",
            p: [
              "Poster is a popular international cloud system for cafés and fast food; in Uzbekistan it issues the fiscal receipt in one of three ways: E-POS, ARCA or Fiscal Me / Fiscal Box. Octopos issues the fiscal receipt automatically through a virtual cash register and is built for Uzbekistan.",
            ],
          },
          {
            h: "Side by side",
            p: [],
            table: [
              ["", "Octopos", "Poster"],
              ["How it's sold", "Subscription", "Subscription"],
              ["Trying it", "Free plan, no card details", "15 days free on the Pro plan"],
              ["Price", OCTOPOS_PRICE.en, "Plans on the site are in hryvnia; ask Poster for the Uzbekistan price"],
              ["Fiscal receipt", OCTOPOS_FISCAL.en, "Through E-POS, ARCA or Fiscal Me / Fiscal Box"],
              ["Till devices", "iPad, iPhone, Android, Windows, macOS, Linux", "iOS, Android, Windows"],
              ["Offline", OCTOPOS_OFFLINE.en, "The plan table lists «Работа в офлайне» (working offline)"],
            ],
          },
          {
            h: "How to compare the price properly",
            p: [
              "Poster's site says hardware isn't included in the subscription, and the fiscal receipt depends on the method you choose (E-POS, ARCA, Fiscal Me / Fiscal Box). Ask Poster in writing for the subscription, the fiscal method and extra tills, priced in sums or dollars.",
              "With Octopos, features open by plan: fiscal receipts and the kitchen screen from Starter, stock and stocktakes from Growth, central control of branches on Scale.",
            ],
          },
          {
            h: "When Octopos makes more sense",
            p: [],
            list: [
              "you want the fiscal receipt issued automatically through a virtual cash register, without choosing a separate device or service;",
              "you'd rather work on a free plan than wait for a trial to end;",
              "you want the till, kitchen screen, QR menu, online store and couriers in one system;",
              "you take cash, card, QR, Payme and Click — all recorded automatically.",
            ],
          },
          EXTRA.en,
          SWITCH.en("Poster"),
          { ...ASK.en, p: [] },
        ],
      },
    },
  },
  {
    key: "vs-clopos",
    slugs: { uz: "octopos-yoki-clopos", ru: "octopos-ili-clopos", en: "octopos-vs-clopos" },
    app: "pos-restaurant",
    checked: CHECKED,
    sources: [
      { label: "Clopos: tariflar (Start $29, Standard $59 oyiga; 15 kun bepul)", url: "https://clopos.com/en/pricing", date: CHECKED },
      { label: "Clopos: qurilmalar (iPad, iOS, Android, Windows, FireOS, macOS)", url: "https://clopos.com/en/download-software", date: CHECKED },
      { label: "Clopos yordam markazi: «Main terminal» (internet uzilganda ishlash)", url: "https://az.help.clopos.com/en/article/main-terminal-18b18s4/", date: "2026-11-23" },
      { label: "Clopos: «Электронная касса» integratsiyasi (ruscha sahifa)", url: "https://www.clopos.com/ru", date: CHECKED },
      { label: "Clopos yangiliklari: Toshkentdagi ofis va O'zbekistondagi mijozlar", url: "https://az.help.clopos.com/en/article/g1eq2p", date: "2026-04-01" },
    ],
    note: NOTE,
    content: {
      uz: {
        title: "Octopos yoki Clopos: restoran va kafe uchun qaysi kassa (2026)",
        desc: "Clopos alternativasi: Octopos va Clopos'ni narx, sinov, qurilmalar, internet uzilishi va O'zbekistonda fiskal chek bo'yicha manbalar bilan solishtiramiz.",
        h1: "Octopos yoki Clopos",
        lead: "Clopos — Ozarbayjondan chiqqan bulutli restoran kassasi, Toshkentda ofisi bor. Ikkalasi ham obuna bilan ishlaydi. Ikkalasi ham narxni dollarda ochiq ko'rsatadi va iPad, Mac, Android va Windows'da ishlaydi. Farq — internet uzilganda nima bo'lishi, sinov qanday va kassadan tashqari nima borligida.",
        sections: [
          {
            h: "Qisqacha",
            p: [
              "Clopos'da 15 kunlik sinov bor, internet uzilganda esa yordam maqolasiga ko'ra faqat asosiy terminal ishlaydi. Octopos'da bepul tarif bor va internet uzilganda butun restoran — kassa, printerlar va oshxona ekrani — ishlashda davom etadi.",
            ],
          },
          {
            h: "Yonma-yon",
            p: [],
            table: [
              ["", "Octopos", "Clopos"],
              ["Qanday sotiladi", "Obuna", "Obuna"],
              ["Narx", OCTOPOS_PRICE.uz, "Start — oyiga $29, Standard — oyiga $59; yillik to'lovda 20% arzon. Narx nimaga (kassa yoki filial) ekani ko'rsatilmagan"],
              ["Sinab ko'rish", "Bepul tarif, karta ma'lumotisiz", "15 kun bepul"],
              ["Kassa qurilmalari", "iPad, iPhone, Android, Windows, macOS, Linux", "iPad, iOS, Android, Windows, FireOS, macOS"],
              ["Internet uzilsa", OCTOPOS_OFFLINE.uz, "Yordam maqolasiga ko'ra: lokal tarmoqda faqat asosiy terminal ishlaydi, qolgan terminallar bloklanadi; tarmoq tiklangach ma'lumot serverga o'tadi"],
              ["Fiskal chek", OCTOPOS_FISCAL.uz, "Saytda «elektron kassa integratsiyasi» bor; O'zbekistondagi virtual kassa nomi ko'rsatilmagan"],
              ["Yordam", OCTOPOS_SUPPORT.uz, "Telefon 24/7, Telegram, chat va email"],
            ],
          },
          {
            h: "Narxni to'g'ri solishtirish",
            p: [
              "Clopos narxi dollarda va saytda bitta kassa yoki butun filial uchun ekani yozilmagan — bir nechta kassangiz bo'lsa, buni oldindan so'rang. Uskuna narxga kiradimi, sayt aytmaydi.",
              "Octopos'da funksiyalar tarifga qarab ochiladi: fiskal chek va oshxona ekrani — Starter'dan, ombor va inventarizatsiya — Growth'dan, filiallarni markazdan boshqarish — Scale'da.",
            ],
          },
          {
            h: "Qachon Octopos mantiqiyroq",
            p: [],
            list: [
              "internet tez-tez uziladi va bunda faqat bitta terminal emas, barcha kassalar, printerlar va oshxona ekrani ishlashi kerak;",
              "sinov muddati tugashini kutmay, bepul tarifda ishlab ko'rmoqchisiz;",
              "fiskal chek savdo yopilganda virtual kassa orqali avtomatik chiqishi kerak;",
              "to'lovlar naqd, karta, QR, Payme va Click orqali — barchasi avtomatik hisobga olinadi.",
            ],
          },
          EXTRA.uz,
          SWITCH.uz("Clopos"),
          { ...ASK.uz, p: [] },
        ],
      },
      ru: {
        title: "Octopos или Clopos: какую кассу выбрать ресторану и кафе (2026)",
        desc: "Альтернатива Clopos: сравниваем Octopos и Clopos по цене, пробному периоду, устройствам, работе без интернета и фискальному чеку в Узбекистане — с источниками.",
        h1: "Octopos или Clopos",
        lead: "Clopos — облачная касса для ресторанов из Азербайджана с офисом в Ташкенте. Обе системы работают по подписке. Обе открыто показывают цены в долларах и работают на iPad, Mac, Android и Windows. Разница — в том, что происходит без интернета, как устроен пробный период и что есть кроме кассы.",
        sections: [
          {
            h: "Коротко",
            p: [
              "У Clopos 15 дней пробного периода, а без интернета, по их справочной статье, работает только главный терминал. У Octopos есть бесплатный тариф, а при обрыве интернета продолжает работать весь ресторан — касса, принтеры и кухонный экран.",
            ],
          },
          {
            h: "Рядом",
            p: [],
            table: [
              ["", "Octopos", "Clopos"],
              ["Как продаётся", "Подписка", "Подписка"],
              ["Цена", OCTOPOS_PRICE.ru, "Start — $29, Standard — $59 в месяц; при оплате за год на 20% дешевле. За что цена (касса или заведение), не указано"],
              ["Попробовать", "Бесплатный тариф, без данных карты", "15 дней бесплатно"],
              ["Устройства для кассы", "iPad, iPhone, Android, Windows, macOS, Linux", "iPad, iOS, Android, Windows, FireOS, macOS"],
              ["Без интернета", OCTOPOS_OFFLINE.ru, "По справочной статье: в локальной сети работает только главный терминал, остальные блокируются; после восстановления связи данные уходят на сервер"],
              ["Фискальный чек", OCTOPOS_FISCAL.ru, "На сайте есть «интеграция электронной кассы»; какая виртуальная касса в Узбекистане — не указано"],
              ["Поддержка", OCTOPOS_SUPPORT.ru, "Телефон 24/7, Telegram, чат и email"],
            ],
          },
          {
            h: "Как правильно сравнить цену",
            p: [
              "Цена Clopos указана в долларах, и на сайте не сказано, за одну кассу она или за всё заведение — если касс несколько, уточните заранее. Входит ли оборудование, сайт не сообщает.",
              "В Octopos функции открываются по тарифам: фискальный чек и кухонный экран — с Starter, склад и инвентаризация — с Growth, централизованное управление филиалами — на Scale.",
            ],
          },
          {
            h: "Когда разумнее Octopos",
            p: [],
            list: [
              "интернет часто пропадает, и в это время должны работать не один терминал, а все кассы, принтеры и кухонный экран;",
              "хотите работать на бесплатном тарифе, а не ждать конца пробного периода;",
              "нужно, чтобы фискальный чек выдавался автоматически через виртуальную кассу при закрытии продажи;",
              "оплата наличными, картой, по QR, через Payme и Click — всё учитывается автоматически.",
            ],
          },
          EXTRA.ru,
          SWITCH.ru("Clopos"),
          { ...ASK.ru, p: [] },
        ],
      },
      en: {
        title: "Octopos vs Clopos: which till for a restaurant or café (2026)",
        desc: "A Clopos alternative: we compare Octopos and Clopos on price, trial, devices, working offline and fiscal receipts in Uzbekistan — with sources.",
        h1: "Octopos vs Clopos",
        lead: "Clopos is a cloud restaurant till from Azerbaijan with an office in Tashkent. Both are sold by subscription. Both publish dollar prices and run on iPad, Mac, Android and Windows. The difference is what happens when the internet drops, how you try them, and what comes beyond the till.",
        sections: [
          {
            h: "In short",
            p: [
              "Clopos has a 15-day trial, and when the internet drops, per its help article, only the main terminal keeps working. Octopos has a free plan, and when the internet drops the whole restaurant keeps working: the till, printers and kitchen screen.",
            ],
          },
          {
            h: "Side by side",
            p: [],
            table: [
              ["", "Octopos", "Clopos"],
              ["How it's sold", "Subscription", "Subscription"],
              ["Price", OCTOPOS_PRICE.en, "Start $29, Standard $59 a month; 20% less when paid yearly. Not stated whether per till or per venue"],
              ["Trying it", "Free plan, no card details", "15 days free"],
              ["Till devices", "iPad, iPhone, Android, Windows, macOS, Linux", "iPad, iOS, Android, Windows, FireOS, macOS"],
              ["Offline", OCTOPOS_OFFLINE.en, "Per its help article: on the local network only the main terminal works and the others are blocked; data goes to the server once the connection is back"],
              ["Fiscal receipt", OCTOPOS_FISCAL.en, "The site lists an «electronic cash register integration»; which virtual cash register in Uzbekistan isn't stated"],
              ["Support", OCTOPOS_SUPPORT.en, "Phone 24/7, Telegram, chat and email"],
            ],
          },
          {
            h: "How to compare the price properly",
            p: [
              "Clopos prices are in dollars, and the site doesn't say whether they're per till or per venue — if you have several tills, ask first. The site doesn't say whether hardware is included.",
              "With Octopos, features open by plan: fiscal receipts and the kitchen screen from Starter, stock and stocktakes from Growth, central control of branches on Scale.",
            ],
          },
          {
            h: "When Octopos makes more sense",
            p: [],
            list: [
              "your internet drops often and you need every till, printer and the kitchen screen working, not just one terminal;",
              "you'd rather work on a free plan than wait for a trial to end;",
              "you want the fiscal receipt issued automatically through a virtual cash register when a sale closes;",
              "you take cash, card, QR, Payme and Click — all recorded automatically.",
            ],
          },
          EXTRA.en,
          SWITCH.en("Clopos"),
          { ...ASK.en, p: [] },
        ],
      },
    },
  },
];
