/**
 * Guides for restaurant and shop owners (uz/ru/en). Every rule stated here is
 * taken from the source listed with it (checked 12 November 2026); where a
 * figure comes from a news report rather than the official text, the guide
 * says so. Re-check the sources before changing a guide.
 *
 * URLs: uz /qollanmalar/<slug>/, ru /ru/gidy/<slug>/, en /en/guides/<slug>/.
 * Korean and Turkish have no guides; their pages link the English hub.
 */
export const GUIDE_LANGS = ["uz", "ru", "en"] as const;
export type GuideLang = (typeof GUIDE_LANGS)[number];

export const GUIDE_BASE: Record<GuideLang, string> = {
  uz: "/qollanmalar",
  ru: "/ru/gidy",
  en: "/en/guides",
};

export interface GuideSection {
  h: string;
  p: string[];
  list?: string[];
}
export interface GuideContent {
  title: string;
  desc: string;
  h1: string;
  lead: string;
  sections: GuideSection[];
}
export interface Guide {
  key: string;
  slugs: Record<GuideLang, string>;
  /** Related solution/app for the closing link. */
  app: string;
  checked: string;
  sources: { label: string; url: string; date: string }[];
  content: Record<GuideLang, GuideContent>;
}

export const guidePath = (g: Guide, l: GuideLang): string => `${GUIDE_BASE[l]}/${g.slugs[l]}/`;
export const guideHubPath = (l: GuideLang): string => `${GUIDE_BASE[l]}/`;

export const GUIDE_UI: Record<GuideLang, { hub: string; hubLead: string; home: string; sources: string; checked: string; note: string; read: string }> = {
  uz: {
    hub: "Qo'llanmalar",
    hubLead: "Restoran, kafe va do'kon egalari uchun: qonun nima talab qiladi, xarajat va yo'qotishlarni qanday kamaytirish va biznesni qanday kengaytirish mumkin.",
    home: "Bosh sahifa",
    sources: "Manbalar",
    checked: "Tekshirilgan sana",
    note: "Bu qo'llanma yuridik yoki soliq maslahati emas. Qaror qabul qilishdan oldin rasmiy matnni lex.uz va soliq.uz saytlarida tekshiring yoki buxgalteringiz bilan maslahatlashing.",
    read: "O'qish",
  },
  ru: {
    hub: "Гиды",
    hubLead: "Для владельцев ресторанов, кафе и магазинов: что требует закон, как сократить расходы и потери и как расти.",
    home: "Главная",
    sources: "Источники",
    checked: "Проверено",
    note: "Этот гид — не юридическая и не налоговая консультация. Перед решением сверьтесь с официальным текстом на lex.uz и soliq.uz или с вашим бухгалтером.",
    read: "Читать",
  },
  en: {
    hub: "Guides",
    hubLead: "For restaurant, café and shop owners: what the law requires, how to cut costs and losses, and how to grow.",
    home: "Home",
    sources: "Sources",
    checked: "Checked on",
    note: "This guide is not legal or tax advice. Before you decide, check the official text on lex.uz and soliq.uz, or ask your accountant.",
    read: "Read",
  },
};

export const GUIDES: Guide[] = [
  {
    key: "fiscal-receipt",
    slugs: { uz: "fiskal-chek-talablari", ru: "trebovaniya-k-fiskalnomu-cheku", en: "fiscal-receipt-requirements" },
    app: "pos-restaurant",
    checked: "2026-11-12",
    sources: [
      { label: "Davlat soliq qo'mitasi (gov.uz): «Покупателям должны выдавать чек с QR-кодом»", url: "https://gov.uz/ru/soliq/news/view/57873", date: "2025-05-29" },
      { label: "One.uz: «Tax Committee: Online cash register usage is mandatory!»", url: "https://one.uz/en/news/uzbekistan/29126-tax-committee-online-cash-register-usage-is-mandatory.html", date: "2026-01-03" },
    ],
    content: {
      uz: {
        title: "Fiskal chek: restoran, kafe va do'konlar uchun talablar (2026)",
        desc: "Har bir savdoda QR-kod va fiskal belgili chek: naqd va karta to'lovida ham. Onlayn kassa, jarimalar, mijoz shikoyati va Octopos bilan qanday bajariladi.",
        h1: "Fiskal chek: restoran va do'konlar uchun talablar",
        lead: "Aholiga savdo qiladigan har bir tadbirkor onlayn yoki virtual kassadan foydalanishi va xaridorga QR-kodli fiskal chek berishi shart. Quyida qoida, jarimalar va buni kundalik ishda qanday bajarish haqida.",
        sections: [
          {
            h: "Qoida qisqacha",
            p: [
              "Davlat soliq qo'mitasi ma'lumotiga ko'ra, tadbirkorlik subyektlari onlayn nazorat-kassa mashinalari (onlayn-NKM) va virtual kassalardan foydalanishi hamda xaridorga QR-kod va fiskal belgisi bo'lgan chek berishi shart.",
              "Bu talab naqd pulda ham, terminal orqali to'lovda ham bir xil amal qiladi.",
            ],
          },
          {
            h: "Onlayn to'lovlar va yetkazib berish",
            p: [
              "Elektron to'lov tashkilotlari yoki marketpleyslar orqali hisob-kitob qilinganda xaridorga elektron fiskal chek beriladi.",
              "Boshqa shaxs nomiga ro'yxatdan o'tgan terminaldan foydalanish taqiqlangan.",
            ],
          },
          {
            h: "Jarimalar",
            p: [
              "Kassasiz savdo qilish yoki chek bermaslik Soliq kodeksining 221-moddasiga ko'ra soliq huquqbuzarligi hisoblanadi.",
              "One.uz 2026-yil 3-yanvardagi xabarida shu moddaga tayanib quyidagi jarimalarni keltiradi:",
            ],
            list: [
              "5 mln so'm — kassa yoki to'lov terminalisiz savdo, chek bermaslik yoki terminal orqali to'lovni rad etish;",
              "7 mln so'm — ro'yxatdan o'tmagan kassa yoki terminal bilan savdo;",
              "20 mln so'm — texnik talablarga javob bermaydigan yoki nosoz kassa, boshqa shaxs nomidagi terminal.",
            ],
          },
          {
            h: "Mijoz chek olmasa nima bo'ladi",
            p: [
              "Xaridor chek berilmagani haqida Soliq mobil ilovasidagi «Налоговый партнер» bo'limi orqali shikoyat qilishi mumkin. Soliq qo'mitasi 2025-yilning dastlabki to'rt oyida bunday 33 mingga yaqin shikoyat kelib tushganini ma'lum qilgan.",
            ],
          },
          {
            h: "Octopos bilan qanday bajariladi",
            p: [
              "Octopos RestaurantPOS va MarketPOS savdo yopilganda fiskal chekni chiqaradi — qo'lda alohida kiritish shart emas. Fiskal chek Starter tarifidan boshlab mavjud.",
              "Onlayn do'kon va QR-menyu orqali kelgan buyurtmalar ham shu kassaga tushadi, shuning uchun chek savdo qayerdan kelganidan qat'i nazar bitta joyda chiqariladi.",
            ],
          },
        ],
      },
      ru: {
        title: "Фискальный чек: требования для ресторанов, кафе и магазинов (2026)",
        desc: "Чек с QR-кодом и фискальной отметкой на каждую продажу — и за наличные, и по карте. Онлайн-касса, штрафы, жалобы покупателей и как это выполнять с Octopos.",
        h1: "Фискальный чек: требования для ресторанов и магазинов",
        lead: "Каждый предприниматель, который продаёт населению, обязан работать через онлайн- или виртуальную кассу и выдавать покупателю фискальный чек с QR-кодом. Ниже — само правило, штрафы и как выполнять его в обычной работе.",
        sections: [
          {
            h: "Правило коротко",
            p: [
              "По данным Государственного налогового комитета, субъекты предпринимательства обязаны использовать онлайн-ККМ и виртуальные кассы и выдавать покупателям чек с QR-кодом и фискальной отметкой.",
              "Требование одинаково действует и при оплате наличными, и при оплате через терминал.",
            ],
          },
          {
            h: "Онлайн-оплата и доставка",
            p: [
              "При расчётах через электронные платёжные организации или маркетплейсы покупателю выдаётся электронный фискальный чек.",
              "Пользоваться терминалом, зарегистрированным на другое лицо, запрещено.",
            ],
          },
          {
            h: "Штрафы",
            p: [
              "Торговля без кассы или без выдачи чека — налоговое правонарушение по статье 221 Налогового кодекса.",
              "One.uz в сообщении от 3 января 2026 года со ссылкой на эту статью приводит такие штрафы:",
            ],
            list: [
              "5 млн сумов — торговля без кассы или платёжного терминала, невыдача чека или отказ в оплате через терминал;",
              "7 млн сумов — торговля с незарегистрированной кассой или терминалом;",
              "20 млн сумов — касса, не соответствующая техническим требованиям или неисправная, терминал на чужое имя.",
            ],
          },
          {
            h: "Если покупатель не получил чек",
            p: [
              "Покупатель может пожаловаться на невыдачу чека в разделе «Налоговый партнер» мобильного приложения Soliq. Налоговый комитет сообщал, что за первые четыре месяца 2025 года поступило около 33 тысяч таких жалоб.",
            ],
          },
          {
            h: "Как это выполняется в Octopos",
            p: [
              "Octopos RestaurantPOS и MarketPOS печатают фискальный чек при закрытии продажи — вводить его отдельно вручную не нужно. Фискальные чеки доступны с тарифа Starter.",
              "Заказы из интернет-магазина и QR-меню попадают в ту же кассу, поэтому чек выдаётся в одном месте, откуда бы ни пришла продажа.",
            ],
          },
        ],
      },
      en: {
        title: "Fiscal receipts: requirements for restaurants, cafés and shops in Uzbekistan (2026)",
        desc: "A receipt with a QR code and fiscal mark for every sale, cash or card. Online cash registers, fines, customer complaints and how to comply with Octopos.",
        h1: "Fiscal receipts: what restaurants and shops must do",
        lead: "Every business that sells to the public in Uzbekistan must use an online or virtual cash register and give the customer a fiscal receipt with a QR code. Here is the rule, the fines and how to meet it day to day.",
        sections: [
          {
            h: "The rule in short",
            p: [
              "According to the State Tax Committee, businesses must use online cash registers (online-KKM) or virtual cash registers and give customers a receipt with a QR code and a fiscal mark.",
              "This applies the same way to cash and to card-terminal payments.",
            ],
          },
          {
            h: "Online payments and delivery",
            p: [
              "When payment goes through an electronic payment organisation or a marketplace, the customer gets an electronic fiscal receipt.",
              "Using a terminal registered to someone else is prohibited.",
            ],
          },
          {
            h: "Fines",
            p: [
              "Selling without a cash register or without issuing a receipt is a tax offence under Article 221 of the Tax Code.",
              "One.uz, reporting on 3 January 2026 and citing that article, lists these fines:",
            ],
            list: [
              "5 million soums for selling without a cash register or payment terminal, not issuing a receipt, or refusing payment by terminal;",
              "7 million soums for selling with an unregistered cash register or terminal;",
              "20 million soums for a cash register that does not meet technical requirements or is faulty, or a terminal registered to someone else.",
            ],
          },
          {
            h: "If a customer gets no receipt",
            p: [
              "Customers can report a missing receipt in the «Налоговый партнер» (Tax partner) section of the Soliq mobile app. The Tax Committee said it received about 33,000 such complaints in the first four months of 2025.",
            ],
          },
          {
            h: "How Octopos handles it",
            p: [
              "Octopos RestaurantPOS and MarketPOS issue the fiscal receipt when a sale is closed, with no separate manual entry. Fiscal receipts are available from the Starter plan.",
              "Orders from the online store and the QR menu land in the same register, so the receipt is issued in one place wherever the sale came from.",
            ],
          },
        ],
      },
    },
  },
  {
    key: "taxes-2026",
    slugs: { uz: "restoran-soliqlari-2026", ru: "nalogi-dlya-restorana-2026", en: "restaurant-taxes-2026" },
    app: "dash",
    checked: "2026-11-12",
    sources: [
      { label: "PwC Worldwide Tax Summaries: Uzbekistan — Other taxes", url: "https://taxsummaries.pwc.com/republic-of-uzbekistan/corporate/other-taxes", date: "2026-08-27" },
      { label: "Gazeta.uz: simplified 6% VAT for public catering, retail and services", url: "https://www.gazeta.uz/en/2026/05/27/taxes/", date: "2026-05-27" },
      { label: "Gazeta.uz: VAT and income tax threshold for small businesses raised to 5 billion soums", url: "https://www.gazeta.uz/en/2026/05/29/busine/", date: "2026-05-29" },
    ],
    content: {
      uz: {
        title: "Restoran va kafelar uchun soliqlar 2026: QQS 12% yoki soddalashtirilgan 6%",
        desc: "2026-yildagi o'zgarishlar: umumiy QQS 12%, umumiy ovqatlanish, savdo va xizmatlar uchun ixtiyoriy 6% QQS rejimi va aylanma soliq chegarasi 5 mlrd so'mgacha oshgani.",
        h1: "Restoran va kafelar uchun soliqlar 2026",
        lead: "2026-yilda umumiy ovqatlanish korxonalari uchun ikki muhim o'zgarish kuchga kirdi: ixtiyoriy soddalashtirilgan 6% QQS rejimi va aylanmadan olinadigan soliqdan umumiy tizimga o'tish chegarasining oshishi.",
        sections: [
          {
            h: "Umumiy QQS stavkasi — 12%",
            p: ["PwC ma'lumotiga ko'ra, soliqqa tortiladigan aylanma uchun QQS stavkasi 12%. Xuddi shu stavka soliqqa tortiladigan importga ham qo'llanadi."],
          },
          {
            h: "Ixtiyoriy soddalashtirilgan rejim: 6% QQS",
            p: [
              "2026-yil 1-iyundan 2030-yil 1-yanvargacha asosiy faoliyati umumiy ovqatlanish, savdo yoki xizmat ko'rsatish bo'lgan korxonalar qonunda belgilangan shartlarga muvofiq soddalashtirilgan QQS rejimini tanlashi mumkin (PwC).",
            ],
            list: [
              "QQS stavkasi — 6%;",
              "kiruvchi QQS hisobga olinmaydi;",
              "foyda solig'i stavkasi — 0%, foyda solig'i deklaratsiyasi topshirilmaydi;",
              "xaridorlar bunday yetkazib beruvchidan olingan QQSni hisobga olish huquqini saqlaydi.",
            ],
          },
          {
            h: "Kim uchun qaysi biri foydaliroq",
            p: [
              "6% rejimda xaridlar bo'yicha to'langan QQS qaytarilmaydi. Shuning uchun QQS bilan ko'p xarid qiladigan korxona ikkala variantni o'z raqamlari bilan solishtirishi kerak: sotuv, QQS bilan xaridlar va foyda.",
              "Bu hisob-kitobni buxgalteringiz bilan qiling — qaror har bir korxonaning xarajat tuzilmasiga bog'liq.",
            ],
          },
          {
            h: "Aylanma soliq chegarasi — 5 mlrd so'm",
            p: [
              "Gazeta.uz xabariga ko'ra, 2026-yil 1-iyundan boshlab kichik biznesning QQS va foyda solig'iga o'tish chegarasi 1 mlrd so'mdan 5 mlrd so'mga oshirildi. Chegaradan past bo'lgan korxonalar aylanmadan olinadigan soliqni to'lashda davom etishi mumkin.",
            ],
          },
          {
            h: "Octopos raqamlarni qanday tayyorlaydi",
            p: [
              "Dash yalpi va sof savdo, sotilgan tovarlar tannarxi, mehnat haqi va operatsion xarajatlarni har kuni hisoblaydi — foyda va zarar, balans va aylanma qaydnoma hisobotlari tayyor turadi. Rejim tanlashda va buxgalter bilan ishlashda shu raqamlardan foydalanasiz.",
            ],
          },
        ],
      },
      ru: {
        title: "Налоги для ресторанов и кафе в 2026 году: НДС 12% или упрощённый 6%",
        desc: "Изменения 2026 года: общий НДС 12%, добровольный режим НДС 6% для общепита, торговли и услуг и порог для налога с оборота, поднятый до 5 млрд сумов.",
        h1: "Налоги для ресторанов и кафе в 2026 году",
        lead: "В 2026 году для общепита вступили в силу два важных изменения: добровольный упрощённый режим НДС 6% и повышение порога перехода с налога с оборота на общую систему.",
        sections: [
          {
            h: "Общая ставка НДС — 12%",
            p: ["По данным PwC, ставка НДС для облагаемого оборота — 12%. Та же ставка применяется к облагаемому импорту."],
          },
          {
            h: "Добровольный упрощённый режим: НДС 6%",
            p: [
              "С 1 июня 2026 года по 1 января 2030 года предприятия, основная деятельность которых — общепит, торговля или услуги, могут выбрать упрощённый режим НДС при соблюдении установленных законом условий (PwC).",
            ],
            list: [
              "ставка НДС — 6%;",
              "входящий НДС к зачёту не принимается;",
              "ставка налога на прибыль — 0%, декларация по налогу на прибыль не сдаётся;",
              "покупатели сохраняют право на зачёт НДС, выставленного таким поставщиком.",
            ],
          },
          {
            h: "Что выгоднее",
            p: [
              "В режиме 6% НДС, уплаченный при закупках, не возвращается. Поэтому предприятию, которое много закупает с НДС, стоит сравнить оба варианта на своих цифрах: продажи, закупки с НДС и прибыль.",
              "Делайте этот расчёт вместе с бухгалтером — решение зависит от структуры расходов конкретного предприятия.",
            ],
          },
          {
            h: "Порог для налога с оборота — 5 млрд сумов",
            p: [
              "По сообщению Gazeta.uz, с 1 июня 2026 года порог перехода малого бизнеса на НДС и налог на прибыль повышен с 1 млрд до 5 млрд сумов. Предприятия ниже порога могут продолжать платить налог с оборота.",
            ],
          },
          {
            h: "Как Octopos готовит цифры",
            p: [
              "Dash каждый день считает валовую и чистую выручку, себестоимость проданных товаров, оплату труда и операционные расходы — отчёты о прибылях и убытках, баланс и оборотно-сальдовая ведомость всегда готовы. С этими цифрами проще выбрать режим и работать с бухгалтером.",
            ],
          },
        ],
      },
      en: {
        title: "Restaurant and café taxes in Uzbekistan 2026: 12% VAT or the simplified 6%",
        desc: "What changed in 2026: standard VAT of 12%, an optional 6% VAT regime for catering, retail and services, and the turnover tax threshold raised to 5 billion soums.",
        h1: "Restaurant and café taxes in Uzbekistan, 2026",
        lead: "Two changes that matter to catering businesses took effect in 2026: an optional simplified 6% VAT regime, and a higher threshold for moving from turnover tax to the general tax system.",
        sections: [
          {
            h: "Standard VAT: 12%",
            p: ["According to PwC, the VAT rate for taxable turnover is 12%. The same rate applies to taxable imports."],
          },
          {
            h: "The optional simplified regime: 6% VAT",
            p: [
              "From 1 June 2026 to 1 January 2030, businesses whose main activity is catering, trade or services may opt for a simplified VAT regime, subject to the statutory conditions (PwC).",
            ],
            list: [
              "VAT rate of 6%;",
              "no input VAT credit;",
              "0% corporate income tax, with no CIT returns to file;",
              "buyers can still credit the VAT charged by such suppliers.",
            ],
          },
          {
            h: "Which one suits you",
            p: [
              "Under the 6% regime, VAT paid on purchases is not credited. A business that buys a lot with VAT should compare both options on its own numbers: sales, VAT-bearing purchases and profit.",
              "Do this with your accountant: the answer depends on each business's cost structure.",
            ],
          },
          {
            h: "Turnover tax threshold: 5 billion soums",
            p: [
              "Gazeta.uz reports that from 1 June 2026 the threshold at which small businesses move to VAT and corporate income tax rose from 1 billion to 5 billion soums. Businesses below it may keep paying turnover tax.",
            ],
          },
          {
            h: "How Octopos prepares the numbers",
            p: [
              "Dash works out gross and net sales, cost of goods sold, labour and operating expenses every day, so the profit and loss statement, balance sheet and trial balance are always ready. Use them to choose a regime and to work with your accountant.",
            ],
          },
        ],
      },
    },
  },
  {
    key: "pos-vs-cash-register",
    slugs: { uz: "pos-tizim-yoki-kassa-apparati", ru: "pos-sistema-ili-kassovyi-apparat", en: "pos-system-vs-cash-register" },
    app: "pos-restaurant",
    checked: "2026-11-13",
    // The fiscal rule is the same one the fiscal-receipt guide states, from the same sources.
    sources: [
      { label: "Davlat soliq qo'mitasi (gov.uz): «Покупателям должны выдавать чек с QR-кодом»", url: "https://gov.uz/ru/soliq/news/view/57873", date: "2025-05-29" },
      { label: "One.uz: «Tax Committee: Online cash register usage is mandatory!»", url: "https://one.uz/en/news/uzbekistan/29126-tax-committee-online-cash-register-usage-is-mandatory.html", date: "2026-01-03" },
    ],
    content: {
      uz: {
        title: "POS tizim yoki oddiy kassa apparati: restoran va do'kon uchun qaysi biri kerak",
        desc: "Oddiy kassa apparati faqat savdoni qayd etadi va chek chiqaradi. POS tizim buyurtma, oshxona, ombor va hisobotlarni bitta joyga yig'adi. Qachon qaysi biri yetarli va tanlashda nimani tekshirish kerak.",
        h1: "POS tizim yoki oddiy kassa apparati",
        lead: "Ikkalasi ham to'lovni qabul qiladi va fiskal chek chiqaradi. Farq — savdodan oldin va keyin nima bo'lishida: buyurtma oshxonaga qanday yetadi, mahsulot ombordan qanday chiqadi va egasi kun oxirida nimani ko'radi.",
        sections: [
          {
            h: "Ikkalasi uchun ham majburiy narsa",
            p: [
              "Davlat soliq qo'mitasi ma'lumotiga ko'ra, aholiga savdo qiladigan tadbirkor onlayn nazorat-kassa mashinasi (onlayn-NKM) yoki virtual kassadan foydalanishi va xaridorga QR-kod va fiskal belgili chek berishi shart — naqd pulda ham, karta orqali to'lovda ham.",
              "Demak, savol «kassa kerakmi» emas: fiskal chek har qanday holatda kerak. Savol — fiskal chekdan tashqari biznesga yana nima kerakligida.",
            ],
          },
          {
            h: "Oddiy kassa apparati nima qiladi",
            p: [
              "Summani qabul qiladi, fiskal chek chiqaradi va smena oxirida jami tushumni ko'rsatadi. Qaysi taom sotilgani, qaysi stolga xizmat qilingani yoki omborda nima qolgani unda ko'rinmaydi.",
            ],
          },
          {
            h: "POS tizim qo'shimcha nima beradi",
            list: [
              "Buyurtma stol, ofitsiant va kanal bo'yicha: zal, olib ketish, yetkazib berish, QR-menyu;",
              "buyurtma oshxona ekraniga yoki printeriga avtomatik boradi — qog'oz va qichqiriq kerak emas;",
              "har bir sotilgan taom retsept bo'yicha ombordan chiqariladi, qoldiq doim ko'rinib turadi;",
              "xodimlar uchun rollar: kassir, ofitsiant, menejer — kim nimani bekor qilgani va chegirma berganini ko'rish mumkin;",
              "taom, soat va to'lov turi bo'yicha hisobotlar — egasi restoranda bo'lmasa ham.",
            ],
            p: [],
          },
          {
            h: "Qachon oddiy kassa yetarli",
            p: [
              "Bitta sotuvchi, oz sonli tovar, stol xizmati va oshxona yo'q — masalan, kichik kiosk. Bunday joyda POS tizimning ko'p imkoniyatlari ishlatilmaydi.",
            ],
          },
          {
            h: "Qachon POS tizim kerak",
            list: [
              "stollarga xizmat ko'rsatasiz yoki oshxonaga buyurtma uzatasiz;",
              "yetkazib berish xizmatlari yoki onlayn buyurtmalar bilan ishlaysiz;",
              "smenada bir nechta xodim ishlaydi;",
              "mahsulot kamomadi yoki kassadagi farq muammo bo'lgan;",
              "ikkinchi filial ochishni rejalashtiryapsiz.",
            ],
            p: [],
          },
          {
            h: "Narxni qanday solishtirish kerak",
            p: [
              "Faqat oylik to'lovni solishtirmang. Bir oy davomida yo'qotishlarni ham yozib boring: bekor qilingan cheklar, kassadagi farq, hisobsiz chiqib ketgan mahsulot, adashgan buyurtmalar. Ko'pincha tizim shu yo'qotishlarning bir qismini qaytarib, o'z narxini qoplaydi — buni o'z raqamlaringizda tekshiring.",
            ],
          },
          {
            h: "Tanlashdan oldin tekshiring",
            list: [
              "fiskal modul bilan ishlaydimi — chek qo'lda alohida kiritilmasligi kerak;",
              "internet uzilsa savdo davom etadimi;",
              "mavjud printer, skaner va pul qutisi bilan ishlaydimi;",
              "yetkazib berish xizmatlari va onlayn to'lovlar ulanganmi;",
              "menyu va ma'lumotlarni Excel'ga chiqarib olish mumkinmi;",
              "qo'llab-quvvatlash qaysi tilda va qanchalik tez javob beradi.",
            ],
            p: [],
          },
          {
            h: "Octopos bilan",
            p: [
              "Octopos fiskal modul bilan ishlaydi: savdo yopilganda fiskal chek avtomatik chiqadi (Starter tarifidan). Restoranda o'rnatilgan Octopos Agent tufayli internet uzilganda ham kassa, printerlar va oshxona ekranlari ishlashda davom etadi va ulanish tiklanganda hammasi sinxronlanadi.",
              "Bepul tarifda kassani karta ma'lumotisiz sinab ko'rish mumkin.",
            ],
          },
        ],
      },
      ru: {
        title: "POS-система или обычный кассовый аппарат: что нужно ресторану и магазину",
        desc: "Обычный кассовый аппарат только проводит продажу и печатает чек. POS-система собирает заказы, кухню, склад и отчёты в одном месте. Когда чего достаточно и что проверить при выборе.",
        h1: "POS-система или обычный кассовый аппарат",
        lead: "Оба принимают оплату и печатают фискальный чек. Разница — в том, что происходит до и после продажи: как заказ попадает на кухню, как продукты списываются со склада и что владелец видит в конце дня.",
        sections: [
          {
            h: "Что обязательно в любом случае",
            p: [
              "По данным Государственного налогового комитета, предприниматель, который продаёт населению, обязан работать через онлайн-ККМ или виртуальную кассу и выдавать покупателю чек с QR-кодом и фискальной отметкой — и за наличные, и при оплате картой.",
              "Поэтому вопрос не в том, «нужна ли касса»: фискальный чек нужен всегда. Вопрос в том, что ещё, кроме чека, нужно вашему бизнесу.",
            ],
          },
          {
            h: "Что делает обычный кассовый аппарат",
            p: [
              "Принимает сумму, печатает фискальный чек и в конце смены показывает общую выручку. Какое блюдо продано, какой стол обслужен и что осталось на складе, в нём не видно.",
            ],
          },
          {
            h: "Что добавляет POS-система",
            list: [
              "заказы по столам, официантам и каналам: зал, с собой, доставка, QR-меню;",
              "заказ сам уходит на кухонный экран или принтер — без бумажек и криков;",
              "каждое проданное блюдо списывается со склада по рецепту, остатки всегда видны;",
              "роли для сотрудников: кассир, официант, менеджер — видно, кто что отменил и кто дал скидку;",
              "отчёты по блюдам, часам и способам оплаты — даже когда владельца нет на месте.",
            ],
            p: [],
          },
          {
            h: "Когда достаточно обычной кассы",
            p: [
              "Один продавец, немного товаров, нет обслуживания столов и кухни — например, небольшой киоск. Там большая часть возможностей POS-системы не пригодится.",
            ],
          },
          {
            h: "Когда нужна POS-система",
            list: [
              "вы обслуживаете столы или передаёте заказы на кухню;",
              "работаете со службами доставки или онлайн-заказами;",
              "в смене работает несколько сотрудников;",
              "были недостачи продуктов или расхождения в кассе;",
              "планируете второй филиал.",
            ],
            p: [],
          },
          {
            h: "Как сравнивать цену",
            p: [
              "Сравнивайте не только ежемесячный платёж. В течение месяца записывайте и потери: отменённые чеки, расхождения в кассе, продукты, ушедшие без учёта, потерянные заказы. Часто система окупается тем, что возвращает часть этих потерь — проверьте это на своих цифрах.",
            ],
          },
          {
            h: "Что проверить перед выбором",
            list: [
              "работает ли с фискальным модулем — чек не должен вводиться вручную отдельно;",
              "продолжаются ли продажи, если пропал интернет;",
              "работает ли с вашими принтерами, сканерами и денежным ящиком;",
              "подключены ли службы доставки и онлайн-оплата;",
              "можно ли выгрузить меню и данные в Excel;",
              "на каком языке поддержка и как быстро она отвечает.",
            ],
            p: [],
          },
          {
            h: "С Octopos",
            p: [
              "Octopos работает с фискальным модулем: при закрытии продажи фискальный чек выдаётся автоматически (с тарифа Starter). Благодаря Octopos Agent, установленному в ресторане, касса, принтеры и кухонные экраны продолжают работать без интернета, а когда связь возвращается, всё синхронизируется.",
              "На бесплатном тарифе кассу можно попробовать без банковской карты.",
            ],
          },
        ],
      },
      en: {
        title: "POS system vs cash register: what a restaurant or shop in Uzbekistan needs",
        desc: "A basic cash register records the sale and prints the receipt. A POS system brings orders, the kitchen, stock and reports together. When each is enough, and what to check before you choose.",
        h1: "POS system or a basic cash register?",
        lead: "Both take payment and issue a fiscal receipt. The difference is what happens before and after the sale: how the order reaches the kitchen, how ingredients leave the stockroom, and what the owner sees at the end of the day.",
        sections: [
          {
            h: "What you need either way",
            p: [
              "According to the State Tax Committee, a business selling to the public must use an online cash register (online-KKM) or a virtual cash register and give the customer a receipt with a QR code and fiscal mark, for cash and card payments alike.",
              "So the question isn't whether you need a register: a fiscal receipt is required regardless. It's what else your business needs beyond the receipt.",
            ],
          },
          {
            h: "What a basic cash register does",
            p: [
              "It takes the amount, prints the fiscal receipt and shows total takings at the end of the shift. It can't tell you which dish sold, which table was served, or what's left in stock.",
            ],
          },
          {
            h: "What a POS system adds",
            list: [
              "orders by table, waiter and channel: dine-in, takeaway, delivery, QR menu;",
              "orders go straight to the kitchen screen or printer, with no paper slips or shouting;",
              "every dish sold is deducted from stock by its recipe, so stock levels are always visible;",
              "staff roles (cashier, waiter, manager), so you can see who voided what and who gave a discount;",
              "reports by dish, hour and payment method, even when the owner isn't on site.",
            ],
            p: [],
          },
          {
            h: "When a basic register is enough",
            p: [
              "One seller, a short product list, no table service and no kitchen: a small kiosk, for example. Most of what a POS system does would go unused there.",
            ],
          },
          {
            h: "When you need a POS system",
            list: [
              "you serve tables or send orders to a kitchen;",
              "you work with delivery services or take online orders;",
              "several staff work each shift;",
              "you've had stock shortages or cash that didn't add up;",
              "you're planning a second branch.",
            ],
            p: [],
          },
          {
            h: "How to compare the price",
            p: [
              "Don't compare only the monthly fee. For a month, also write down what you lose: voided receipts, cash discrepancies, ingredients that left unrecorded, lost orders. A system often pays for itself by recovering part of those losses. Check that against your own numbers.",
            ],
          },
          {
            h: "What to check before you choose",
            list: [
              "it works with the fiscal module, so receipts aren't entered separately by hand;",
              "sales continue when the internet drops;",
              "it works with your printers, scanners and cash drawer;",
              "delivery services and online payments are connected;",
              "you can export the menu and your data to Excel;",
              "which languages support speaks, and how fast it answers.",
            ],
            p: [],
          },
          {
            h: "With Octopos",
            p: [
              "Octopos works with the fiscal module: the fiscal receipt is issued automatically when a sale closes (from the Starter plan). Octopos Agent runs in the restaurant, so tills, printers and kitchen screens keep working without the internet, and everything syncs when the connection returns.",
              "You can try the register on the free plan without a bank card.",
            ],
          },
        ],
      },
    },
  },
  {
    key: "multi-branch",
    slugs: { uz: "bir-nechta-filialni-boshqarish", ru: "upravlenie-neskolkimi-filialami", en: "managing-multiple-branches" },
    app: "dash",
    checked: "2026-11-13",
    sources: [],
    content: {
      uz: {
        title: "Bir nechta filialni qanday boshqarish kerak: restoran va kafe tarmoqlari uchun qo'llanma",
        desc: "Ikkinchi filial ochilganda menyu, narx, ombor va kassa nazorati tarqalib ketadi. Yagona menyu, filiallar orasida ko'chirish, smena hisobotlari va filiallarni bir xil ko'rsatkichlar bilan solishtirish.",
        h1: "Bir nechta filialni qanday boshqarish kerak",
        lead: "Bitta restoranni egasi o'zi ko'rib turadi. Ikkinchisi ochilganda bu imkonsiz bo'ladi: endi qaror ko'rgan narsangizga emas, raqamlarga tayanadi. Quyida — har bir filial bir xil ishlashi va siz hammasini bitta ekranda ko'rishingiz uchun nima qilish kerakligi.",
        sections: [
          {
            h: "Ikkinchi filial ochilganda nima buziladi",
            list: [
              "menyu va narxlar filiallarda asta-sekin farqlana boshlaydi;",
              "qaysi filialda qancha mahsulot borligi ko'rinmaydi, xaridlar takrorlanadi;",
              "kassa farqlari va bekor qilingan cheklar kech bilinadi;",
              "har bir filial hisobotni o'zicha yuboradi — solishtirib bo'lmaydi;",
              "egasi filiallar orasida yurib vaqt sarflaydi.",
            ],
            p: [],
          },
          {
            h: "Bitta menyu, mahalliy istisnolar",
            p: [
              "Menyu, retseptlar va narxlarni markazda bitta joyda saqlang va filiallarga tarqating. Filialga xos narsa (masalan, faqat bitta joydagi taom yoki yetkazib berish narxi) istisno sifatida belgilansin, alohida nusxa sifatida emas. Shunda retsept o'zgarsa, u hamma joyda o'zgaradi.",
            ],
          },
          {
            h: "Ombor: har bir filialning o'z ombori",
            p: [
              "Har bir filial o'z ombori bilan ishlasin, filiallar orasida mahsulot berilsa — u hujjat bilan ko'chirilsin. Hujjatsiz «qarzga berish» hisobni buzadi: bir filialda kamomad, boshqasida ortiqcha paydo bo'ladi.",
              "Markaziy oshxona yoki sex bo'lsa, tayyorlangan yarim tayyor mahsulotni partiya va yaroqlilik muddati bilan qayd eting.",
            ],
          },
          {
            h: "Kassa va xodimlar",
            p: [
              "Har bir filialda smena ochilishi va yopilishi bir xil tartibda bo'lsin. Smena yakunida naqd, karta, chegirma, qaytarish va bekor qilishlar bitta hisobotda ko'rinsin. Xodimlarga faqat o'z ishiga kerakli huquqlarni bering.",
            ],
          },
          {
            h: "Filiallarni bir xil ko'rsatkichlar bilan solishtiring",
            list: [
              "savdo va o'rtacha chek;",
              "mahsulot tannarxining savdodagi ulushi (food cost);",
              "chegirma, qaytarish va bekor qilishlar;",
              "inventarizatsiyadagi farq;",
              "mehnat haqi xarajatlari.",
            ],
            p: [
              "Bir filialda biror ko'rsatkich boshqalardan keskin farq qilsa — o'sha yerdan boshlang.",
            ],
          },
          {
            h: "Yangi filialni ishga tushirish tartibi",
            list: [
              "menyu va retseptlarni markazdan ulang;",
              "filial omborini boshlang'ich inventarizatsiya bilan oching;",
              "xodimlar va ularning rollarini kiriting;",
              "kassa, printer va oshxona ekranini ochilishdan oldin sinab ko'ring;",
              "birinchi haftada har kuni smena hisobotlarini ko'rib chiqing.",
            ],
            p: [],
          },
          {
            h: "Octopos bilan",
            p: [
              "Octopos Scale tarifida bir nechta filial markazdan boshqariladi: yangi filial asosiy hisobga ulanadi va Dash'da filiallar bir xil ko'rsatkichlar bilan solishtiriladi. Ombor, inventarizatsiya, omborlar orasida ko'chirish, partiyalar va yaroqlilik muddati Growth tarifidan mavjud.",
            ],
          },
        ],
      },
      ru: {
        title: "Как управлять несколькими филиалами: гид для сетей ресторанов и кафе",
        desc: "С открытием второго филиала меню, цены, склад и контроль кассы расползаются. Единое меню, перемещения между филиалами, отчёты по сменам и сравнение филиалов по одним показателям.",
        h1: "Как управлять несколькими филиалами",
        lead: "За одним рестораном владелец следит сам. Со вторым это уже невозможно: решения опираются не на то, что вы видите, а на цифры. Ниже — что сделать, чтобы каждый филиал работал одинаково, а вы видели всё на одном экране.",
        sections: [
          {
            h: "Что ломается со вторым филиалом",
            list: [
              "меню и цены в филиалах постепенно начинают расходиться;",
              "не видно, сколько продуктов в каком филиале, закупки дублируются;",
              "расхождения в кассе и отмены чеков всплывают поздно;",
              "каждый филиал присылает отчёт по-своему — сравнить нельзя;",
              "владелец тратит время на поездки между филиалами.",
            ],
            p: [],
          },
          {
            h: "Одно меню, местные исключения",
            p: [
              "Храните меню, рецепты и цены в одном месте и раздавайте их филиалам. То, что относится только к одному филиалу (например, блюдо только там или своя цена доставки), оформляйте как исключение, а не как отдельную копию. Тогда изменение рецепта сразу действует везде.",
            ],
          },
          {
            h: "Склад: у каждого филиала свой",
            p: [
              "Пусть каждый филиал работает со своим складом, а если продукты передаются между филиалами — оформляйте перемещение документом. Передача «в долг» без документа ломает учёт: в одном филиале появляется недостача, в другом — излишек.",
              "Если есть центральная кухня или цех, учитывайте полуфабрикаты партиями со сроком годности.",
            ],
          },
          {
            h: "Касса и сотрудники",
            p: [
              "Открытие и закрытие смены во всех филиалах — по одному порядку. В конце смены наличные, карты, скидки, возвраты и отмены видны в одном отчёте. Давайте сотрудникам только те права, которые нужны для их работы.",
            ],
          },
          {
            h: "Сравнивайте филиалы по одним показателям",
            list: [
              "выручка и средний чек;",
              "доля себестоимости продуктов в выручке (food cost);",
              "скидки, возвраты и отмены;",
              "расхождения при инвентаризации;",
              "расходы на оплату труда.",
            ],
            p: [
              "Если в одном филиале какой-то показатель резко отличается от остальных — начинайте с него.",
            ],
          },
          {
            h: "Порядок запуска нового филиала",
            list: [
              "подключите меню и рецепты из центра;",
              "откройте склад филиала стартовой инвентаризацией;",
              "заведите сотрудников и их роли;",
              "проверьте кассу, принтер и кухонный экран до открытия;",
              "первую неделю каждый день смотрите отчёты по сменам.",
            ],
            p: [],
          },
          {
            h: "С Octopos",
            p: [
              "На тарифе Scale в Octopos несколько филиалов управляются централизованно: новый филиал подключается к основному аккаунту, а в Dash филиалы сравниваются по одним показателям. Склад, инвентаризация, перемещения между складами, партии и сроки годности доступны с тарифа Growth.",
            ],
          },
        ],
      },
      en: {
        title: "How to manage multiple restaurant branches: a guide for restaurant and café chains",
        desc: "Open a second branch and menus, prices, stock and cash control start to drift. One menu, documented transfers between branches, shift reports, and comparing branches on the same measures.",
        h1: "How to manage multiple branches",
        lead: "With one restaurant, the owner sees everything. With a second, that stops working: decisions rest on numbers, not on what you see. Here is how to make every branch run the same way, with all of them on one screen.",
        sections: [
          {
            h: "What breaks with the second branch",
            list: [
              "menus and prices slowly drift apart between branches;",
              "you can't see how much stock each branch has, so purchases overlap;",
              "cash discrepancies and voided receipts surface late;",
              "each branch reports in its own way, so nothing can be compared;",
              "the owner spends the day travelling between branches.",
            ],
            p: [],
          },
          {
            h: "One menu, local exceptions",
            p: [
              "Keep menus, recipes and prices in one place and roll them out to branches. Anything specific to one branch (a dish only sold there, its own delivery price) should be an exception, not a separate copy. Then a recipe change applies everywhere at once.",
            ],
          },
          {
            h: "Stock: each branch has its own",
            p: [
              "Give every branch its own stockroom, and record any goods passed between branches as a transfer. Informal \"lending\" without a document breaks the books: one branch shows a shortage, the other a surplus.",
              "If you have a central kitchen, record prepared items in batches with expiry dates.",
            ],
          },
          {
            h: "Cash and staff",
            p: [
              "Open and close shifts the same way in every branch. At the end of a shift, cash, card, discounts, refunds and voids should be on one report. Give staff only the permissions their job needs.",
            ],
          },
          {
            h: "Compare branches on the same measures",
            list: [
              "sales and average check;",
              "food cost as a share of sales;",
              "discounts, refunds and voids;",
              "stock count variance;",
              "labour cost.",
            ],
            p: [
              "When one branch stands out from the others on any of these, start there.",
            ],
          },
          {
            h: "Opening a new branch, step by step",
            list: [
              "connect the menu and recipes from the centre;",
              "open the branch's stockroom with an opening stock count;",
              "add staff and their roles;",
              "test the till, printer and kitchen screen before opening day;",
              "for the first week, review the shift reports every day.",
            ],
            p: [],
          },
          {
            h: "With Octopos",
            p: [
              "On the Octopos Scale plan, several branches are managed centrally: a new branch connects to the main account, and Dash compares branches on the same measures. Stock, stock counts, transfers between stockrooms, batches and expiry dates are available from the Growth plan.",
            ],
          },
        ],
      },
    },
  },
  {
    key: "food-waste",
    slugs: { uz: "oziq-ovqat-isrofini-kamaytirish", ru: "kak-sokratit-pishchevye-otkhody", en: "reducing-food-waste" },
    app: "dash",
    checked: "2026-11-13",
    sources: [],
    content: {
      uz: {
        title: "Restoranda oziq-ovqat isrofini qanday kamaytirish mumkin: 7 amaliy qadam",
        desc: "Isrof qayerda bo'ladi, uni qanday o'lchash kerak va nima qilish kerak: hisobdan chiqarishni sabab bilan yozish, sarfga qarab xarid, FIFO va yaroqlilik muddati, porsiya nazorati, retsept va haqiqiy sarf o'rtasidagi farq.",
        h1: "Restoranda oziq-ovqat isrofini qanday kamaytirish mumkin",
        lead: "Tashlab yuborilgan har bir mahsulot — to'langan, lekin sotilmagan pul. Isrofni kamaytirishning birinchi qadami uni ko'rinadigan qilish: qancha, nima va nima sababdan yo'qolayotganini bilmasangiz, uni boshqarib bo'lmaydi.",
        sections: [
          {
            h: "Isrof qayerda bo'ladi",
            list: [
              "ortiqcha xarid — mahsulot ishlatilguncha buziladi;",
              "noto'g'ri saqlash va yaroqlilik muddati o'tib ketishi;",
              "kerakdan ko'p tayyorlab qo'yish;",
              "retseptdan katta porsiya;",
              "mehmon tarelkada qoldirgan ovqat;",
              "hisobsiz yo'qotishlar — xato yoki o'g'irlik.",
            ],
            p: [],
          },
          {
            h: "1. Avval o'lchang",
            p: [
              "Ikki hafta davomida har bir hisobdan chiqarishni sabab bilan yozing: buzildi, muddati o'tdi, tayyorlashda xato, qaytarildi. Shunda qaysi mahsulot va qaysi sabab eng ko'p pul olib ketayotgani ko'rinadi — kuchingizni o'sha yerga qarating.",
            ],
          },
          {
            h: "2. Sarfga qarab xarid qiling",
            p: [
              "Xaridni «ko'zda» emas, haqiqiy sarf bo'yicha qiling: retseptlar va sotuvdan har bir mahsulotning kunlik sarfini biling va har biri uchun minimal qoldiqni belgilang. Qoldiq shu chegaradan tushganda buyurtma bering.",
            ],
          },
          {
            h: "3. Birinchi kelgan — birinchi ketadi (FIFO)",
            p: [
              "Yangi kelgan mahsulotni eskisining orqasiga qo'ying. Har bir partiyaga kelgan sana va yaroqlilik muddatini yozing. Tayyorlangan yarim tayyor mahsulotga ham tayyorlangan vaqtini belgilang.",
            ],
          },
          {
            h: "4. Sotuvga qarab tayyorlang",
            p: [
              "Hafta kuni va soat bo'yicha sotuvni ko'rib, tayyorlash rejasini shunga moslang. Dushanba kuni juma kungidek tayyorlash — isrofning eng ko'p uchraydigan sabablaridan biri.",
            ],
          },
          {
            h: "5. Porsiyani nazorat qiling",
            p: [
              "Har bir taom uchun gramm bilan yozilgan retsept bo'lsin, oshxonada tarozi va o'lchov idishlari ishlatilsin. Porsiya tarelkada ko'p qolayotgan bo'lsa — porsiya hajmini yoki garnirni qayta ko'rib chiqing.",
            ],
          },
          {
            h: "6. Menyuni qayta ko'rib chiqing",
            p: [
              "Kam sotiladigan va faqat o'zi uchun alohida mahsulot talab qiladigan taomlar isrofni oshiradi. Bitta mahsulot bir nechta taomda ishlatilsa, uning qoldig'i kamroq buziladi.",
            ],
          },
          {
            h: "7. Retsept va haqiqiy sarfni solishtiring",
            p: [
              "Inventarizatsiyadan keyin haqiqiy sarfni retsept bo'yicha bo'lishi kerak bo'lgan sarf bilan solishtiring:",
            ],
            list: [
              "haqiqiy sarf = boshlang'ich qoldiq + xarid − yakuniy qoldiq;",
              "farq = haqiqiy sarf − retsept bo'yicha sarf.",
            ],
          },
          {
            h: "Farq nimani anglatadi",
            p: [
              "Farq katta bo'lsa, sababi odatda yozilmagan isrof, katta porsiya yoki hisobsiz chiqib ketgan mahsulot bo'ladi. Uni har inventarizatsiyada mahsulot bo'yicha kuzating.",
            ],
          },
          {
            h: "Octopos bilan",
            p: [
              "Octopos har bir sotilgan taomni retsept bo'yicha ombordan chiqaradi, hisobdan chiqarishlar sabab bilan har bir harakatda qayd etiladi. Partiyalar va yaroqlilik muddati kuzatiladi, inventarizatsiyadan keyin farq hisoboti qaysi mahsulot qancha kam chiqqanini ko'rsatadi, biror narsa tugayotganda Telegram'ga xabar keladi. Ombor Growth tarifidan mavjud.",
            ],
          },
        ],
      },
      ru: {
        title: "Как сократить пищевые отходы в ресторане: 7 практических шагов",
        desc: "Где появляются отходы, как их измерить и что делать: списания с причиной, закупка по расходу, FIFO и сроки годности, контроль порций, разница между расходом по рецепту и фактическим.",
        h1: "Как сократить пищевые отходы в ресторане",
        lead: "Каждый выброшенный продукт — это деньги, которые вы заплатили, но не получили обратно. Первый шаг к сокращению отходов — сделать их видимыми: пока вы не знаете, что, сколько и почему теряется, управлять этим нельзя.",
        sections: [
          {
            h: "Где появляются отходы",
            list: [
              "лишние закупки — продукт портится раньше, чем его используют;",
              "неправильное хранение и истёкший срок годности;",
              "заготовки сверх нужного;",
              "порции больше, чем по рецепту;",
              "еда, оставленная гостем на тарелке;",
              "неучтённые потери — ошибки или воровство.",
            ],
            p: [],
          },
          {
            h: "1. Сначала измерьте",
            p: [
              "Две недели записывайте каждое списание с причиной: испортилось, истёк срок, ошибка при приготовлении, возврат. Так станет видно, какой продукт и какая причина забирают больше всего денег — туда и направляйте усилия.",
            ],
          },
          {
            h: "2. Закупайте по расходу",
            p: [
              "Закупайте не «на глаз», а по фактическому расходу: по рецептам и продажам знайте дневной расход каждого продукта и задайте для каждого минимальный остаток. Когда остаток опускается ниже — заказывайте.",
            ],
          },
          {
            h: "3. Первым пришёл — первым ушёл (FIFO)",
            p: [
              "Новый товар ставьте за старым. Для каждой партии записывайте дату поступления и срок годности. На заготовках тоже отмечайте время приготовления.",
            ],
          },
          {
            h: "4. Готовьте под продажи",
            p: [
              "Смотрите продажи по дням недели и часам и планируйте заготовки под них. Готовить в понедельник столько же, сколько в пятницу, — одна из самых частых причин отходов.",
            ],
          },
          {
            h: "5. Контролируйте порции",
            p: [
              "Для каждого блюда нужна техкарта в граммах, а на кухне — весы и мерная посуда. Если на тарелках часто остаётся еда — пересмотрите размер порции или гарнир.",
            ],
          },
          {
            h: "6. Пересмотрите меню",
            p: [
              "Блюда, которые продаются редко и требуют отдельного продукта только для себя, увеличивают отходы. Когда один продукт идёт в несколько блюд, его остатки портятся реже.",
            ],
          },
          {
            h: "7. Сравнивайте расход по рецепту с фактическим",
            p: [
              "После инвентаризации сравните фактический расход с тем, каким он должен быть по рецептам:",
            ],
            list: [
              "фактический расход = начальный остаток + закупки − конечный остаток;",
              "расхождение = фактический расход − расход по рецептам.",
            ],
          },
          {
            h: "Что означает расхождение",
            p: [
              "Если расхождение большое, причина обычно в незаписанных отходах, увеличенных порциях или продуктах, ушедших без учёта. Отслеживайте его по каждому продукту на каждой инвентаризации.",
            ],
          },
          {
            h: "С Octopos",
            p: [
              "Octopos списывает каждое проданное блюдо со склада по рецепту, а списания с причиной фиксируются в движениях товара. Партии и сроки годности отслеживаются, после инвентаризации отчёт о расхождениях показывает, какого продукта и сколько не хватает, а когда что-то заканчивается, приходит уведомление в Telegram. Склад доступен с тарифа Growth.",
            ],
          },
        ],
      },
      en: {
        title: "How to reduce food waste in a restaurant: 7 practical steps",
        desc: "Where waste happens, how to measure it and what to do: write-offs with a reason, buying to usage, FIFO and expiry dates, portion control, and the gap between recipe usage and actual usage.",
        h1: "How to reduce food waste in a restaurant",
        lead: "Every ingredient thrown away is money you paid and never got back. The first step to cutting waste is making it visible: until you know what is lost, how much and why, you can't manage it.",
        sections: [
          {
            h: "Where waste happens",
            list: [
              "over-buying, so produce spoils before it's used;",
              "poor storage and expired stock;",
              "preparing more than you need;",
              "portions bigger than the recipe;",
              "food guests leave on the plate;",
              "unrecorded losses: mistakes or theft.",
            ],
            p: [],
          },
          {
            h: "1. Measure first",
            p: [
              "For two weeks, record every write-off with a reason: spoiled, expired, prep mistake, returned. You'll see which ingredient and which reason cost the most, and that's where to start.",
            ],
          },
          {
            h: "2. Buy to usage",
            p: [
              "Order from actual usage, not by eye: from recipes and sales, know each ingredient's daily usage and set a minimum level for each. Reorder when stock drops below it.",
            ],
          },
          {
            h: "3. First in, first out (FIFO)",
            p: [
              "Put new deliveries behind older stock. Record the delivery date and expiry date for every batch, and label prepared items with the time they were made.",
            ],
          },
          {
            h: "4. Prep to your sales",
            p: [
              "Look at sales by day of week and hour, and plan prep around them. Preparing as much on Monday as on Friday is one of the most common causes of waste.",
            ],
          },
          {
            h: "5. Control portions",
            p: [
              "Every dish needs a recipe card in grams, and the kitchen needs scales and measuring tools. If a lot comes back on plates, rethink the portion size or the side.",
            ],
          },
          {
            h: "6. Review the menu",
            p: [
              "Dishes that sell rarely and need an ingredient used nowhere else drive waste up. When one ingredient goes into several dishes, its leftovers spoil less often.",
            ],
          },
          {
            h: "7. Compare recipe usage with actual usage",
            p: [
              "After a stock count, compare what you actually used with what the recipes say you should have used:",
            ],
            list: [
              "actual usage = opening stock + purchases − closing stock;",
              "variance = actual usage − recipe usage.",
            ],
          },
          {
            h: "What the variance tells you",
            p: [
              "A large variance usually means unrecorded waste, oversized portions or stock leaving unrecorded. Track it per ingredient at every stock count.",
            ],
          },
          {
            h: "With Octopos",
            p: [
              "Octopos deducts every dish sold from stock by its recipe, and write-offs are recorded with a reason in the stock movements. Batches and expiry dates are tracked; after a stock count, the variance report shows which ingredient came up short and by how much; and you get a Telegram alert when something is running low. Stock is available from the Growth plan.",
            ],
          },
        ],
      },
    },
  },
];
