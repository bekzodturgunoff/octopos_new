/**
 * Solution pages (17 topics × uz/ru/en/ko). The first 14 carry the previous
 * octopos.uz's text word for word, so the indexed pages keep their content and
 * URLs (generated once from the old landingpage repo). The last three
 * (store-pos, cash-register-software, restaurant-software) were added for
 * searches the old site had no page for: "do'kon uchun dastur", "kassa
 * dasturi", "программа для магазина", "кассовая программа", "программа для
 * ресторана". Layout and styling are the current site's (SolutionPage.astro).
 *
 * URLs: uz /yechimlar/<slug>/ (the old /uz/ prefix 301s here), ru
 * /ru/resheniya/<slug>/, en and ko /<lang>/solutions/<slug>/ — exactly the
 * old ones. Turkish had no solution pages.
 */
export const SOL_LANGS = ["uz", "ru", "en", "ko"] as const;
export type SolLang = (typeof SOL_LANGS)[number];

export const SOL_BASE: Record<SolLang, string> = {
  uz: "/yechimlar",
  ru: "/ru/resheniya",
  en: "/en/solutions",
  ko: "/ko/solutions",
};

export interface SolCard { t: string; d: string }
export interface SolContent {
  title: string;
  desc: string;
  name: string;
  h1: string;
  lead: string;
  probH: string;
  prob: SolCard[];
  featH: string;
  featP: string;
  feat: SolCard[];
  stepsH: string;
  steps: SolCard[];
  faq: { q: string; a: string }[];
  /** Closing call to action heading. */
  ctaH: string;
}
export interface Solution {
  key: string;
  /** Related app (screenshot + link). */
  app: string;
  /** Hero: the app's screen rebuilt for this business (PosHero preset) instead of its screenshot. */
  mock?: "pharmacy";
  /** When the page's facts were last checked (ISO date); SOL_CHECKED when not set. */
  checked?: string;
  slugs: Record<SolLang, string>;
  content: Record<SolLang, SolContent>;
}

/**
 * The 30-day free trial runs until the end of 2026. Builds after that date drop
 * the trial wording (the site must be rebuilt/deployed after 1 Jan 2027 for it
 * to disappear). Use `sol.content` through `solContent()`.
 */
export const TRIAL_END = new Date("2027-01-01T00:00:00+05:00");
const AFTER_TRIAL: [string, string][] = [
  ["Ha, 30 kun bepul sinov mavjud.", "Ha, bepul tarif bor."],
  ["Да, 30 дней бесплатно.", "Да, есть бесплатный тариф."],
  ["Yes, 30-day free trial available.", "Yes, there is a free plan."],
  ["네, 30일 무료 체험이 가능합니다.", "네, 무료 요금제가 있습니다."],
  [" 30 kun bepul.", ""],
  [" Первый месяц бесплатно.", ""],
  [" 30 days free.", ""],
  [" 30일 무료.", ""],
];
const dropTrial = (t: string): string => AFTER_TRIAL.reduce((s, [a, b]) => s.replaceAll(a, b), t);
export function solContent(sol: Solution, l: SolLang, now: Date = new Date()): SolContent {
  const c = sol.content[l];
  if (now < TRIAL_END) return c;
  return JSON.parse(dropTrial(JSON.stringify(c)));
}

/** When the solution pages' facts (prices, features) were last checked against the apps and the API. */
export const SOL_CHECKED = "2026-12-07";

export const solPath = (s: Solution, l: SolLang): string => `${SOL_BASE[l]}/${s.slugs[l]}/`;
export const hubPath = (l: SolLang): string => `${SOL_BASE[l]}/`;

/** Breadcrumb labels the old pages used. */
export const SOL_CRUMBS: Record<SolLang, { home: string; hub: string }> = {
  "uz": {
    "home": "Bosh sahifa",
    "hub": "Yechimlar"
  },
  "ru": {
    "home": "Главная",
    "hub": "Решения"
  },
  "en": {
    "home": "Home",
    "hub": "Solutions"
  },
  "ko": {
    "home": "홈",
    "hub": "솔루션"
  }
};

export const SOLUTIONS: Solution[] = [
 {
  "key": "pos-system",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "pos-tizim",
   "ru": "pos-sistema",
   "en": "pos-system",
   "ko": "pos-system"
  },
  "content": {
   "uz": {
    "title": "POS tizim — Kassa va zalni bir qarashda boshqaring",
    "desc": "Restoran uchun POS tizimi: vizual zal rejasi, stol boshqaruvi va tezkor buyurtma olish — bir necha bosish bilan. iOS, Android va veb.",
    "name": "POS tizimi",
    "h1": "POS tizim — kassa va zalni bir qarashda boshqaring",
    "lead": "Rang bilan belgilangan stol holatlari, bir necha bosish bilan buyurtma olish va sabab kuzatuvi — bitta planshetda.",
    "probH": "Nima uchun POS tizim kerak?",
    "prob": [
     {
      "t": "Sekin xizmat",
      "d": "Ofitsiantlar stoldan stolga yurib, vaqt yo'qotadi. Buyurtma olish uzoq davom etadi."
     },
     {
      "t": "Xatolar",
      "d": "Qo'lda kiritilgan buyurtmalar noto'g'ri bo'lishi mumkin — stol, miqdor yoki tarkibda."
     },
     {
      "t": "Nazorat yo'q",
      "d": "Qaysi stol band, qaysi biri bo'sh — aniq ko'rinmaydi. Zal boshqarish qiyin."
     }
    ],
    "featH": "Octopos POS nima qiladi?",
    "featP": "Vizual zal rejasi, stol boshqaruvi va tezkor buyurtma olish — bitta ilovada.",
    "feat": [
     {
      "t": "Jonli zal rejasi",
      "d": "Yashil — bo'sh, sariq — bron qilingan, qizil — band. Butun zal bir qarashda ko'rinadi."
     },
     {
      "t": "Zal, olib ketish va yetkazish",
      "d": "Buyurtma turini tanlab, kerakli yo'nalishga yuboring — hammasi avtomatik."
     },
     {
      "t": "Sabab kodi bilan bo'lish",
      "d": "Hisobni ajratish, bekor qilish yoki compliment — har bir harakat sababi bilan qayd etiladi."
     },
     {
      "t": "Naqd, karta va keyin to'lash",
      "d": "Barcha to'lov turlari qo'llab-quvvatlanadi — Click, Payme va boshqalar."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Zal rejasini chizing",
      "d": "Stol joylashuvini belgilang."
     },
     {
      "t": "Menyuni kiriting",
      "d": "Taomlar, narxlar va tarkibni kiriting."
     },
     {
      "t": "Jamoa ishni boshlasin",
      "d": "Ofitsiantlar darhol buyurtma qabul qila boshlaydi."
     }
    ],
    "faq": [
     {
      "q": "POS tizimi nima qiladi?",
      "a": "Buyurtma qabul qilish, to'lovni qayta ishlash, chek chiqarish va savdolarni qayd etish."
     },
     {
      "q": "Qurilmalar bilan ishlaydimi?",
      "a": "Ha, termoprinter, skaner va naqd pul qutisi bilan to'liq integratsiya."
     },
     {
      "q": "Offline rejimda ishlaydimi?",
      "a": "Ha, internet yo'qolganida ham buyurtma qabul qilish va to'lov qayta ishlash mumkin."
     }
    ],
    "ctaH": "POS tizimini sinab ko'ring"
   },
   "ru": {
    "title": "POS-система — Управляйте кассой и залом",
    "desc": "POS-система для ресторана: визуальный план зала, управление столами и быстрый приём заказов — в несколько касаний. iOS, Android и веб.",
    "name": "POS система",
    "h1": "POS-система — управляйте кассой и залом",
    "lead": "Цветовая маркировка столов, быстрый приём заказов и отслеживание причин — на одном планшете.",
    "probH": "Зачем нужна POS-система?",
    "prob": [
     {
      "t": "Медленный сервис",
      "d": "Официанты ходят от стола к столу, теряя время. Приём заказов затягивается."
     },
     {
      "t": "Ошибки",
      "d": "Ручной ввод заказов приводит к ошибкам в количестве, цене или составе."
     },
     {
      "t": "Нет контроля",
      "d": "Какой стол занят, какой свободен — непонятно. Управление залом затруднено."
     }
    ],
    "featH": "Что делает POS Octopos?",
    "featP": "Визуальный план зала, управление столами и быстрый приём заказов — в одном приложении.",
    "feat": [
     {
      "t": "Живой план зала",
      "d": "Зелёный — свободен, жёлтый — забронирован, красный — занят. Весь зал одним взглядом."
     },
     {
      "t": "Зал, доставка и навынос",
      "d": "Выберите тип заказа — и он автоматически направится в нужное место."
     },
     {
      "t": "Разделение счёта с причинами",
      "d": "Разделяйте, отменяйте и компенсируйте — каждый действием с причиной."
     },
     {
      "t": "Наличные, карта и отложенный платеж",
      "d": "Все виды оплаты — Click, Payme и другие."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Спроектируйте зал",
      "d": "Определите расположение столов."
     },
     {
      "t": "Внесите меню",
      "d": "Блюда, цены и состав — вводите один раз."
     },
     {
      "t": "Команда начнёт работу",
      "d": "Официанты сразу начнут принимать заказы."
     }
    ],
    "faq": [
     {
      "q": "Что делает POS-система?",
      "a": "Приём заказов, обработка оплат, печать чеков и фиксация продаж."
     },
     {
      "q": "Работает ли с оборудованием?",
      "a": "Да, полная интеграция с термопринтерами, сканерами и кассовыми ящиками."
     },
     {
      "q": "Работает ли в оффлайне?",
      "a": "Да, даже без интернета можно принимать заказы и обрабатывать оплаты."
     }
    ],
    "ctaH": "Попробуйте POS-систему"
   },
   "en": {
    "title": "POS System — Manage your register and floor plan",
    "desc": "POS system for restaurants: visual floor plan, table management and fast order taking — in a few taps. iOS, Android and web.",
    "name": "POS System",
    "h1": "POS System — manage your register and floor plan",
    "lead": "Color-coded table status, quick order taking and reason tracking — on one tablet.",
    "probH": "Why do you need a POS system?",
    "prob": [
     {
      "t": "Slow service",
      "d": "Waiters walk from table to table, wasting time. Order taking takes too long."
     },
     {
      "t": "Errors",
      "d": "Manually entered orders can be wrong — table, quantity or ingredients."
     },
     {
      "t": "No visibility",
      "d": "Which table is occupied, which is free — not clearly visible. Floor management is difficult."
     }
    ],
    "featH": "What does Octopos POS do?",
    "featP": "Visual floor plan, table management and fast order taking — in one app.",
    "feat": [
     {
      "t": "Live floor plan",
      "d": "Green — free, yellow — reserved, red — occupied. The entire floor is visible at a glance."
     },
     {
      "t": "Dine-in, delivery and takeaway",
      "d": "Select the order type and send it to the right route — everything is automated."
     },
     {
      "t": "Bill splitting with reasons",
      "d": "Split the bill, cancel or comp — every action is recorded with a reason."
     },
     {
      "t": "Cash, card and deferred payment",
      "d": "All payment types are supported — Click, Payme and more."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Design your floor",
      "d": "Define table layouts and positions."
     },
     {
      "t": "Add your menu",
      "d": "Enter dishes, prices and ingredients."
     },
     {
      "t": "Team starts working",
      "d": "Waiters start taking orders immediately."
     }
    ],
    "faq": [
     {
      "q": "What does the POS system do?",
      "a": "Takes orders, processes payments, prints receipts and tracks sales."
     },
     {
      "q": "Does it work with hardware?",
      "a": "Yes, full integration with thermal printers, scanners and cash drawers."
     },
     {
      "q": "Does it work offline?",
      "a": "Yes, you can take orders and process payments even without internet."
     }
    ],
    "ctaH": "Try the POS system"
   },
   "ko": {
    "title": "POS 시스템 — 매장과 좌석을 한눈에 관리",
    "desc": "레스토랑용 POS 시스템: 시각적 매장 도면, 좌석 관리와 빠른 주문 접수 — 몇 번의 탭으로. iOS, Android 및 웹.",
    "name": "POS 시스템",
    "h1": "POS 시스템 — 매장과 좌석을 한눈에 관리하세요",
    "lead": "색상으로 구분된 좌석 상태, 빠른 주문 접수와 사유 추적 — 하나의 태블릿에서.",
    "probH": "POS 시스템이 필요한 이유",
    "prob": [
     {
      "t": "느린 서비스",
      "d": "웨이터가 테이블을 돌아다니며 시간을 낭비합니다. 주문 접수가 너무 오래 걸립니다."
     },
     {
      "t": "오류",
      "d": "수동으로 입력한 주문은 테이블, 수량 또는 재료에서 잘못될 수 있습니다."
     },
     {
      "t": "시야 부족",
      "d": "어떤 좌석이 점유되어 있고 어떤 좌석이 비어 있는지 명확하게 보이지 않습니다. 매장 관리가 어렵습니다."
     }
    ],
    "featH": "Octopos POS는 무엇을 하나요",
    "featP": "시각적 매장 도면, 좌석 관리와 빠른 주문 접수 — 하나의 앱에서.",
    "feat": [
     {
      "t": "실시간 매장 도면",
      "d": "초록색 — 비어 있음, 노란색 — 예약됨, 빨간색 — 점유됨. 전체 매장이 한눈에 보입니다."
     },
     {
      "t": "매장, 배달 및 포장",
      "d": "주문 유형을 선택하고 올바른 경로로 전송합니다 — 모든 것이 자동화됩니다."
     },
     {
      "t": "사유별 계산서 분할",
      "d": "계산서를 분할하거나 취소하거나 제공합니다 — 모든 작업은 사유와 함께 기록됩니다."
     },
     {
      "t": "현금, 카드 및 지연 결제",
      "d": "모든 결제 유형이 지원됩니다 — Click, Payme 등."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "매장 도면 설계",
      "d": "좌석 배치와 위치를 설정합니다."
     },
     {
      "t": "메뉴 등록",
      "d": "요리, 가격 및 재료를 입력합니다."
     },
     {
      "t": "팀이 작업 시작",
      "d": "웨이터가 즉시 주문을 접수하기 시작합니다."
     }
    ],
    "faq": [
     {
      "q": "POS 시스템은 무엇을 하나요?",
      "a": "주문 접수, 결제 처리, 영수증 출력 및 매출 추적을 합니다."
     },
     {
      "q": "하드웨어와 연동되나요?",
      "a": "네, 열 프린터, 스캐너 및 금고와 완전히 연동됩니다."
     },
     {
      "q": "오프라인에서 작동하나요?",
      "a": "네, 인터넷 없이도 주문을 접수하고 결제를 처리할 수 있습니다."
     }
    ],
    "ctaH": "POS 시스템을 체험하세요"
   }
  }
 },
 {
  "key": "kitchen-display",
  "app": "kitchen",
  "slugs": {
   "uz": "oshxona-ekrani",
   "ru": "kuhonniy-ekran",
   "en": "kitchen-display",
   "ko": "kitchen-display"
  },
  "content": {
   "uz": {
    "title": "Oshxona ekrani — Buyurtmalarni tezda yetkazing",
    "desc": "Oshxona displey tizimi bilan buyurtmalarni stansiyalar bo'yicha avtomatik yo'naltiring. Taymerlar, ovozli signal va real vaqt holati — bitta ekranda.",
    "name": "Oshxona ekrani",
    "h1": "Oshxona displey tizimi — buyurtmalarni tezda yetkazing",
    "lead": "Buyurtmalar berilishi bilan kerakli stansiyaga avtomatik yo'naltiriladi. Oshpazlar tiketlarni yangidan tayyorgacha olib boradi — taymerlar va ovozli signal bilan.",
    "probH": "Nima uchun oshxona ekrani kerak?",
    "prob": [
     {
      "t": "Qo'lda yozish xatolari",
      "d": "Oshpazlar qo'lda yozilgan tiketlarni o'qiy olmaydi yoki chalkashtirib tushunadi. Natijada noto'g'ri taomlar tayyorlanadi."
     },
     {
      "t": "Kechikishlar",
      "d": "Tiketlar yo'qoladi yoki kechikadi. Mehmonlar uzoq kutadi va xizmat sifati pasayadi."
     },
     {
      "t": "Nazorat yo'q",
      "d": "Qaysi buyurtma tayyor, qaysi biri jarayonda — bunisi aniq ko'rinmaydi. Zal va oshxona o'rtasidachalkashlik bo'ladi."
     }
    ],
    "featH": "Octopos oshxona displeyi nima qiladi?",
    "featP": "Har bir buyurtma avtomatik ravishda to'g'ri stansiyaga yo'naltiriladi — grilga, salatga yoki barga.",
    "feat": [
     {
      "t": "Aqlli stansiya yo'naltirish",
      "d": "Elementlar sozlamalaringizga ko'ra avtomatik ravishda to'g'ri tayyorlash stansiyasiga yuboriladi. Har bir stansiya faqat o'z tiketlarini ko'radi."
     },
     {
      "t": "Tayyorlash taymerlari",
      "d": "O'rnatilgan taymerlar har bir buyurtmaning qancha vaqt kutayotganini kuzatadi. Kechikishlar darhol ko'rinadi."
     },
     {
      "t": "Ovozli ogohlantirishlar",
      "d": "Yangi buyurtmalar kelganda ovozli signal xodimlarni xabardor qiladi — ekranga qaramasdan ham bilishadi."
     },
     {
      "t": "Katta ekran uchun optimal",
      "d": "Kontrastli ko'rinish — hatto shovqinli oshxonada ham hammasi aniq ko'rinadi. Kunduzgi va tungi mavzu mavjud."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Stansiyalarni belgilang",
      "d": "Gril, salat, bar — har bir stansiya uchun ajratiladi."
     },
     {
      "t": "Planshetni o'rnating",
      "d": "Har qanday planshet yoki katta ekranda ishlaydi."
     },
     {
      "t": "Buyurtmalarni kuzating",
      "d": "Yangi buyurtmalar avtomatik paydo bo'ladi."
     }
    ],
    "faq": [
     {
      "q": "Oshxona displey nima uchun kerak?",
      "a": "Buyurtmalar stansiyalar bo'yicha avtomatik ajratiladi — oshpazlar navbat kutmaydi va xatoliklar kamayadi."
     },
     {
      "q": "Qaysi qurilmalarda ishlaydi?",
      "a": "Har qanday planshet yoki televizor — iOS, Android yoki veb-brauzer orqali."
     },
     {
      "q": "Boshqa tizimlar bilan bog'lanadimi?",
      "a": "Ha, Octopos POS tizimi bilan to'liq integratsiyalashgan."
     }
    ],
    "ctaH": "Oshxonangizni zamonaviylashtiring"
   },
   "ru": {
    "title": "Кухонный экран — Доставляйте заказы быстро",
    "desc": "Кухонный экран Octopos: автоматическая маршрутизация заказов по станциям, таймеры, звуковые сигналы и статус в реальном времени — всё на одном дисплее.",
    "name": "Кухонный экран",
    "h1": "Кухонный экран — доставляйте заказы быстро",
    "lead": "Заказы автоматически направляются на нужную станцию при поступлении. Повара ведут тикеты от начала до готовности — с таймерами и звуковыми сигналами.",
    "probH": "Зачем нужен кухонный экран?",
    "prob": [
     {
      "t": "Ошибки ручного ввода",
      "d": "Повара неправильно читают или понимают рукописные тикеты. В результате готовятся неправильные блюда."
     },
     {
      "t": "Задержки",
      "d": "Тикеты теряются или задерживаются. Гости ждут долго, и качество сервиса падает."
     },
     {
      "t": "Нет контроля",
      "d": "Какой заказ готов, какой в работе — непонятно. Между залом и кухней возникает хаос."
     }
    ],
    "featH": "Что делает кухонный экран Octopos?",
    "featP": "Каждый заказ автоматически направляется на нужную станцию — на гриль, в салаты или на бар.",
    "feat": [
     {
      "t": "Умная маршрутизация по станциям",
      "d": "Позиции автоматически отправляются на нужную станцию по вашим настройкам. Каждая станция видит только свои тикеты."
     },
     {
      "t": "Таймеры приготовления",
      "d": "Встроенные таймеры показывают, сколько ждёт каждый заказ. Задержки видны сразу."
     },
     {
      "t": "Звуковые оповещения",
      "d": "О новых заказах сотрудники узнают по звуку — даже не глядя на экран."
     },
     {
      "t": "Оптимизирован для большого экрана",
      "d": "Контрастный интерфейс — всё видно даже в шумной кухне. Светлая и тёмная темы."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Определите станции",
      "d": "Гриль, салаты, бар — каждая станция выделяется отдельно."
     },
     {
      "t": "Установите планшет",
      "d": "Работает на любом планшете или большом экране."
     },
     {
      "t": "Наблюдайте за заказами",
      "d": "Новые заказы появляются автоматически."
     }
    ],
    "faq": [
     {
      "q": "Зачем нужен кухонный экран?",
      "a": "Заказы автоматически распределяются по станциям — повара не ждут очереди иошибки."
     },
     {
      "q": "На каких устройствах работает?",
      "a": "Любой планшет или телевизор — iOS, Android или веб-браузер."
     },
     {
      "q": "Интегрируется с другими системами?",
      "a": "Да, полностью интегрирован с POS-системой Octopos."
     }
    ],
    "ctaH": "Модернизируйте кухню"
   },
   "en": {
    "title": "Kitchen Display — Deliver orders quickly",
    "desc": "Kitchen display system: auto-route orders by station, timers, audio alerts and real-time status — all on one screen.",
    "name": "Kitchen Display",
    "h1": "Kitchen Display — deliver orders quickly",
    "lead": "Auto-route orders by station, timers, audio alerts and real-time status — all on one screen.",
    "probH": "Why kitchens need a display",
    "prob": [
     {
      "t": "Paper tickets get lost",
      "d": "Paper tickets pile up, get misplaced or become unreadable — orders are delayed."
     },
     {
      "t": "No order prioritization",
      "d": "Without visibility, urgent orders wait behind regular ones — customers get frustrated."
     },
     {
      "t": "Kitchen bottlenecks",
      "d": "No real-time overview means bottlenecks go unnoticed until it's too late."
     }
    ],
    "featH": "Built for kitchen speed",
    "featP": "Every feature designed to keep your kitchen moving fast and accurate.",
    "feat": [
     {
      "t": "Auto station routing",
      "d": "Orders are automatically sent to the correct prep station — no manual sorting needed."
     },
     {
      "t": "Visual timers",
      "d": "Color-coded timers show how long each order has been waiting — catch delays early."
     },
     {
      "t": "Order priority",
      "d": "Highlight VIP or rush orders so the kitchen knows what to prepare first."
     },
     {
      "t": "Real-time status",
      "d": "See order status from anywhere — management and front-of-house stay in the loop."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Install a screen",
      "d": "Set up a tablet or monitor in your kitchen — no special hardware required."
     },
     {
      "t": "Connect to POS",
      "d": "Orders flow directly from the POS to the kitchen display automatically."
     },
     {
      "t": "Kitchen runs faster",
      "d": "Start processing orders faster with real-time routing and alerts."
     }
    ],
    "faq": [
     {
      "q": "How does the kitchen display work?",
      "a": "Orders appear on screen automatically, routed to the correct station."
     },
     {
      "q": "Can it replace paper tickets?",
      "a": "Yes, fully replaces paper tickets with a digital display."
     },
     {
      "q": "Does it have timers?",
      "a": "Yes, visual and audio timers alert when orders are taking too long."
     }
    ],
    "ctaH": "Upgrade your kitchen"
   },
   "ko": {
    "title": "주방 디스플레이 — 빠르게 주문을 전달",
    "desc": "주방 디스플레이 시스템: 스테이션별 자동 주문 라우팅, 타이머, 오디오 알림 및 실시간 상태 — 모두 하나의 화면에서.",
    "name": "주방 디스플레이",
    "h1": "주방 디스플레이 — 빠르게 주문을 전달하세요",
    "lead": "스테이션별 자동 주문 라우팅, 타이머, 오디오 알림 및 실시간 상태 — 모두 하나의 화면에서.",
    "probH": "주방에 디스플레이가 필요한 이유",
    "prob": [
     {
      "t": "종이 티켓 분실",
      "d": "종이 티켓이 쌓이고, 잘못 배치되거나 읽을 수 없게 되어 주문이 지연됩니다."
     },
     {
      "t": "주문 우선순위 부족",
      "d": "시야가 없으면 긴급 주문이 일반 주문 뒤에 대기하여 손님이 불만을 느낍니다."
     },
     {
      "t": "주방 병목",
      "d": "실시간 개요가 없으면 병목이 너무 늦게 발견됩니다."
     }
    ],
    "featH": "주방 속도를 위해 제작",
    "featP": "모든 기능이 주방이 빠르고 정확하게 운영되도록 설계되었습니다.",
    "feat": [
     {
      "t": "자동 스테이션 라우팅",
      "d": "주문이 올바른 조리 스테이션으로 자동 전송됩니다 — 수동 정렬이 필요 없습니다."
     },
     {
      "t": "시각적 타이머",
      "d": "색상으로 구분된 타이머가 각 주문의 대기 시간을 표시합니다 — 지연을 조기에 발견합니다."
     },
     {
      "t": "주문 우선순위",
      "d": "VIP 또는 긴급 주문을 강조하여 주방이 먼저 준비할 것을 알립니다."
     },
     {
      "t": "실시간 상태",
      "d": "어디에서든 주문 상태를 확인합니다 — 관리와 홀 직원이 항상 같은 정보를 봅니다."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "화면 설치",
      "d": "주방에 태블릿이나 모니터를 설정합니다 — 특별한 하드웨어가 필요 없습니다."
     },
     {
      "t": "POS 연결",
      "d": "주문이 POS에서 주방 디스플레이로 자동 전송됩니다."
     },
     {
      "t": "주방이 더 빠르게 운영됨",
      "d": "실시간 라우팅과 알림으로 더 빠르게 주문을 처리하기 시작합니다."
     }
    ],
    "faq": [
     {
      "q": "주방 디스플레이는 어떻게 작동하나요?",
      "a": "주문이 올바른 스테이션으로 자동 라우팅되어 화면에 표시됩니다."
     },
     {
      "q": "종이 티켓을 대체할 수 있나요?",
      "a": "네, 디지털 디스플레이로 종이 티켓을 완전히 대체합니다."
     },
     {
      "q": "타이머가 있나요?",
      "a": "네, 시각적 및 오디오 타이머로 주문이 너무 오래 걸리면 알림을 줍니다."
     }
    ],
    "ctaH": "주방을 업그레이드하세요"
   }
  }
 },
 {
  "key": "qr-menu",
  "app": "guest",
  "slugs": {
   "uz": "qr-menyu",
   "ru": "qr-menyu",
   "en": "qr-menu",
   "ko": "qr-menu"
  },
  "content": {
   "uz": {
    "title": "QR menyu — Mehmonlar o'zlariga buyurtma bersin",
    "desc": "QR kod orqali menyuni ko'rish va mustaqil buyurtma berish — ilova o'rnatmasdan. Ofitsiantlarni chaqirish va hisobni so'rash ham mumkin.",
    "name": "QR menyu",
    "h1": "QR menyu — mehmonlar o'zlariga buyurtma bersin",
    "lead": "Stoldagi QR-kodni skanerlang — jonli menyu, buyurtma berish, ofitsiantni chaqirish va hisobni so'rash. Ilova o'rnatmasdan, telefon brauzerida.",
    "probH": "Nima uchun QR menyu kerak?",
    "prob": [
     {
      "t": "Ofitsiantlar band",
      "d": "Har bir stolga borib menyu ko'rsatish va buyurtma olish vaqtni oladi. Natijada xizmat sekinlashadi."
     },
     {
      "t": "Qo'lda kiritish xatolari",
      "d": "Ofitsiant noto'g'ri yozadi yoki tushunmaydi. Buyurtma xatosi bilan yetib keladi."
     },
     {
      "t": "Mehmonlar kutadi",
      "d": "Ofitsiantni chaqirish uchun qoqish kerak. Kutish vaqti oshadi va xizmat sifati tushadi."
     }
    ],
    "featH": "Octopos QR menyu nima qiladi?",
    "featP": "Mehmonlar stoldagi QR-kodni skanerlab, jonli menyuni ko'radi, buyurtma beradi va hisobini so'raydi.",
    "feat": [
     {
      "t": "Ilovasiz ishlaydi",
      "d": "Telefon brauzerida ochiladi — iOS yoki Android farqi yo'q. Ilova yuklab olish shart emas."
     },
     {
      "t": "Jonli menyu",
      "d": "Narxlar va mavjudlik real vaqtda yangilanadi. Tugagan taomlarni ko'rsatishingiz mumkin."
     },
     {
      "t": "Mustaqil buyurtma",
      "d": "Mehmonlar o'zlari buyurtma beradi — to'g'ridan-to'g'ri oshxonaga. Ofitsiantsiz ham ishlaydi."
     },
     {
      "t": "Oflayn PWA",
      "d": "Internet uzilsa ham ishlaydi. Ulanish tiklanganda avtomatik sinxronlanadi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Menyuni kiriting",
      "d": "Taomlar, narxlar va tarkibni bir marta kiritasiz."
     },
     {
      "t": "QR-kodlarni chiqaring",
      "d": "Har bir stolga alohida QR-kod — avtomatik yaratiladi."
     },
     {
      "t": "Buyurtmalarni qabul qiling",
      "d": "Buyurtmalar to'g'ridan-to'g'ri oshxonaga tushadi."
     }
    ],
    "faq": [
     {
      "q": "QR menyu qanday ishlaydi?",
      "a": "Mehmonlar telefon kamerasi orqali QR skanerlaydi — menyu ochiladi va to'g'ridan buyurtma berish mumkin."
     },
     {
      "q": "Internet kerakmi?",
      "a": "Ha, mehmonlar telefonda internet bo'lishi kerak. Wi-Fi parolini stolga joylashtirish mumkin."
     },
     {
      "q": "Menyuni o'zgartirish osonmi?",
      "a": "Ha, boshqaruv paneldan istalgan vaqtda menyu va narxlarni yangilash mumkin."
     }
    ],
    "ctaH": "Menyuni raqamlashtiring"
   },
   "ru": {
    "title": "QR меню — Гости заказывают сами",
    "desc": "QR-код для меню: просмотр, самостоятельный заказ, вызов официанта и запрос счёта — без установки приложения, прямо в браузере телефона.",
    "name": "QR меню",
    "h1": "QR меню — гости заказывают сами",
    "lead": "Сканируйте QR-код за столом — живое меню, заказ, вызов официанта и запрос счёта. Без установки приложения, прямо в браузере телефона.",
    "probH": "Зачем нужно QR меню?",
    "prob": [
     {
      "t": "Официанты заняты",
      "d": "Ходить к каждому столу, показывать меню и принимать заказы — занимает время. Сервис замедляется."
     },
     {
      "t": "Ошибки при записи",
      "d": "Официант неправильно записывает или понимает заказ. Блюдо приходит с ошибкой."
     },
     {
      "t": "Гости ждут",
      "d": "Чтобы позвать официанта, нужно махать рукой. Время ожидания растёт, качество падает."
     }
    ],
    "featH": "Что делает QR меню Octopos?",
    "featP": "Гость сканирует QR-код за столом — видит живое меню, заказывает и запрашивает счёт.",
    "feat": [
     {
      "t": "Работает без приложения",
      "d": "Открывается в браузере телефона — iOS или Android, без разницы. Скачивать ничего не нужно."
     },
     {
      "t": "Живое меню",
      "d": "Цены и наличие обновляются в реальном времени. Можно скрыть закончившиеся позиции."
     },
     {
      "t": "Самостоятельный заказ",
      "d": "Гости заказывают сами — напрямую на кухню. Может работать и без официанта."
     },
     {
      "t": "Офлайн PWA",
      "d": "Работает при обрыве интернета. Синхронизируется при восстановлении связи."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Внесите меню",
      "d": "Блюда, цены и состав — вводите один раз."
     },
     {
      "t": "Распечатайте QR-коды",
      "d": "Для каждого стола свой QR-код — создаётся автоматически."
     },
     {
      "t": "Принимайте заказы",
      "d": "Заказы поступают прямо на кухню."
     }
    ],
    "faq": [
     {
      "q": "Как работает QR меню?",
      "a": "Гость сканирует QR-код камерой телефона — открывается меню и можно заказать сразу."
     },
     {
      "q": "Нужен ли интернет?",
      "a": "Да, у гостя должен быть интернет на телефоне."
     },
     {
      "q": "Можно ли менять меню?",
      "a": "Да, из панели управления можно обновлять меню и цены в любое время."
     }
    ],
    "ctaH": "Оцифруйте меню"
   },
   "en": {
    "title": "QR Menu — Let guests order themselves",
    "desc": "Scan a QR code to view the menu and order independently — no app download required. Call a waiter and request the bill too.",
    "name": "QR Menu",
    "h1": "QR Menu — let guests order themselves",
    "lead": "Scan the QR code on the table — live menu, ordering, calling a waiter and requesting the bill. No app download, right in the phone browser.",
    "probH": "Why do you need a QR menu?",
    "prob": [
     {
      "t": "Waiters are busy",
      "d": "Walking to every table to show menus and take orders takes time. Service slows down."
     },
     {
      "t": "Manual entry errors",
      "d": "Waiters mishear or write down wrong. Orders arrive with mistakes."
     },
     {
      "t": "Guests wait",
      "d": "Flagging down a waiter takes time. Wait times increase and service quality drops."
     }
    ],
    "featH": "What Octopos QR menu does",
    "featP": "Guests scan the QR code on the table, see the live menu, order and request the bill.",
    "feat": [
     {
      "t": "Works without an app",
      "d": "Opens in the phone browser — iOS or Android, no difference. No app download required."
     },
     {
      "t": "Live menu",
      "d": "Prices and availability update in real time. You can hide sold-out items."
     },
     {
      "t": "Self-ordering",
      "d": "Guests place orders themselves — straight to the kitchen. Works even without a waiter."
     },
     {
      "t": "Offline PWA",
      "d": "Works even when internet drops. Syncs automatically when connection returns."
     }
    ],
    "stepsH": "Get started in 3 steps",
    "steps": [
     {
      "t": "Add your menu",
      "d": "Add dishes, prices and ingredients once."
     },
     {
      "t": "Print QR codes",
      "d": "A unique QR code for each table — auto-generated."
     },
     {
      "t": "Start receiving orders",
      "d": "Orders go straight to the kitchen."
     }
    ],
    "faq": [
     {
      "q": "How does QR menu work?",
      "a": "Guests scan with their phone camera — the menu opens and they can order directly."
     },
     {
      "q": "Is internet required?",
      "a": "Yes, guests need internet on their phone. You can place the Wi-Fi password on the table."
     },
     {
      "q": "Is it easy to update the menu?",
      "a": "Yes, update menu items and prices anytime from the management panel."
     }
    ],
    "ctaH": "Digitize your menu"
   },
   "ko": {
    "title": "QR 메뉴 — 게스트가 직접 주문하게 하세요",
    "desc": "QR 코드를 스캔하여 메뉴를 보고 독립적으로 주문하세요 — 앱 설치 불필요. 웨이터 호출 및 계산서 요청도 가능.",
    "name": "QR 메뉴",
    "h1": "QR 메뉴 — 게스트가 직접 주문하게 하세요",
    "lead": "테이블의 QR 코드를 스캔하세요 — 실시간 메뉴, 주문, 웨이터 호출 및 계산서 요청. 앱 설치 없이, 휴대폰 브라우저에서 바로.",
    "probH": "QR 메뉴가 필요한 이유",
    "prob": [
     {
      "t": "웨이터 바쁨",
      "d": "피크 시간에 웨이터가 모든 테이블에 동시에 도착할 수 없습니다. 고객이 기다리게 됩니다."
     },
     {
      "t": "수기 입력 오류",
      "d": "웨이터가 수기로 주문을 입력하면 잘못된 항목이나 수량 오류가 발생할 수 있습니다."
     },
     {
      "t": "게스트 대기",
      "d": "메뉴를 보고 주문하기까지 기다리는 시간이 길어지면 고객 만족도가 떨어집니다."
     }
    ],
    "featH": "Octopos QR 메뉴의 기능",
    "featP": "모든 것이 자동으로 처리됩니다 — 서버 부하를 줄이고 정확도를 높이세요.",
    "feat": [
     {
      "t": "앱 없이 작동",
      "d": "게스트는 휴대폰 브라우저에서 바로 메뉴를 보고 주문할 수 있습니다. 앱 설치 불필요."
     },
     {
      "t": "실시간 메뉴",
      "d": "메뉴와 가격을 업데이트하면 즉시 모든 테이블에 반영됩니다. 종이 메뉴 인쇄 불필요."
     },
     {
      "t": "자기 주문",
      "d": "게스트가 원하는 항목을 선택하고 직접 주문합니다. 웨이터의 개입 없이."
     },
     {
      "t": "오프라인 PWA",
      "d": "인터넷 연결이 끊겨도 기본 메뉴는 계속 작동합니다. PWA 기술로 안정적."
     }
    ],
    "stepsH": "3단계로 시작하세요",
    "steps": [
     {
      "t": "메뉴 등록",
      "d": "관리 패널에서 메뉴와 가격을 등록하세요."
     },
     {
      "t": "QR 코드 인쇄",
      "d": "테이블마다 QR 코드를 생성하고 인쇄하세요."
     },
     {
      "t": "주문 접수 시작",
      "d": "게스트가 스캔하면 주문이 자동으로 접수됩니다."
     }
    ],
    "faq": [
     {
      "q": "QR 메뉴는 어떻게 작동하나요?",
      "a": "게스트가 휴대폰 카메라로 스캔하면 — 메뉴가 열리고 직접 주문할 수 있습니다."
     },
     {
      "q": "인터넷이 필요한가요?",
      "a": "네, 게스트의 휴대폰에 인터넷이 필요합니다. 테이블에 Wi-Fi 비밀번호를 놓을 수 있습니다."
     },
     {
      "q": "메뉴를 쉽게 업데이트할 수 있나요?",
      "a": "네, 관리 패널에서 언제든지 메뉴와 가격을 업데이트할 수 있습니다."
     }
    ],
    "ctaH": "메뉴를 디지털화하세요"
   }
  }
 },
 {
  "key": "inventory-tracking",
  "app": "dash",
  "slugs": {
   "uz": "ombor-hisobi",
   "ru": "skladskoy-uchyot",
   "en": "inventory-tracking",
   "ko": "inventory-tracking"
  },
  "content": {
   "uz": {
    "title": "Ombor hisobi — Qoldiqlarni real vaqtda kuzating",
    "desc": "Avtomatik ombor hisobi: har bir savdo paytida mahsulotlar avtomatik hisobdan chiqariladi. Qoldiqlar real vaqtda yangilanadi — qo'lda hisob-kitob shart emas.",
    "name": "Ombor hisobi",
    "h1": "Ombor hisobi — qoldiqlarni real vaqtda kuzating",
    "lead": "Har bir savdo paytida texnologik xaritalar bo'yicha mahsulotlarni avtomatik hisobdan chiqarish. Ombordagi qoldiq doimo real vaqtga mos — qo'lda hisob-kitob shart emas.",
    "probH": "Nima uchun ombor hisobi muhim?",
    "prob": [
     {
      "t": "Qo'lda hisob-kitob",
      "d": "Oshpazlar va ofitsiantlar qo'lda yozadi. Xatolar to'planadi va aniqlash qiyin."
     },
     {
      "t": "Mahsulot tugashi",
      "d": "Qoldiq nazorat qilinmasa, asosiy mahsulotlar tugab qolishi mumkin — va bu allaqachon kech."
     },
     {
      "t": "Sarflarni nazorat qilish qiyin",
      "d": "Qancha sarflanayotgani va qancha qoldig'i aniq ko'rinmasa, foyda hisoblash qiyin."
     }
    ],
    "featH": "Octopos ombor hisobi nima qiladi?",
    "featP": "Har bir buyurtma bilan ombordagi qoldiqlar avtomatik yangilanadi — hech qanday qo'lda kiritish shart emas.",
    "feat": [
     {
      "t": "Avtomatik hisobdan chiqarish",
      "d": "Texnologik xaritalar bo'yicha har bir mahsulot avtomatik ravishda hisobdan chiqariladi."
     },
     {
      "t": "Zaxira ogohlantirishlari",
      "d": "Asosiy ta'minotlar tugamasdan oldin avtomatik xabardorlik olishingiz mumkin."
     },
     {
      "t": "Real vaqtli qoldiqlar",
      "d": "Har bir savdo bilan qoldiqlar yangilanadi. Istalgan vaqtda aniq miqdorni bilishingiz mumkin."
     },
     {
      "t": "Batafsil hisobotlar",
      "d": "Qancha sarflangan, qancha qoldi — kun, hafta yoki oy bo'yicha tahlil."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Mahsulotlarni kiriting",
      "d": "Barcha mahsulotlar va ularning narxlarini bir marta kiritasiz."
     },
     {
      "t": "Texnologik xaritalarni tuzing",
      "d": "Har bir taom uchun qanday mahsulotlar kerakligini belgilaysiz."
     },
     {
      "t": "Qoldiqlarni kuzating",
      "d": "Savdo bo'lganda qoldiqlar avtomatik yangilanadi."
     }
    ],
    "faq": [
     {
      "q": "Ombor hisobi avtomatik ishlaydimi?",
      "a": "Ha, har bir sotilgan mahsulot avtomatik ravishda ombordan ayiriladi."
     },
     {
      "q": "Kam qolganda xabardor qiladimi?",
      "a": "Ha, sozlangan chegaradan pastga tushganda tizim darhol ogohlantirish beradi."
     },
     {
      "q": "Qo'lda kiritish kerakmi?",
      "a": "Faqat boshlang'ich qoldiqlarni. Keyin tizim avtomatik hisoblaydi."
     }
    ],
    "ctaH": "Omborni nazoratga oling"
   },
   "ru": {
    "title": "Складской учёт — Отслеживайте остатки в реальном времени",
    "desc": "Автоматический складской учёт: при каждой продаже списание ингредиентов по техкартам. Остатки обновляются в реальном времени — ручной подсчёт не нужен.",
    "name": "Складской учёт",
    "h1": "Складской учёт — отслеживайте остатки в реальном времени",
    "lead": "Автоматическое списание ингредиентов по техкартам при каждой продаже. Остатки на складе всегда соответствуют реальности — ручной подсчёт не нужен.",
    "probH": "Зачем нужен складской учёт?",
    "prob": [
     {
      "t": "Ручной подсчёт",
      "d": "Повара и официанты записывают вручную. Ошибки накапливаются, и их сложно выявить."
     },
     {
      "t": "Заканчиваются продукты",
      "d": "Без контроля остатков ключевые продукты заканчиваются — и эточасто уже слишком поздно."
     },
     {
      "t": "Сложно контролировать расходы",
      "d": "Если непонятно, сколько тратится и сколько остаётся, прибыль посчитать трудно."
     }
    ],
    "featH": "Что делает складской учёт Octopos?",
    "featP": "С каждым заказом остатки на складе обновляются автоматически — без ручного ввода.",
    "feat": [
     {
      "t": "Автоматическое списание",
      "d": "По техкартам каждый ингредиент списывается автоматически при продаже блюда."
     },
     {
      "t": "Оповещения о запасах",
      "d": "Настройте пороги — система уведомит, когда ключевые продукты заканчиваются."
     },
     {
      "t": "Остатки в реальном времени",
      "d": "Каждая продажа обновляет остатки. Точное количество доступно в любой момент."
     },
     {
      "t": "Подробные отчёты",
      "d": "Сколько потрачено, сколько осталось — аналитика за день, неделю или месяц."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Внесите продукты",
      "d": "Все продукты и их цены вводятся один раз."
     },
     {
      "t": "Составьте техкарты",
      "d": "Для каждого блюда определяете нужные ингредиенты."
     },
     {
      "t": "Отслеживайте остатки",
      "d": "При продаже остатки обновляются автоматически."
     }
    ],
    "faq": [
     {
      "q": "Складской учёт работает автоматически?",
      "a": "Да, каждый проданный товар автоматически списывается со склада."
     },
     {
      "q": "Уведомляет ли система о малых остатках?",
      "a": "Да, при падении ниже настроенного порога система немедленно уведомляет."
     },
     {
      "q": "Нужно ли вводить вручную?",
      "a": "Только начальные остатки. Дальше система считает автоматически."
     }
    ],
    "ctaH": "Возьмите склад под контроль"
   },
   "en": {
    "title": "Inventory Tracking — Monitor stock levels in real time",
    "desc": "Automatic inventory: with every sale, ingredients are deducted by recipe. Stock updates in real time — no manual counting needed.",
    "name": "Inventory Tracking",
    "h1": "Inventory Tracking — monitor stock levels in real time",
    "lead": "Automatic inventory: with every sale, ingredients are deducted by recipe. Stock updates in real time — no manual counting needed.",
    "probH": "Why inventory tracking matters",
    "prob": [
     {
      "t": "Manual counting errors",
      "d": "Paper counts and spreadsheets lead to mistakes — you never truly know your stock levels."
     },
     {
      "t": "Stockouts and waste",
      "d": "Running out of ingredients or over-ordering — both hurt your bottom line."
     },
     {
      "t": "No real-time visibility",
      "d": "Without live data, you can't make informed purchasing or menu decisions."
     }
    ],
    "featH": "Automatic inventory control",
    "featP": "Every sale automatically updates your stock — no manual work required.",
    "feat": [
     {
      "t": "Auto deduction by recipe",
      "d": "Each sale automatically deducts the exact ingredients used — accurate and effortless."
     },
     {
      "t": "Low-stock alerts",
      "d": "Get notified before you run out — never miss an order due to missing ingredients."
     },
     {
      "t": "Waste tracking",
      "d": "Track discarded or spoiled items — identify waste patterns and reduce costs."
     },
     {
      "t": "Multi-location support",
      "d": "Manage inventory across all locations from a single dashboard — complete visibility."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Add your ingredients",
      "d": "Enter your ingredients with purchase prices and units of measure."
     },
     {
      "t": "Link to recipes",
      "d": "Connect each menu item to its ingredients — deductions happen automatically."
     },
     {
      "t": "Track stock automatically",
      "d": "Watch your stock levels update live as you sell."
     }
    ],
    "faq": [
     {
      "q": "How does automatic inventory work?",
      "a": "Each sale deducts ingredients based on recipes. Stock levels update live."
     },
     {
      "q": "Can I set low-stock alerts?",
      "a": "Yes, get notified when ingredients fall below your threshold."
     },
     {
      "q": "Does it handle multiple locations?",
      "a": "Yes, track inventory across all locations from one dashboard."
     }
    ],
    "ctaH": "Take control of your inventory"
   },
   "ko": {
    "title": "재고 추적 — 재고 수준을 실시간으로 모니터링",
    "desc": "자동 재고 관리: 판매될 때마다 레시피별로 재료가 차감됩니다. 재고가 실시간으로 업데이트됩니다 — 수기 계산이 필요 없습니다.",
    "name": "재고 추적",
    "h1": "재고 추적 — 재고 수준을 실시간으로 모니터링하세요",
    "lead": "자동 재고 관리: 판매될 때마다 레시피별로 재료가 차감됩니다. 재고가 실시간으로 업데이트됩니다 — 수기 계산이 필요 없습니다.",
    "probH": "재고 추적이 중요한 이유",
    "prob": [
     {
      "t": "수기 계산 오류",
      "d": "종이 재고 확인과 스프레드시트는 실수로 이어집니다 — 실제 재고 수준을 결코 알 수 없습니다."
     },
     {
      "t": "품절 및 낭비",
      "d": "재료가 부족하거나 과도하게 주문되면 수익에 영향을 미칩니다."
     },
     {
      "t": "실시간 시야 부족",
      "d": "실시간 데이터가 없으면 정보에 입각한 구매 또는 메뉴 결정을 할 수 없습니다."
     }
    ],
    "featH": "자동화로 재고를 통제하세요",
    "featP": "모든 판매가 자동으로 재고를 업데이트합니다 — 수동 작업이 필요 없습니다.",
    "feat": [
     {
      "t": "레시피별 자동 차감",
      "d": "각 판매가 사용된 정확한 재료를 자동으로 차감합니다 — 정확하고 간편합니다."
     },
     {
      "t": "재고 부족 알림",
      "d": "부족하기 전에 알림을 받습니다 — 재료 부족으로 주문을 놓치지 않습니다."
     },
     {
      "t": "낭비 추적",
      "d": "폐기되거나 상한 품목을 추적합니다 — 낭비 패턴을 파악하고 비용을 줄입니다."
     },
     {
      "t": "다지점 지원",
      "d": "하나의 대시보드에서 모든 지점의 재고를 관리합니다 — 완전한 시야를 확보합니다."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "재료 추가",
      "d": "구매 가격과 측정 단위와 함께 재료를 입력합니다."
     },
     {
      "t": "레시피 연결",
      "d": "각 메뉴 항목을 재료와 연결합니다 — 차감이 자동으로 이루어집니다."
     },
     {
      "t": "자동으로 재고 추적",
      "d": "판매할 때 재고 수준이 실시간으로 업데이트되는 것을 확인합니다."
     }
    ],
    "faq": [
     {
      "q": "자동 재고 관리는 어떻게 작동하나요?",
      "a": "각 판매 시 레시피에 따라 재료가 차감됩니다. 재고 수준이 실시간으로 업데이트됩니다."
     },
     {
      "q": "재고 부족 알림을 설정할 수 있나요?",
      "a": "네, 재료가 임계값 이하로 떨어지면 알림을 받을 수 있습니다."
     },
     {
      "q": "다지점을 지원하나요?",
      "a": "네, 하나의 대시보드에서 모든 지점의 재고를 추적할 수 있습니다."
     }
    ],
    "ctaH": "재고를 통제하세요"
   }
  }
 },
 {
  "key": "recipe-costing",
  "app": "dash",
  "slugs": {
   "uz": "taom-kalkulyatsiyasi",
   "ru": "kalkulyatsiya-blud",
   "en": "recipe-costing",
   "ko": "recipe-costing"
  },
  "content": {
   "uz": {
    "title": "Taom kalkulyatsiyasi — Aniq narx va nazorat",
    "desc": "Avtomatik taom kalkulyatsiyasi: aniq narx, retseptlar, foydalilik tahlili va ombor bilan bog'lanish — hammasi bitta joyda.",
    "name": "Taom kalkulyatsiyasi",
    "h1": "Taom kalkulyatsiyasi — aniq narx va nazorat",
    "lead": "Har bir taomning aniq narxini bilib, ombordagi har bir mahsulotni nazorat qiling. Avtomatik kalkulyatsiya, retseptlar va foydalilik tahlili.",
    "probH": "Nima uchun taom kalkulyatsiyasi kerak?",
    "prob": [
     {
      "t": "Aniq retseptlar yo'q",
      "d": "Oshpaz ko'z bilan tayyorlaydi — har bir taomning narxi turlicha chiqadi."
     },
     {
      "t": "Narxlar noma'lum",
      "d": "Haqiqiy narx hisoblanmagan — to'g'ri narx qo'yib bo'lmaydi."
     },
     {
      "t": "Sarf nazoratsiz",
      "d": "Oshpaz keragidan ko'p ingredient ishlatadi — haqiqiy sarf kuzatilmaydi."
     }
    ],
    "featH": "Octopos taom kalkulyatsiyasi nima qiladi?",
    "featP": "Aniq retseptlar va dolzarb narxlar asosida avtomatik kalkulyatsiya.",
    "feat": [
     {
      "t": "Avtomatik kalkulyatsiya",
      "d": "Ingredientlarni kiriting — tizim har bir taomning narxini avtomatik hisoblaydi."
     },
     {
      "t": "Retseptlar",
      "d": "Retseptlar tizimda qayd etiladi — oshpazlar doimo bir xil standartda tayyorlaydi."
     },
     {
      "t": "Foydalilik tahlili",
      "d": "Qaysi taom ko'proq foyda keltiradi, qaysi birini qayta ko'rib chiqish kerak — doimo bilasiz."
     },
     {
      "t": "Ombor bilan bog'lanish",
      "d": "Sotilgan taom avtomatik ombordagi ingredientlarni ayiradi — ikki marta hisob-kitob kerak emas."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Retseptlarni kiriting",
      "d": "Har bir taom uchun ingredientlar va miqdorni qo'shing."
     },
     {
      "t": "Tizim narxni hisoblaydi",
      "d": "Haqiqiy narx va foydalilik avtomatik aniqlanadi."
     },
     {
      "t": "Menyuni optimallashtiring",
      "d": "Narxlarni tuzating yoki zararli taomlarni foydali bilan almashtiring."
     }
    ],
    "faq": [
     {
      "q": "Taom narxi qanday hisoblanadi?",
      "a": "Har bir taomning ingredientlari kiritiladi — tizim avtomatik narx chiqaradi."
     },
     {
      "q": "Narxlarni qachon yangilash kerak?",
      "a": "Mahsulot narxlari o'zgarganda tizim avtomatik yangilaydi."
     },
     {
      "q": "Foydalilikni qanday ko'rish mumkin?",
      "a": "Har bir taomning foyda foizini dashboard da ko'rish mumkin."
     }
    ],
    "ctaH": "Har bir taomning aniq narxini bilsangizmi?"
   },
   "ru": {
    "title": "Калькуляция блюд — Точная себестоимость и контроль",
    "desc": "Автоматическая калькуляция блюд: точная себестоимость, техкарты, анализ рентабельности и связь со складом — всё в одном месте.",
    "name": "Калькуляция блюд",
    "h1": "Калькуляция блюд — точная себестоимость и контроль",
    "lead": "Автоматическая калькуляция блюд: точная себестоимость, техкарты, анализ рентабельности и связь со складом — всё в одном месте.",
    "probH": "Почему нужна калькуляция блюд?",
    "prob": [
     {
      "t": "Нет точных рецептов",
      "d": "Повар готовит на глаз — каждое блюдо получается разным по себестоимости."
     },
     {
      "t": "Цены неизвестны",
      "d": "Реальная стоимость блюда не рассчитана — невозможно установить правильную наценку."
     },
     {
      "t": "Расход сырья не контролируется",
      "d": "Повар использует больше ингредиентов, чем нужно — реальный расход не отслеживается."
     }
    ],
    "featH": "Что делает калькуляция блюд Octopos?",
    "featP": "Автоматическая калькуляция на основе точных рецептов и актуальных цен.",
    "feat": [
     {
      "t": "Автоматическая калькуляция",
      "d": "Введите ингредиенты — система автоматически рассчитает стоимость каждого блюда."
     },
     {
      "t": "Техкарты",
      "d": "Рецепты фиксируются в системе — повара всегда готовят по единому стандарту."
     },
     {
      "t": "Анализ рентабельности",
      "d": "Какое блюдо приносит больше прибыли, а какое стоит пересмотреть — вы всегда знаете."
     },
     {
      "t": "Связь со складом",
      "d": "Проданное блюдо автоматически списывает ингредиенты со склада — двойной учёт не нужен."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Введите рецепты",
      "d": "Добавьте ингредиенты и количество для каждого блюда."
     },
     {
      "t": "Система считает стоимость",
      "d": "Автоматически рассчитывается реальная себестоимость и рентабельность."
     },
     {
      "t": "Оптимизируйте меню",
      "d": "Скорректируйте цены или замените убыточные блюда на прибыльные."
     }
    ],
    "faq": [
     {
      "q": "Как рассчитывается стоимость блюда?",
      "a": "Вводятся ингредиенты — система автоматически считает цену."
     },
     {
      "q": "Когда нужно обновлять цены?",
      "a": "При изменении цен на продукты — система обновит автоматически."
     },
     {
      "q": "Можно ли увидеть рентабельность?",
      "a": "Да, процент прибыли каждого блюда виден в дашборде."
     }
    ],
    "ctaH": "Хотите знать точную стоимость каждого блюда?"
   },
   "en": {
    "title": "Recipe Costing — Accurate cost and control",
    "desc": "Automatic recipe costing: accurate pricing, tech cards, profitability analysis and inventory integration — all in one place.",
    "name": "Recipe Costing",
    "h1": "Recipe Costing — accurate cost and control",
    "lead": "Automatic recipe costing: accurate pricing, tech cards, profitability analysis and inventory integration — all in one place.",
    "probH": "Why recipe costing matters",
    "prob": [
     {
      "t": "Unknown food costs",
      "d": "The chef cooks by eye — the cost of each dish varies every time."
     },
     {
      "t": "Profit margin guesswork",
      "d": "True cost hasn't been calculated — you can't set the right price."
     },
     {
      "t": "Waste and over-portioning",
      "d": "The chef uses more ingredients than needed — actual consumption isn't tracked."
     }
    ],
    "featH": "Know your true costs",
    "featP": "Automatic costing based on accurate recipes and up-to-date prices.",
    "feat": [
     {
      "t": "Auto cost calculation",
      "d": "Enter ingredients — the system automatically calculates the cost of each dish."
     },
     {
      "t": "Tech cards",
      "d": "Recipes are recorded in the system — chefs always prepare to the same standard."
     },
     {
      "t": "Profitability analysis",
      "d": "Which dish brings more profit, which needs reworking — you always know."
     },
     {
      "t": "Inventory link",
      "d": "Sold dishes automatically deduct ingredients from inventory — no double counting needed."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Add recipes",
      "d": "Add ingredients and quantities for each dish."
     },
     {
      "t": "Link ingredients",
      "d": "True cost and profitability are determined automatically."
     },
     {
      "t": "Track costs in real time",
      "d": "Adjust prices or replace unprofitable dishes with profitable ones."
     }
    ],
    "faq": [
     {
      "q": "How does recipe costing work?",
      "a": "Each dish is linked to ingredients with quantities. The system calculates cost automatically."
     },
     {
      "q": "Can I update prices easily?",
      "a": "Yes, change ingredient prices and all dish costs update instantly."
     },
     {
      "q": "Does it connect to inventory?",
      "a": "Yes, ingredient usage is deducted from inventory with each sale."
     }
    ],
    "ctaH": "Start recipe costing"
   },
   "ko": {
    "title": "레시피 원가 계산 — 정확한 원가와 통제",
    "desc": "자동 레시피 원가 계산: 정확한 가격 책정, 레시피 카드, 수익성 분석 및 재고 연동 — 모두 한 곳에서.",
    "name": "레시피 원가 계산",
    "h1": "레시피 원가 계산 — 정확한 원가와 통제",
    "lead": "자동 레시피 원가 계산: 정확한 가격 책정, 레시피 카드, 수익성 분석 및 재고 연동 — 모두 한 곳에서.",
    "probH": "레시피 원가 계산이 중요한 이유",
    "prob": [
     {
      "t": "알려지지 않은 식재료비",
      "d": "셰프가 눈대중으로 요리합니다 — 각 요리의 원가가 매번 달라집니다."
     },
     {
      "t": "마진 추측",
      "d": "실제 원가가 계산되지 않았습니다 — 올바른 가격을 설정할 수 없습니다."
     },
     {
      "t": "낭비와 과다 배분",
      "d": "셰프가 필요 이상의 재료를 사용합니다 — 실제 소비량이 추적되지 않습니다."
     }
    ],
    "featH": "실제 원가를 파악하세요",
    "featP": "정확한 레시피와 최신 가격에 기반한 자동 원가 계산.",
    "feat": [
     {
      "t": "자동 원가 계산",
      "d": "재료를 입력하면 시스템이 각 요리의 원가를 자동으로 계산합니다."
     },
     {
      "t": "레시피 카드",
      "d": "레시피가 시스템에 기록됩니다 — 셰프가 항상 동일한 기준으로 조리합니다."
     },
     {
      "t": "수익성 분석",
      "d": "어떤 요리가 더 많은 이익을 가져오고 어떤 요리가 재작업이 필요한지 항상 알고 있습니다."
     },
     {
      "t": "재고 연동",
      "d": "팔린 요리가 자동으로 재고에서 재료를 차감합니다 — 이중 계산이 필요 없습니다."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "레시피 등록",
      "d": "각 요리에 재료와 수량을 추가합니다."
     },
     {
      "t": "재료 연결",
      "d": "실제 원가와 수익성이 자동으로 결정됩니다."
     },
     {
      "t": "실시간 원가 추적",
      "d": "가격을 조정하거나 수익성 없는 요리를 수익성 있는 요리로 교체합니다."
     }
    ],
    "faq": [
     {
      "q": "레시피 원가 계산은 어떻게 작동하나요?",
      "a": "각 요리는 재료와 함께 연결됩니다. 시스템이 자동으로 원가를 계산합니다."
     },
     {
      "q": "가격을 쉽게 업데이트할 수 있나요?",
      "a": "네, 재료 가격을 변경하면 모든 요리 원가가 즉시 업데이트됩니다."
     },
     {
      "q": "재고와 연동되나요?",
      "a": "네, 각 판매 시 재료 사용량이 재고에서 차감됩니다."
     }
    ],
    "ctaH": "레시피 원가 계산을 시작하세요"
   }
  }
 },
 {
  "key": "restaurant-reports",
  "app": "dash",
  "slugs": {
   "uz": "restoran-hisobotlari",
   "ru": "otchyoty-restorana",
   "en": "restaurant-reports",
   "ko": "restaurant-reports"
  },
  "content": {
   "uz": {
    "title": "Restoran hisobotlari — Daromad va foydani real vaqtda ko'ring",
    "desc": "Daromad tendentsiyalari, eng ko'p sotiladigan mahsulotlar va soatlik samaradorlikni ko'rsatuvchi real vaqt boshqaruv panellariga kiring.",
    "name": "Restoran hisobotlari",
    "h1": "Restoran hisobotlari — daromad va foydani real vaqtda ko'ring",
    "lead": "Daromad tendentsiyalari, eng ko'p sotiladigan mahsulotlar va soatlik samaradorlik — bitta bosing. Kun, hafta yoki oy bo'yicha tahlil.",
    "probH": "Nima uchun hisobotlar kerak?",
    "prob": [
     {
      "t": "Ko'rinish yo'q",
      "d": "Qancha daromad, qancha xarajat — aniq bilish qiyin. Qarorlar taxmin asosida qabul qilinadi."
     },
     {
      "t": "Qo'lda hisob-kitob",
      "d": "Excel yoki qog'ozda hisob-kitob qilish vaqt oladi va xatolarga moyil."
     },
     {
      "t": "Kechikkan ma'lumot",
      "d": "Kun oxiridagi hisobot allaqachon kech bo'lishi mumkin — muammolarni oldindan ko'rish qiyin."
     }
    ],
    "featH": "Octopos hisobotlari nima beradi?",
    "featP": "Barcha ma'lumotlar real vaqtda yig'iladi — istalgan vaqtda tahlil qilishingiz mumkin.",
    "feat": [
     {
      "t": "Real vaqtli daromad",
      "d": "Har bir buyurtma bilan daromad avtomatik qayd etiladi — kechiktirmasdan."
     },
     {
      "t": "Eng yaxshi sotilganlar",
      "d": "Qaysi taomlar ko'proq sotilayotganini bilib, menyuni optimallashtiring."
     },
     {
      "t": "Soatlik samaradorlik",
      "d": "Qaysi soatda eng ko'p buyurtma kelishini bilib, xodimlarni rejalashtiring."
     },
     {
      "t": "Rolga asoslangan kirish",
      "d": "Har bir xodim faqat o'ziga tegishli ma'lumotlarni ko'radi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Ma'lumotlarni kiriting",
      "d": "Menyu va narxlarni sozlang."
     },
     {
      "t": "Savdolarni boshlang",
      "d": "Har bir buyurtma avtomatik qayd etiladi."
     },
     {
      "t": "Hisobotlarni ko'ring",
      "d": "Daromad va foydani real vaqtda tahlil qiling."
     }
    ],
    "faq": [
     {
      "q": "Qanday hisobotlar mavjud?",
      "a": "Savdo, foyda, xarajat, ombor, xodimlar va mehmonlar bo'yicha batafsil hisobotlar."
     },
     {
      "q": "Hisobotlarni real vaqtda ko'rish mumkinmi?",
      "a": "Ha, barcha ma'lumotlar jonli ravishda yangilanadi."
     },
     {
      "q": "Hisobotlarni eksport qilish mumkinmi?",
      "a": "Ha, PDF va Excel formatlarida yuklab olish mumkin."
     }
    ],
    "ctaH": "Hisobotlarni sinab ko'ring"
   },
   "ru": {
    "title": "Отчёты ресторана — Выручку и прибыль в реальном времени",
    "desc": "Динамика выручки, бестселлеры и часовая эффективность — доступ к дашбордам в реальном времени. Отчёты за день, неделю или месяц.",
    "name": "Отчёты ресторана",
    "h1": "Отчёты ресторана — выручку и прибыль в реальном времени",
    "lead": "Динамика выручки, бестселлеры и часовая эффективность — один клик. Аналитика за день, неделю или месяц.",
    "probH": "Зачем нужны отчёты?",
    "prob": [
     {
      "t": "Нет видимости",
      "d": "Сколько заработано, сколько потрачено — точно неизвестно. Решения принимаются наугад."
     },
     {
      "t": "Ручной подсчёт",
      "d": "Считать вручную или в Excel — долго и ошибочно."
     },
     {
      "t": "Опоздавшие данные",
      "d": "Отчёт за день уже устарел — проблемы вовремя не обнаружить."
     }
    ],
    "featH": "Что дают отчёты Octopos?",
    "featP": "Все данные собираются в реальном времени — анализируйте в любой момент.",
    "feat": [
     {
      "t": "Выручка в реальном времени",
      "d": "Каждый заказ сразу отражается в отчётах — без задержек."
     },
     {
      "t": "Бестселлеры",
      "d": "Узнайте, какие блюда пользуются спросом, и оптимизируйте меню."
     },
     {
      "t": "Часовая эффективность",
      "d": "В какое время больше заказов — планируйте смены точнее."
     },
     {
      "t": "Ролевой доступ",
      "d": "Каждый сотрудник видит только свои данные."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Введите данные",
      "d": "Настройте меню и цены."
     },
     {
      "t": "Начните продажи",
      "d": "Каждый заказ автоматически фиксируется."
     },
     {
      "t": "Смотрите отчёты",
      "d": "Анализируйте выручку и прибыль в реальном времени."
     }
    ],
    "faq": [
     {
      "q": "Какие отчёты доступны?",
      "a": "Продажи, прибыль, расходы, склад, персонал и гости — подробные отчёты по всем направлениям."
     },
     {
      "q": "Можно ли смотреть отчёты в реальном времени?",
      "a": "Да, все данные обновляются вживую."
     },
     {
      "q": "Можно ли экспортировать отчёты?",
      "a": "Да, в форматах PDF и Excel."
     }
    ],
    "ctaH": "Попробуйте отчёты"
   },
   "en": {
    "title": "Restaurant Reports — See revenue and profit in real time",
    "desc": "Revenue trends, top sellers and hourly efficiency — real-time management dashboards at your fingertips. Reports by day, week or month.",
    "name": "Restaurant Reports",
    "h1": "Restaurant Reports — see revenue and profit in real time",
    "lead": "Revenue trends, top sellers and hourly efficiency — real-time management dashboards. Reports by day, week or month.",
    "probH": "Why restaurants need real-time reports",
    "prob": [
     {
      "t": "Delayed data",
      "d": "End-of-day reports arrive too late. Problems surface after the damage is done."
     },
     {
      "t": "Manual spreadsheet work",
      "d": "Building reports in Excel takes hours and is error-prone. Time better spent on the business."
     },
     {
      "t": "No visibility into profit",
      "d": "Without clear numbers, decisions are based on gut feeling instead of data."
     }
    ],
    "featH": "What Octopos reports show",
    "featP": "All data is collected in real time — analyze it anytime.",
    "feat": [
     {
      "t": "Revenue dashboard",
      "d": "Every order is logged as revenue in real time — no delays, no gaps."
     },
     {
      "t": "Best sellers & low performers",
      "d": "See which dishes sell most and which need improvement to optimize your menu."
     },
     {
      "t": "Hourly & daily trends",
      "d": "Know which hours bring the most orders and plan staff shifts accordingly."
     },
     {
      "t": "Export & share",
      "d": "Download reports as PDF or Excel and share with your team or accountant."
     }
    ],
    "stepsH": "Get started in 3 steps",
    "steps": [
     {
      "t": "Connect your register",
      "d": "Set up your menu and connect your POS in minutes."
     },
     {
      "t": "Business runs normally",
      "d": "Every order is automatically logged and tracked."
     },
     {
      "t": "View live reports",
      "d": "Analyze revenue and profit in real time."
     }
    ],
    "faq": [
     {
      "q": "What reports are available?",
      "a": "Sales, revenue, expenses, profit, top items, peak hours and more."
     },
     {
      "q": "Can I compare periods?",
      "a": "Yes, compare day vs day, week vs week or custom date ranges."
     },
     {
      "q": "Are reports real-time?",
      "a": "Yes, all data updates live as transactions happen."
     }
    ],
    "ctaH": "See your numbers clearly"
   },
   "ko": {
    "title": "레스토랑 보고서 — 매출과 이익을 실시간으로 확인",
    "desc": "매출 트렌드, 인기 메뉴 및 시간별 효율성 — 실시간 관리 대시보드. 일별, 주별 또는 월별 보고서.",
    "name": "레스토랑 보고서",
    "h1": "레스토랑 보고서 — 매출과 이익을 실시간으로 확인하세요",
    "lead": "매출 트렌드, 인기 메뉴 및 시간별 효율성 — 실시간 관리 대시보드. 일별, 주별 또는 월별 보고서.",
    "probH": "레스토랑이 실시간 보고서가 필요한 이유",
    "prob": [
     {
      "t": "지연된 데이터",
      "d": "하루 종료 보고서는 너무 늦게 도착합니다. 문제가 드러날 때쯤이면 이미 늦습니다."
     },
     {
      "t": "수기 스프레드시트 작업",
      "d": "Excel로 보고서를 만드는 데 몇 시간이 걸리고 오류가 발생하기 쉽습니다. 비즈니스에 더 나은 시간을 할애하세요."
     },
     {
      "t": "이익 시야 부족",
      "d": "명확한 숫자가 없으면 의사결정이 데이터가 아닌 감에 의존하게 됩니다."
     }
    ],
    "featH": "Octopos 보고서가 보여주는 것",
    "featP": "모든 데이터가 실시간으로 수집됩니다 — 언제든지 분석하세요.",
    "feat": [
     {
      "t": "매출 대시보드",
      "d": "모든 주문이 실시간으로 매출로 기록됩니다 — 지연이나 공백 없이."
     },
     {
      "t": "인기 및 저조 메뉴",
      "d": "어떤 메뉴가 가장 많이 팔리고 어떤 메뉴가 개선이 필요한지 확인하여 메뉴를 최적화하세요."
     },
     {
      "t": "시간별 및 일별 트렌드",
      "d": "어떤 시간대에 주문이 가장 많은지 파악하고 직원 시프트를 적절히 계획하세요."
     },
     {
      "t": "내보내기 및 공유",
      "d": "보고서를 PDF 또는 Excel로 다운로드하여 팀이나 회계사와 공유하세요."
     }
    ],
    "stepsH": "3단계로 시작하세요",
    "steps": [
     {
      "t": "계산대 연결",
      "d": "메뉴를 설정하고 POS를 몇 분 안에 연결하세요."
     },
     {
      "t": "비즈니스 정상 운영",
      "d": "모든 주문이 자동으로 기록되고 추적됩니다."
     },
     {
      "t": "실시간 보고서 확인",
      "d": "매출과 이익을 실시간으로 분석하세요."
     }
    ],
    "faq": [
     {
      "q": "어떤 보고서를 볼 수 있나요?",
      "a": "매출, 수익, 비용, 이익, 인기 메뉴, 피크 시간 등."
     },
     {
      "q": "기간을 비교할 수 있나요?",
      "a": "네, 일 대 일, 주 대 주 또는 사용자 지정 기간을 비교할 수 있습니다."
     },
     {
      "q": "보고서가 실시간인가요?",
      "a": "네, 거래가 발생하면 모든 데이터가 실시간으로 업데이트됩니다."
     }
    ],
    "ctaH": "숫자를 명확하게 확인하세요"
   }
  }
 },
 {
  "key": "waiter-app",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "ofitsiant-dasturi",
   "ru": "programma-dlya-ofitsianta",
   "en": "waiter-app",
   "ko": "waiter-app"
  },
  "content": {
   "uz": {
    "title": "Ofitsiant uchun dastur — Buyurtmalarni tezda oling",
    "desc": "Ofitsiantlar uchun sodda dastur: bir necha bosish bilan buyurtma oling, stolni boshqaring va hisobni ajrating — planshetda yoki telefonda.",
    "name": "Ofitsiant dasturi",
    "h1": "Ofitsiant uchun dastur — buyurtmalarni tezda oling",
    "lead": "Sodda interfeys: bir necha bosish bilan buyurtma oling, stolni boshqaring va hisobni ajrating — planshetda yoki telefonda.",
    "probH": "Nima uchun ofitsiant dasturi kerak?",
    "prob": [
     {
      "t": "Sekin xizmat",
      "d": "Ofitsiant har safar oshxonaga yugurishi yoki qo'lda yozishi kerak — vaqt ketadi."
     },
     {
      "t": "Xatolar",
      "d": "Qo'lda yozilgan buyurtmalar noto'g'ri bo'lishi mumkin — miqdor yoki tarkibda."
     },
     {
      "t": "Hisob ajratish qiyin",
      "d": "Bitta hisobdan ajratish yoki bir nechta stolni birlashtirish — qo'lda hisob-kitob kerak."
     }
    ],
    "featH": "Octopos ofitsiantlar uchun nima qiladi?",
    "featP": "Sodda grid interfeysi — yangi xodimlar bir necha daqiqada o'rganadi.",
    "feat": [
     {
      "t": "Tezkor buyurtma olish",
      "d": "Taomlarni kategoriyalar bo'yicha topib, bir bosish bilan qo'shing."
     },
     {
      "t": "Stol boshqaruvi",
      "d": "Qaysi stol bo'sh, qaysi biri band — rang bilan ko'rinadi."
     },
     {
      "t": "Hisob ajratish",
      "d": "Bitta bosish bilan hisobni ajrating yoki birlashtiring."
     },
     {
      "t": "Oshxonaga avtomatik",
      "d": "Buyurtma berilishi bilan oshxonaga tushadi — qo'lda yozish shart emas."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Planshetni bering",
      "d": "Har qanday planshet yoki telefon."
     },
     {
      "t": "Qisqacha ko'rsating",
      "d": "Sodda interfeys — 5 daqiqada o'rganadi."
     },
     {
      "t": "Ofitsiant ishni boshlasin",
      "d": "Darhol buyurtma qabul qila boshlaydi."
     }
    ],
    "faq": [
     {
      "q": "Ofitsiant dasturi nima?",
      "a": "Ofitsiantlar uchun oddiy dastur — buyurtma qabul qilish, stol almashtirish va chek chiqarish."
     },
     {
      "q": "O'rganish qiyinmi?",
      "a": "Yo'q, 5 daqiqada o'rganadi. Intfeys juda sodda va tushunarli."
     },
     {
      "q": "Qanday qurilmalarda ishlaydi?",
      "a": "Har qanday planshet yoki telefon — iOS va Android."
     }
    ],
    "ctaH": "Ofitsiantlar uchun dasturni sinab ko'ring"
   },
   "ru": {
    "title": "Программа для официанта — Принимайте заказы быстро",
    "desc": "Простая программа для официанта: принимайте заказы в пару касаний, управляйте столами и разделяйте счёт — на планшете или телефоне.",
    "name": "Программа для официанта",
    "h1": "Программа для официанта — принимайте заказы быстро",
    "lead": "Простой интерфейс: принимайте заказы в пару касаний, управляйте столами и разделяйте счёт — на планшете или телефоне.",
    "probH": "Зачем нужна программа для официанта?",
    "prob": [
     {
      "t": "Медленный сервис",
      "d": "Официант бегает на кухню или записывает вручную — время теряется."
     },
     {
      "t": "Ошибки",
      "d": "Записанные от руки заказы могут быть неверными — в количестве или составе."
     },
     {
      "t": "Сложно разделить счёт",
      "d": "Разделить один счёт или объединить несколько столов — вручную долго."
     }
    ],
    "featH": "Что делает Octopos для официантов?",
    "featP": "Простой сеточный интерфейс — новые сотрудники освоят за пару минут.",
    "feat": [
     {
      "t": "Быстрый приём заказов",
      "d": "Находите блюда по категориям и добавляйте одним касанием."
     },
     {
      "t": "Управление столами",
      "d": "Какой стол свободен, какой занят — видно по цвету."
     },
     {
      "t": "Разделение счёта",
      "d": "Одним касанием разделите или объедините счёт."
     },
     {
      "t": "Автоматически на кухню",
      "d": "Заказ сразу уходит на кухню — писать от руки не нужно."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Выдайте планшет",
      "d": "Любой планшет или телефон."
     },
     {
      "t": "Покажите за 5 минут",
      "d": "Простой интерфейс — освоится за 5 минут."
     },
     {
      "t": "Официант начинает работу",
      "d": "Сразу начинает принимать заказы."
     }
    ],
    "faq": [
     {
      "q": "Что такое программа для официанта?",
      "a": "Простое приложение для официантов — приём заказов, замена столов и печать чеков."
     },
     {
      "q": "Сложно ли освоить?",
      "a": "Нет, 5 минут — и официант работает. Интерфейс максимально простой."
     },
     {
      "q": "На каких устройствах работает?",
      "a": "Любой планшет или телефон — iOS и Android."
     }
    ],
    "ctaH": "Попробуйте программу для официанта"
   },
   "en": {
    "title": "Waiter App — Take orders quickly",
    "desc": "Simple app for waiters: take orders in a few taps, manage tables and split the bill — on a tablet or phone.",
    "name": "Waiter App",
    "h1": "Waiter App — take orders quickly",
    "lead": "Simple app for waiters: take orders in a few taps, manage tables and split the bill — on a tablet or phone.",
    "probH": "Why waiters need a dedicated app",
    "prob": [
     {
      "t": "Slow order taking",
      "d": "Walking back to the terminal to enter each order wastes time and keeps guests waiting."
     },
     {
      "t": "Wrong orders",
      "d": "Writing orders by hand or misremembering leads to mistakes in the kitchen."
     },
     {
      "t": "Table confusion",
      "d": "Without a clear view of which table ordered what, chaos ensues during rush hours."
     }
    ],
    "featH": "Built for the floor",
    "featP": "Designed for the pace of restaurant service — fast, reliable and simple.",
    "feat": [
     {
      "t": "Quick order entry",
      "d": "A few taps to take an order and send it straight to the kitchen. No round trips."
     },
     {
      "t": "Table management",
      "d": "See which tables are occupied, what they ordered and when — all on one screen."
     },
     {
      "t": "Bill splitting",
      "d": "Split by item, by amount or by custom share — guests choose how to pay."
     },
     {
      "t": "Offline mode",
      "d": "Orders are stored locally and sync automatically when internet returns."
     }
    ],
    "stepsH": "Get started in 3 steps",
    "steps": [
     {
      "t": "Install on tablets",
      "d": "Download the app on your staff devices — iOS or Android."
     },
     {
      "t": "Load your menu",
      "d": "Sync your existing menu or add a new one."
     },
     {
      "t": "Waiters start taking orders",
      "d": "From day one, waiters take orders directly from the table."
     }
    ],
    "faq": [
     {
      "q": "Does it work on phones?",
      "a": "Yes, on tablets and phones — iOS and Android."
     },
     {
      "q": "Can waiters split bills?",
      "a": "Yes, split by item, by amount or by custom share."
     },
     {
      "q": "Does it work offline?",
      "a": "Yes, orders are stored locally and sync when internet returns."
     }
    ],
    "ctaH": "Empower your waiters"
   },
   "ko": {
    "title": "웨이터 앱 — 빠르게 주문을 접수하세요",
    "desc": "웨이터를 위한 간단한 앱: 몇 번의 탭으로 주문을 접수하고, 좌석을 관리하고, 계산서를 분할하세요 — 태블릿이나 휴대폰에서.",
    "name": "웨이터 앱",
    "h1": "웨이터 앱 — 빠르게 주문을 접수하세요",
    "lead": "웨이터를 위한 간단한 앱: 몇 번의 탭으로 주문을 접수하고, 좌석을 관리하고, 계산서를 분할하세요 — 태블릿이나 휴대폰에서.",
    "probH": "웨이터에게 전용 앱이 필요한 이유",
    "prob": [
     {
      "t": "느린 주문 접수",
      "d": "종이 메모를 사용하면 주문 전달이 느리고 주방에 도착하기까지 시간이 걸립니다."
     },
     {
      "t": "잘못된 주문",
      "d": "수기 기록은 오류를 유발합니다. 잘못된 메뉴나 수량이 전달되면 고객 불만이 발생합니다."
     },
     {
      "t": "좌석 혼란",
      "d": "어떤 테이블이 주문을 했고 어떤 테이블이 아직 대기 중인지 파악하기 어렵습니다."
     }
    ],
    "featH": "매장에 맞게 제작",
    "featP": "웨이터의 하루를 더 빠르고 정확하게 만드는 기능들.",
    "feat": [
     {
      "t": "빠른 주문 입력",
      "d": "몇 번의 탭으로 주문을 접수하세요. 자주 사용하는 메뉴가 바로 표시됩니다."
     },
     {
      "t": "좌석 관리",
      "d": "모든 좌석의 상태를 한눈에 파악하세요. 빈 좌석, 주문 중, 계산 대기 등을 실시간으로 확인."
     },
     {
      "t": "계산서 분할",
      "d": "항목별, 금액별 또는 사용자 지정 비율별로 계산서를 손쉽게 분할하세요."
     },
     {
      "t": "오프라인 모드",
      "d": "인터넷이 끊겨도 주문은 로컬에 저장되고 연결 복귀 시 자동으로 동기화됩니다."
     }
    ],
    "stepsH": "3단계로 시작하세요",
    "steps": [
     {
      "t": "태블릿에 설치",
      "d": "태블릿이나 휴대폰에 앱을 설치하세요."
     },
     {
      "t": "메뉴 로드",
      "d": "기존 메뉴가 자동으로 동기화됩니다."
     },
     {
      "t": "웨이터가 주문 접수 시작",
      "d": "웨이터가 몇 번의 탭으로 주문을 접수합니다."
     }
    ],
    "faq": [
     {
      "q": "휴대폰에서 작동하나요?",
      "a": "네, 태블릿과 휴대폰에서 — iOS 및 Android."
     },
     {
      "q": "웨이터가 계산서를 분할할 수 있나요?",
      "a": "네, 항목별, 금액별 또는 사용자 지정 비율별로 분할할 수 있습니다."
     },
     {
      "q": "오프라인에서 작동하나요?",
      "a": "네, 주문은 로컬에 저장되고 인터넷이 복귀되면 동기화됩니다."
     }
    ],
    "ctaH": "웨이터를 지원하세요"
   }
  }
 },
 {
  "key": "fast-food-pos",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "fastfood-kassa",
   "ru": "pos-dlya-fastfuda",
   "en": "fast-food-pos",
   "ko": "fast-food-pos"
  },
  "content": {
   "uz": {
    "title": "Fast food uchun kassa dasturi — Tez xizmat uchun tez tizim",
    "desc": "Fast food va olib ketish uchun POS tizimi: tezkor buyurtma, avtomatik oshxona va real vaqt hisobotlari. Oddiy va tez ishlaydigan interfeys.",
    "name": "Fast food kassa",
    "h1": "Fast food uchun kassa dasturi — tez xizmat uchun tez tizim",
    "lead": "Fast food va olib ketish uchun mo'ljallangan POS: tezkor buyurtma, avtomatik oshxona va real vaqt hisobotlari. Oddiy interfeys — xodimlar darhol o'rganadi.",
    "probH": "Nima uchun fast food uchun alohida tizim kerak?",
    "prob": [
     {
      "t": "Navbat uzoq",
      "d": "Tez xizmat ko'rsatish kerak, lekin tizim sekin ishlasa, navbat uzayadi va mijozlar ketadi."
     },
     {
      "t": "Olib ketish aralashmasi",
      "d": "Zal va olib ketish buyurtmalari aralashadi — qaysi biri tayyor, qaysi biri kutmoqda — aniq emas."
     },
     {
      "t": "Hisobda xatolik",
      "d": "Tez ishlash kerak, lekin xatolar ortadi — noto'g'ri miqdor yoki narx."
     }
    ],
    "featH": "Octopos fast food uchun nima qiladi?",
    "featP": "Bir qadamli buyurtma, avtomatik oshxona va real vaqt holati — tezlik uchun yaratilgan.",
    "feat": [
     {
      "t": "Bir qadamli buyurtma",
      "d": "Tez-taomlarni bir bosish bilan buyurtma qiling — ko'p qadam kerak emas."
     },
     {
      "t": "Zal va olib ketish ajratmasi",
      "d": "Buyurtma turini avtomatik aniqlang — zalga yoki olib ketishga."
     },
     {
      "t": "Real vaqt hisobotlari",
      "d": "Qancha sotildi, qancha qoldi — bir zumda ko'ring."
     },
     {
      "t": "Oflayn ishlash",
      "d": "Internet uzilsa ham buyurtmalar qabul qilinadi."
     }
    ],
    "stepsH": "",
    "steps": [],
    "faq": [
     {
      "q": "Fast food uchun qanday afzalliklar bor?",
      "a": "Tez buyurtma qabul qilish, avtomatik hisob-kitob va oshxona bilan avtomatik bog'lanish."
     },
     {
      "q": "Katta hajmdagi buyurtmalarni qayta ishlaydimi?",
      "a": "Ha, bir vaqtda 50+ buyurtmani qayta ishlash qobiliyatiga ega."
     },
     {
      "q": "Yetkazib berish xizmati bilan ishlaydimi?",
      "a": "Ha, Yandex Eats, Uzum Tezkor va boshqa yetkazib berish xizmatlari bilan integratsiya."
     }
    ],
    "ctaH": "Fast food tizimini sinab ko'ring"
   },
   "ru": {
    "title": "POS-система для фастфуда — Быстрое обслуживание",
    "desc": "POS для фастфуда и навынос: быстрый заказ, автокухня и отчёты в реальном времени. Простой интерфейс — сотрудники освоятся сразу.",
    "name": "POS для фастфуда",
    "h1": "POS-система для фастфуда — быстрое обслуживание",
    "lead": "POS для фастфуда и навыноса: быстрый заказ, автокухня и отчёты в реальном времени. Простой интерфейс — сотрудники освоятся сразу.",
    "probH": "Зачем нужна отдельная система для фастфуда?",
    "prob": [
     {
      "t": "Длинная очередь",
      "d": "Нужно обслуживать быстро, но система тормозит — очередь растёт, клиенты уходят."
     },
     {
      "t": "Зал и навынос путаются",
      "d": "Заказы зала и навыноса перемешиваются — какой готов, какой ждёт — непонятно."
     },
     {
      "t": "Ошибки в расчёте",
      "d": "При быстрой работе ошибки учащаются — неверное количество или цена."
     }
    ],
    "featH": "Что делает Octopos для фастфуда?",
    "featP": "Одно касание, автокухня и статус в реальном времени — создано для скорости.",
    "feat": [
     {
      "t": "Заказ в одно касание",
      "d": "Быстрые блюда — одним нажатием, без лишних шагов."
     },
     {
      "t": "Разделение зала и навыноса",
      "d": "Система автоматически определяет тип заказа."
     },
     {
      "t": "Отчёты в реальном времени",
      "d": "Сколько продано, сколько осталось — мгновенно."
     },
     {
      "t": "Офлайн-режим",
      "d": "Заказы принимаются даже без интернета."
     }
    ],
    "stepsH": "",
    "steps": [],
    "faq": [
     {
      "q": "Какие преимущества для фастфуда?",
      "a": "Быстрый приём заказов, автоматический подсчёт и связь с кухней."
     },
     {
      "q": "Справляется ли с большим потоком?",
      "a": "Да, способен обрабатывать более 50 заказов одновременно."
     },
     {
      "q": "Интегрируется ли с доставкой?",
      "a": "Да, интеграция с Yandex Eats, Uzum Tezkor и другими сервисами доставки."
     }
    ],
    "ctaH": "Попробуйте POS для фастфуда"
   },
   "en": {
    "title": "Fast Food POS — Quick service needs a fast system",
    "desc": "POS for fast food and takeaway: quick ordering, auto-kitchen routing and real-time reports. Simple interface — staff gets it immediately.",
    "name": "Fast Food POS",
    "h1": "Fast Food POS — quick service needs a fast system",
    "lead": "Quick ordering, auto-kitchen routing and real-time reports. Simple interface — staff gets it immediately.",
    "probH": "Why fast food needs its own POS?",
    "prob": [
     {
      "t": "Speed matters",
      "d": "You need fast service, but if the system is slow, the line grows and customers leave."
     },
     {
      "t": "Order accuracy",
      "d": "Dine-in and takeaway orders get mixed up — it's unclear which is ready and which is waiting."
     },
     {
      "t": "Kitchen bottlenecks",
      "d": "Speed is needed, but errors increase — wrong quantity or price."
     }
    ],
    "featH": "Built for speed",
    "featP": "One-tap ordering, auto kitchen routing and real-time status — built for speed.",
    "feat": [
     {
      "t": "Quick order entry",
      "d": "Order fast food with a single tap — no multiple steps needed."
     },
     {
      "t": "Auto kitchen display",
      "d": "Automatically detect order type — for dine-in or takeaway."
     },
     {
      "t": "Takeaway & delivery",
      "d": "See how much was sold and what's left — instantly."
     },
     {
      "t": "Live sales dashboard",
      "d": "Orders are accepted even when the internet goes down."
     }
    ],
    "stepsH": "",
    "steps": [],
    "faq": [
     {
      "q": "Is it designed for fast food?",
      "a": "Yes, optimized for speed — large buttons, minimal taps, auto-printing."
     },
     {
      "q": "Does it handle delivery?",
      "a": "Yes, integrated with delivery aggregators and own delivery."
     },
     {
      "q": "Can I see sales in real time?",
      "a": "Yes, live dashboard shows revenue, top items and peak hours."
     }
    ],
    "ctaH": "Try the fast food POS"
   },
   "ko": {
    "title": "패스트푸드 POS — 빠른 서비스를 위한 빠른 시스템",
    "desc": "패스트푸드 및 포장용 POS: 빠른 주문, 자동 주방 라우팅 및 실시간 보고서. 간단한 인터페이스 — 직원이 즉시 익힐 수 있습니다.",
    "name": "패스트푸드 POS",
    "h1": "패스트푸드 POS — 빠른 서비스를 위한 빠른 시스템",
    "lead": "빠른 주문, 자동 주방 라우팅 및 실시간 보고서. 간단한 인터페이스 — 직원이 즉시 익힐 수 있습니다.",
    "probH": "패스트푸드에 자체 POS가 필요한 이유",
    "prob": [
     {
      "t": "속도가 중요",
      "d": "빠른 서비스가 필요하지만 시스템이 느리면 줄이 길어지고 고객이 떠납니다."
     },
     {
      "t": "주문 정확도",
      "d": "매장 주문과 포장 주문이 섞입니다 — 어떤 것이 준비되었고 어떤 것이 대기 중인지 불분명합니다."
     },
     {
      "t": "주방 병목",
      "d": "속도가 필요하지만 오류가 증가합니다 — 잘못된 수량이나 가격."
     }
    ],
    "featH": "속도를 위해 제작",
    "featP": "한 번의 탭으로 주문, 자동 주방 라우팅 및 실시간 상태 — 속도를 위해 제작되었습니다.",
    "feat": [
     {
      "t": "빠른 주문 입력",
      "d": "한 번의 탭으로 패스트푸드를 주문합니다 — 여러 단계가 필요 없습니다."
     },
     {
      "t": "자동 주방 디스플레이",
      "d": "주문 유형을 자동으로 감지합니다 — 매장 또는 포장용."
     },
     {
      "t": "포장 및 배달",
      "d": "얼마나 팔렸고 얼마나 남았는지 즉시 확인할 수 있습니다."
     },
     {
      "t": "실시간 매출 대시보드",
      "d": "인터넷이 끊겨도 주문이 접수됩니다."
     }
    ],
    "stepsH": "",
    "steps": [],
    "faq": [
     {
      "q": "패스트푸드에 특화되어 있나요?",
      "a": "네, 속도에 최적화되어 있습니다 — 큰 버튼, 최소한의 탭, 자동 출력."
     },
     {
      "q": "배달도 되나요?",
      "a": "네, 배달 에이전시 및 자체 배달과 연동됩니다."
     },
     {
      "q": "실시간으로 매출을 볼 수 있나요?",
      "a": "네, 실시간 대시보드에서 매출, 인기 메뉴 및 피크 시간을 확인할 수 있습니다."
     }
    ],
    "ctaH": "패스트푸드 POS를 체험하세요"
   }
  }
 },
 {
  "key": "order-management",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "buyurtma-boshqaruvi",
   "ru": "upravleniye-zakazami",
   "en": "order-management",
   "ko": "order-management"
  },
  "content": {
   "uz": {
    "title": "Buyurtma boshqaruvi — Har bir qadam nazorat ostida",
    "desc": "Buyurtmalarni mehmon telefonidan orqa ofisgacha kuzating. Har bir ilova uni keyingisiga avtomatik uzatadi — hech bir tiket yo'qolmaydi.",
    "name": "Buyurtma boshqaruvi",
    "h1": "Buyurtma boshqaruvi — har bir qadam nazorat ostida",
    "lead": "Bitta buyurtmani mehmon telefonidan orqa ofisgacha kuzating. Har bir ilova uni keyingisiga avtomatik uzatadi — hech bir tiket yo'qolmaydi.",
    "probH": "Nima uchun buyurtma boshqaruvi kerak?",
    "prob": [
     {
      "t": "Tiketlar yo'qoladi",
      "d": "Qog'oz tiketlar chiqib ketadi yoki yo'qoladi. Natijada buyurtma bajarilmaydi."
     },
     {
      "t": "Qayta kiritish",
      "d": "Bitta buyurtmani bir nechta joyga qayta kiritish kerak — vaqtni oladi va xatolarga olib keladi."
     },
     {
      "t": "Kechikishlar",
      "d": "Buyurtma kechikadi, lekin qachon tayyorligini aniq bilmaysiz."
     }
    ],
    "featH": "Octopos buyurtmalarni qanday boshqaradi?",
    "featP": "Bitta buyurtma — barcha nuqtalar sinxron. Hech qanday qayta kiritish yo'q.",
    "feat": [
     {
      "t": "Avtomatik sinxronlash",
      "d": "Mehmon buyurtma berganda, u darhol POS, oshxona va Dash'ga tushadi."
     },
     {
      "t": "Holat kuzatuvi",
      "d": "Yangi → jarayonda → tayyor — har bir qadam ko'rinadi."
     },
     {
      "t": "Sabab bilan bekor qilish",
      "d": "Har bir bekor qilish sababi bilan qayd etiladi — nazorat to'liq."
     },
     {
      "t": "Oflayn ishlash",
      "d": "Internet uzilsa ham buyurtmalar qabul qilinadi — ulanish tiklanishda sinxronlanadi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Tizimni sozlang",
      "d": "Menyu va stollarni kiriting."
     },
     {
      "t": "Jamoa ishni boshlasin",
      "d": "Ofitsiantlar va oshxona darhol ishlaydi."
     },
     {
      "t": "Buyurtmalarni kuzating",
      "d": "Har bir buyurtmaning holati real vaqtda ko'rinadi."
     }
    ],
    "faq": [
     {
      "q": "Buyurtmalar qanday qabul qilinadi?",
      "a": "Ofitsiantlar planshet orqali, mehmonlar QR menyu orqali — ikkala yo'nalishda."
     },
     {
      "q": "Buyurtma holatini kuzatish mumkinmi?",
      "a": "Ha, har bir buyurtmaning holati real vaqtda ko'rinadi — qabul qilindi, tayyorlanmoqda, yetkazildi."
     },
     {
      "q": "Bekor qilinsa nima bo'ladi?",
      "a": "Bekor qilingan buyurtma tizimda qayd etiladi va boshqaruvchi xabardor qilinadi."
     }
    ],
    "ctaH": "Buyurtmalarni boshqaring"
   },
   "ru": {
    "title": "Управление заказами — Контроль на каждом этапе",
    "desc": "Отслеживайте заказ от телефона гостя до бэк-офиса. Каждое приложение передаёт его дальше автоматически — ни один тикет не потеряется.",
    "name": "Управление заказами",
    "h1": "Управление заказами — контроль на каждом этапе",
    "lead": "Отслеживайте заказ от телефона гостя до бэк-офиса. Каждое приложение передаёт его дальше автоматически — ни один тикет не потеряется.",
    "probH": "Зачем нужно управление заказами?",
    "prob": [
     {
      "t": "Тикеты теряются",
      "d": "Бумажные тикеты рвутся или теряются. В результате заказ не выполняется."
     },
     {
      "t": "Повторный ввод",
      "d": "Один заказ нужно ввести в несколько мест — это отнимает время и вызывает ошибки."
     },
     {
      "t": "Задержки",
      "d": "Заказ задерживается, но когда будет готов — непонятно."
     }
    ],
    "featH": "Как Octopos управляет заказами?",
    "featP": "Один заказ — все точки синхронизированы. Повторный ввод исключён.",
    "feat": [
     {
      "t": "Автосинхронизация",
      "d": "Гость заказал — он сразу появляется в POS, кухне и Dash."
     },
     {
      "t": "Отслеживание статуса",
      "d": "Новый → в работе → готов — каждый шаг виден."
     },
     {
      "t": "Отмена с причиной",
      "d": "Каждая отмена фиксируется с причиной — полный контроль."
     },
     {
      "t": "Офлайн-режим",
      "d": "Заказы принимаются даже без интернета — синхронизация при восстановлении."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Настройте систему",
      "d": "Внесите меню и столы."
     },
     {
      "t": "Команда начинает работу",
      "d": "Официанты и кухня сразу работают."
     },
     {
      "t": "Отслеживайте заказы",
      "d": "Статус каждого заказа виден в реальном времени."
     }
    ],
    "faq": [
     {
      "q": "Как принимаются заказы?",
      "a": "Официанты через планшет, гости через QR меню — оба направления."
     },
     {
      "q": "Можно ли отслеживать статус заказа?",
      "a": "Да, статус каждого заказа виден в реальном времени."
     },
     {
      "q": "Что происходит при отмене?",
      "a": "Отменённый заказ фиксируется в системе, и управляющий уведомляется."
     }
    ],
    "ctaH": "Управляйте заказами"
   },
   "en": {
    "title": "Order Management — Control at every step",
    "desc": "Track an order from the guest's phone to the back office. Each app passes it along automatically — no ticket gets lost.",
    "name": "Order Management",
    "h1": "Order Management — control at every step",
    "lead": "Track a single order from the guest's phone to the back office. Each app passes it along automatically — no ticket gets lost.",
    "probH": "Why do you need order management?",
    "prob": [
     {
      "t": "Tickets get lost",
      "d": "Paper tickets fall out or get lost. As a result, orders go unfulfilled."
     },
     {
      "t": "Re-entry",
      "d": "A single order needs to be re-entered in multiple places — it takes time and leads to errors."
     },
     {
      "t": "Delays",
      "d": "Orders are delayed, but you don't know exactly when they'll be ready."
     }
    ],
    "featH": "How Octopos manages orders?",
    "featP": "A single order — all points synchronized. No re-entry needed.",
    "feat": [
     {
      "t": "Auto sync",
      "d": "When a guest places an order, it instantly appears in POS, kitchen and Dash."
     },
     {
      "t": "Status tracking",
      "d": "New → in progress → ready — every step is visible."
     },
     {
      "t": "Cancellation with reason",
      "d": "Every cancellation is logged with a reason — full control."
     },
     {
      "t": "Offline mode",
      "d": "Orders are accepted even when the internet goes down — they sync when connection is restored."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Set up the system",
      "d": "Add menu and tables."
     },
     {
      "t": "Team starts working",
      "d": "Waiters and kitchen start working immediately."
     },
     {
      "t": "Track orders",
      "d": "Every order status is visible in real time."
     }
    ],
    "faq": [
     {
      "q": "How are orders taken?",
      "a": "Waiters via tablet, guests via QR menu — both channels."
     },
     {
      "q": "Can I track order status?",
      "a": "Yes, every order's status is visible in real time — received, preparing, delivered."
     },
     {
      "q": "What happens if an order is cancelled?",
      "a": "Cancelled orders are logged in the system and the manager is notified."
     }
    ],
    "ctaH": "Manage your orders"
   },
   "ko": {
    "title": "주문 관리 — 모든 단계에서 통제",
    "desc": "게스트의 휴대폰에서 백 오피스까지 주문을 추적하세요. 각 앱이 자동으로 다음 앱으로 전달합니다 — 티켓이 분실되지 않습니다.",
    "name": "주문 관리",
    "h1": "주문 관리 — 모든 단계에서 통제하세요",
    "lead": "게스트의 휴대폰에서 백 오피스까지 단일 주문을 추적하세요. 각 앱이 자동으로 전달합니다 — 티켓이 분실되지 않습니다.",
    "probH": "주문 관리가 필요한 이유",
    "prob": [
     {
      "t": "티켓 분실",
      "d": "종이 티켓이 빠지거나 분실됩니다. 결과적으로 주문이 이행되지 않습니다."
     },
     {
      "t": "재입력",
      "d": "단일 주문을 여러 곳에 다시 입력해야 합니다 — 시간이 걸리고 오류가 발생합니다."
     },
     {
      "t": "지연",
      "d": "주문이 지연되지만 언제 준비되는지 정확히 알 수 없습니다."
     }
    ],
    "featH": "Octopos가 주문을 관리하는 방법",
    "featP": "단일 주문 — 모든 지점이 동기화됩니다. 재입력이 필요 없습니다.",
    "feat": [
     {
      "t": "자동 동기화",
      "d": "게스트가 주문하면 POS, 주방 및 Dash에 즉시 나타납니다."
     },
     {
      "t": "상태 추적",
      "d": "신규 → 진행 중 → 준비 완료 — 모든 단계가 표시됩니다."
     },
     {
      "t": "사유별 취소",
      "d": "모든 취소는 사유와 함께 기록됩니다 — 완전한 통제."
     },
     {
      "t": "오프라인 모드",
      "d": "인터넷이 끊겨도 주문이 접수됩니다 — 연결이 복구되면 동기화됩니다."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "시스템 설정",
      "d": "메뉴와 좌석을 추가합니다."
     },
     {
      "t": "팀이 작업 시작",
      "d": "웨이터와 주방이 즉시 작업을 시작합니다."
     },
     {
      "t": "주문 추적",
      "d": "모든 주문 상태가 실시간으로 표시됩니다."
     }
    ],
    "faq": [
     {
      "q": "주문은 어떻게 접수되나요?",
      "a": "웨이터는 태블릿을 통해, 게스트는 QR 메뉴를 통해 — 두 채널에서."
     },
     {
      "q": "주문 상태를 추적할 수 있나요?",
      "a": "네, 모든 주문 상태를 실시간으로 확인할 수 있습니다 — 접수, 조리 중, 배달 완료."
     },
     {
      "q": "주문이 취소되면 어떻게 되나요?",
      "a": "취소된 주문은 시스템에 기록되고 관리자에게 알림이 갑니다."
     }
    ],
    "ctaH": "주문을 관리하세요"
   }
  }
 },
 {
  "key": "bill-management",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "hisob-tartibi",
   "ru": "poryadok-v-uchete",
   "en": "bill-management",
   "ko": "bill-management"
  },
  "content": {
   "uz": {
    "title": "Hisob tartibi — Restoran hisobini nazorat qilish",
    "desc": "Restorandagi barcha jarayonlarning shaffofligi va aniq hisobi. Inson omilini kamaytiring, kassa va omborni mukammal bog'lang. Octopos bilan buyurtmalardan hisobotgacha har qadam nazorat ostida.",
    "name": "Hisob tartibi",
    "h1": "Restorandagi barcha jarayonlarning shaffofligi va aniq hisobi",
    "lead": "Inson omilini kamaytiring: kassa va omborni mukammal bog'lang. Har bir buyurtma, har bir hisob-kitob va har bir qoldiq real vaqtda ko'rinadi — taxminlar, xatolar va chalkashliklar yo'qoladi.",
    "probH": "Nima uchun restoranlar hisobda qiyinchilikka duch keladi?",
    "prob": [
     {
      "t": "Qo'lda kiritish xatolari",
      "d": "Ofitsiantlar buyurtmani qo'lda kiritganda miqdor, narx va tarkibda adashishlar yuz beradi. Bu bevosita hisob-kitobga ta'sir qiladi."
     },
     {
      "t": "Hisob-kitobda nomuvofiqlik",
      "d": "Kassa va ombor orasidagi bog'lanish yo'q bo'lsa, chiqimlar va qoldiqlar o'zaro mos kelmaydi. Buni aniqlash kech bo'lishi mumkin."
     },
     {
      "t": "Ko'zgu yo'q",
      "d": "Real vaqtda nima sodir bo'layotganini ko'rmagan egalar, faqat kun oxiridagi hisobotga tayanadi — va u ham har doim to'liq emas."
     }
    ],
    "featH": "Shaffoflik va aniq hisob — bitta tizimda",
    "featP": "Octopos har bir operatsiyani avtomatik qayd etadi. Siz istalgan vaqtda, istalgan joydan nazorat qilishingiz mumkin.",
    "feat": [
     {
      "t": "Amaliyotlar nazorati",
      "d": "Cheklarni barcha o'zgartirish va bekor qilishlar tizimda qayd etiladi va menejer tasdiqlashini talab qiladi. Har bir harakat iz qoldiradi."
     },
     {
      "t": "Aniq ombor hisobi",
      "d": "Har bir savdo paytida texnologik xaritalar bo'yicha mahsulotlarni avtomatik hisobdan chiqarish. Ombordagi qoldiq doimo real vaqtga mos."
     },
     {
      "t": "Real vaqtli hisobotlar",
      "d": "Daromad, chiqim va foyda tendentsiyalari bir zumda ko'rinadi. Kun, hafta yoki oy bo'yicha tahlil — bitta bosing."
     },
     {
      "t": "Ruxsatsiz o'zgarishlarni cheklash",
      "d": "Har bir xodim faqat o'ziga tegishli funksiyalarga kirishadi. Katta miqdordagi tranzaksiyalar yoki o'zgartirishlar avtomatik bloklanadi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Menyu va stollarni kiriting",
      "d": "Bir marta sozlang — tizim o'zi qolganini qiladi."
     },
     {
      "t": "Jamoa ishni boshlasin",
      "d": "Ofitsiantlar va oshxona darhol buyurtma qabul qila boshlaydi."
     },
     {
      "t": "Hisobotlarni ko'ring",
      "d": "Real vaqtda daromad, qoldiq va foydani kuzating."
     }
    ],
    "faq": [
     {
      "q": "Nima uchun qo'lda hisob-kitob xavfli?",
      "a": "Qo'lda hisob-kitob inson omiliga bog'liq — xatoliklar va nomuvofiqliklar yuzaga keladi. Octopos avtomatik ravishda barcha operatsiyalarni qayd etadi."
     },
     {
      "q": "Octopos boshqa POS tizimlaridan qanday farq qiladi?",
      "a": "Octopos faqat kasadan iborat emas — u ombor, oshxona, hisobotlar va boshqaruvni bitta platformada birlashtiradi."
     },
     {
      "q": "Bepul sinov muddati bormi?",
      "a": "Ha, 30 kun bepul sinov mavjud. Karta talab qilinmaydi."
     }
    ],
    "ctaH": "Restoraningizni nazorat ostiga oling"
   },
   "ru": {
    "title": "Порядок в учёте — Контроль ресторана без хаоса",
    "desc": "Исключите человеческий фактор и хаос в учёте ресторана. Полный контроль над расходами и остатками на складе в реальном времени. Octopos — от заказа до отчёта.",
    "name": "Порядок в учёте",
    "h1": "Исключите человеческий фактор и хаос в учёте ресторана",
    "lead": "Полный контроль над расходами и остатками на складе в реальном времени. Каждый заказ, каждая операция и каждый остаток видны немедленно — без догадок, ошибок и разногласий.",
    "probH": "Почему рестораны теряют контроль над учётом?",
    "prob": [
     {
      "t": "Ручной ввод с ошибками",
      "d": "Официанты вводят заказы вручную — с ошибками в количестве, цене и составе. Это напрямую влияет на итоговый расчёт."
     },
     {
      "t": "Расхождения в расчётах",
      "d": "Без связки кассы и склада расходы и остатки не совпадают. Обнаружить расхождение удаётся слишком поздно."
     },
     {
      "t": "Отсутствие видимости",
      "d": "Владелец, не видящий происходящее в реальном времени, опирается лишь на итоговый отчёт за день — и тот не всегда полон."
     }
    ],
    "featH": "Прозрачность и точный учёт — в одной системе",
    "featP": "Octopos автоматически фиксирует каждую операцию. Вы можете контролировать всё из любого места в любое время.",
    "feat": [
     {
      "t": "Контроль операций",
      "d": "Все изменения и отмены чеков фиксируются в системе и требуют подтверждения управляющего. Каждое действие оставляет след."
     },
     {
      "t": "Точный складской учёт",
      "d": "Автоматическое списание ингредиентов по техкартам при каждой продаже. Остатки на складе всегда соответствуют реальности."
     },
     {
      "t": "Отчёты в реальном времени",
      "d": "Выручка, расходы и прибыль видны мгновенно. Тренды за день, неделю или месяц — в один клик."
     },
     {
      "t": "Ограничение несанкционированных изменений",
      "d": "Каждый сотрудник имеет доступ только к своим функциям. Крупные транзакции или правки автоматически блокируются."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Настройте меню и столы",
      "d": "Один раз внесите данные — система сделает остальное."
     },
     {
      "t": "Запустите команду",
      "d": "Официанты и кухня сразу начинают принимать заказы."
     },
     {
      "t": "Смотрите отчёты",
      "d": "Выручка, остатки и прибыль — всё в реальном времени."
     }
    ],
    "faq": [
     {
      "q": "Зачем нужен автоматический учёт?",
      "a": "Ручной учёт зависит от человека — ошибки и расхождения неизбежны. Octopos автоматически фиксирует все операции."
     },
     {
      "q": "Чем Octopos отличается от других POS?",
      "a": "Octopos — это не просто касса: склад, кухня, отчёты и управление на одной платформе."
     },
     {
      "q": "Есть ли бесплатный пробный период?",
      "a": "Да, 30 дней бесплатно. Карта не требуется."
     }
    ],
    "ctaH": "Возьмите ресторан под контроль"
   },
   "en": {
    "title": "Bill Management — Keep your restaurant accounts in order",
    "desc": "Transparent processes and accurate accounting in your restaurant. Reduce human error, connect your register and inventory seamlessly. With Octopos, every step from orders to reports is under control.",
    "name": "Bill Management",
    "h1": "Transparent processes and accurate accounting for your restaurant",
    "lead": "Reduce human error: connect your register and inventory seamlessly. Every order, every calculation and every balance is visible in real time — no more guesswork, errors or confusion.",
    "probH": "Why do restaurants struggle with accounting?",
    "prob": [
     {
      "t": "Manual entry errors",
      "d": "When waiters enter orders manually, mistakes in quantity, price and ingredients happen. This directly affects accounting."
     },
     {
      "t": "Accounting mismatches",
      "d": "Without a link between register and inventory, expenses and balances don't match. It may be too late to detect."
     },
     {
      "t": "No real-time visibility",
      "d": "Owners who can't see what's happening in real time rely only on end-of-day reports — which are never complete."
     }
    ],
    "featH": "Transparency and accuracy — in one system",
    "featP": "Octopos automatically records every transaction. You can check from anywhere, anytime.",
    "feat": [
     {
      "t": "Transaction control",
      "d": "All modifications and cancellations on receipts are logged in the system and require manager approval. Every action leaves a trace."
     },
     {
      "t": "Accurate inventory tracking",
      "d": "Products are automatically deducted from inventory with each sale based on tech cards. Inventory levels are always up to date."
     },
     {
      "t": "Real-time reports",
      "d": "Revenue, expenses and profit trends are visible instantly. Analyze by day, week or month — one click away."
     },
     {
      "t": "Restrict unauthorized changes",
      "d": "Each employee only accesses their assigned functions. Large transactions or changes are automatically blocked."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Add menu and tables",
      "d": "Set up once — the system handles the rest."
     },
     {
      "t": "Team starts working",
      "d": "Waiters and kitchen start taking orders immediately."
     },
     {
      "t": "View reports",
      "d": "Monitor revenue, balances and profit in real time."
     }
    ],
    "faq": [
     {
      "q": "Why is manual accounting risky?",
      "a": "Manual accounting relies on human effort — errors and discrepancies occur. Octopos automatically records all operations."
     },
     {
      "q": "How does Octopos differ from other POS systems?",
      "a": "Octopos isn't just a register — it combines inventory, kitchen, reports and management in one platform."
     },
     {
      "q": "Is there a free trial?",
      "a": "Yes, 30-day free trial available. No credit card required."
     }
    ],
    "ctaH": "Take control of your restaurant"
   },
   "ko": {
    "title": "계산 관리 — 레스토랑 회계를 정리하세요",
    "desc": "레스토랑의 모든 과정을 투명하고 정확하게 관리하세요. 인건비를 줄이고, 매장과 재고를 완벽하게 연결하세요. Octopos로 주문부터 보고서까지 모든 단계를 통제하세요.",
    "name": "계산 관리",
    "h1": "계산 관리 — 레스토랑 회계를 정리하세요",
    "lead": "인건비를 줄이고, 매장과 재고를 완벽하게 연결하세요. 모든 주문, 계산 및 재고가 실시간으로 표시됩니다 — 더 이상의 추측, 오류 또는 혼란이 없습니다.",
    "probH": "레스토랑이 회계에 어려움을 겪는 이유",
    "prob": [
     {
      "t": "수기 입력 오류",
      "d": "웨이터가 주문을 수동으로 입력하면 수량, 가격 및 재료에서 오류가 발생합니다. 이는 회계에 직접적인 영향을 미칩니다."
     },
     {
      "t": "회계 불일치",
      "d": "매장과 재고가 연결되지 않으면 비용과 잔액이 일치하지 않습니다. 발견하기에는 이미 늦을 수 있습니다."
     },
     {
      "t": "실시간 시야 부족",
      "d": "실시간으로 무슨 일이 일어나고 있는지 볼 수 없는 오너는 하루 마감 보고서에만 의존합니다 — 완전하지 않습니다."
     }
    ],
    "featH": "투명성과 정확성 — 하나의 시스템에서",
    "featP": "Octopos는 모든 거래를 자동으로 기록합니다. 언제 어디서나 확인할 수 있습니다.",
    "feat": [
     {
      "t": "거래 통제",
      "d": "영수증의 모든 수정 및 취소는 시스템에 기록되며 관리자 승인이 필요합니다. 모든 작업은 흔적을 남깁니다."
     },
     {
      "t": "정확한 재고 추적",
      "d": "각 판매 시 기술 카드에 따라 제품이 자동으로 재고에서 차감됩니다. 재고 수준은 항상 최신 상태를 유지합니다."
     },
     {
      "t": "실시간 보고서",
      "d": "수익, 비용 및 이익 추세를 즉시 확인할 수 있습니다. 일, 주 또는 월별로 분석하세요 — 클릭 한 번이면 됩니다."
     },
     {
      "t": "무단 변경 제한",
      "d": "각 직원은 할당된 기능에만 접근합니다. 큰 거래나 변경은 자동으로 차단됩니다."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "메뉴와 좌석 추가",
      "d": "한 번 설정하면 시스템이 나머지를 처리합니다."
     },
     {
      "t": "팀이 작업 시작",
      "d": "웨이터와 주방이 즉시 주문을 접수하기 시작합니다."
     },
     {
      "t": "보고서 확인",
      "d": "수익, 잔액 및 이익을 실시간으로 모니터링합니다."
     }
    ],
    "faq": [
     {
      "q": "수기 회계가 위험한 이유는?",
      "a": "수기 회계는 인력에 의존합니다 — 오류와 불일치가 발생합니다. Octopos는 모든 거래를 자동으로 기록합니다."
     },
     {
      "q": "Octopos는 다른 POS 시스템과 어떻게 다른가요?",
      "a": "Octopos는 단순한 계산대가 아닙니다 — 재고, 주방, 보고서 및 관리를 하나의 플랫폼에서 통합합니다."
     },
     {
      "q": "무료 체험이 있나요?",
      "a": "네, 30일 무료 체험이 가능합니다. 신용카드가 필요 없습니다."
     }
    ],
    "ctaH": "레스토랑을 통제하세요"
   }
  }
 },
 {
  "key": "reducing-shortages",
  "app": "dash",
  "slugs": {
   "uz": "kamomadni-yoqotish",
   "ru": "borba-s-nedostachey",
   "en": "reducing-shortages",
   "ko": "reducing-shortages"
  },
  "content": {
   "uz": {
    "title": "Kafedagi kamomadni yo'qotish — Har bir mahsulot hisobda",
    "desc": "Avtomatik ombor hisobi va real vaqt nazorati — kamomadlar sezilarli kamayadi. Har bir mahsulot hisobda.",
    "name": "Kamomadni yo'qotish",
    "h1": "Kafedagi kamomadni yo'qotish",
    "lead": "Har bir mahsulot hisobda — ortiqcha sarflarga joy yo'q. Avtomatik ombor hisobi va real vaqt nazorati bilan kamomadlar sezilarli kamayadi.",
    "probH": "Nima uchun restoranlar kamomadga duch keladi?",
    "prob": [
     {
      "t": "Omborda nazorat yo'q",
      "d": "Qayerga sarflanayotgani noma'lum — faqat buxгалтерiyada ko'rinadi."
     },
     {
      "t": "Qo'lda hisob-kitob xatolari",
      "d": "Inson omili noto'g'ri ma'lumotlarga olib keladi — kamomad sababini aniqlash qiyin."
     },
     {
      "t": "Oldindan bashorat qilib bo'lmaydi",
      "d": "Qaysi mahsulot tugayotgani va qachon buyurtma qilish kerakligini oldindan bilish mumkin emas."
     }
    ],
    "featH": "Octopos qanday yordam beradi?",
    "featP": "Avtomatik hisob-kitob va nazorat — kamomadlar o'z-o'zidan kamayadi.",
    "feat": [
     {
      "t": "Avtomatik ombor hisobi",
      "d": "Har bir sotilgan mahsulot avtomatik hisobdan chiqariladi — qo'lda hisob-kitob kerak emas."
     },
     {
      "t": "Zaxira ogohlantirishlari",
      "d": "Chegaralarni sozlang — mahsulot tugayotganini yoki sarf oshayotganini darhol bilasiz."
     },
     {
      "t": "Sarf tahlili",
      "d": "Qaysi mahsulot ko'proq sarflanayotgani va nima uchun — barcha ma'lumotlar tahlilda."
     },
     {
      "t": "Buyurtmani rejalashtirish",
      "d": "Tizim qachon va qancha buyurtma qilish kerakligini aniqlaydi — ortiqcha ham, kam ham bo'lmaydi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Mahsulotlarni qo'shing",
      "d": "Barcha mahsulotlarni va boshlang'ich qoldiqlarni tizimga kiriting."
     },
     {
      "t": "Sotish avtomatik hisobdan chiqaradi",
      "d": "Har bir sotish avtomatik ravishda ombordagi qoldiqlarni kamaytiradi."
     },
     {
      "t": "Nazorat qiling",
      "d": "Kamomadlarni oldindan ko'ring va o'z vaqtida buyurtma bering."
     }
    ],
    "faq": [
     {
      "q": "Kamomadlar qanday kamayadi?",
      "a": "Avtomatik ombor hisobi va real vaqt nazorati tufayli kamomadlar sezilarli darajada kamayadi."
     },
     {
      "q": "Qachon buyurtma qilish kerakligini bilish mumkinmi?",
      "a": "Ha, tizim ombor qoldiqlarini tahlil qilib, optimal buyurtma vaqtini aniqlaydi."
     },
     {
      "q": "Sarf tahlili bormi?",
      "a": "Ha, qaysi mahsulot ko'proq sarflanayotganini va nima uchun batafsil ko'rish mumkin."
     }
    ],
    "ctaH": "Kamomadlarni yo'qotmoqchimisiz?"
   },
   "ru": {
    "title": "Борьба с недостачей — Контроль склада ресторана",
    "desc": "Автоматический складской учёт и контроль в реальном времени. Каждый продукт на учёте — лишних списаний быть не может.",
    "name": "Борьба с недостачей",
    "h1": "Борьба с недостачей на складе ресторана",
    "lead": "Автоматический складской учёт и контроль в реальном времени. Каждый продукт на учёте — лишних списаний быть не может.",
    "probH": "Почему рестораны теряют контроль над складом?",
    "prob": [
     {
      "t": "Нет контроля на складе",
      "d": "Куда уходит продукция — неизвестно; факты видны только в бухгалтерии."
     },
     {
      "t": "Ошибки ручного учёта",
      "d": "Человеческий фактор приводит к неточным данным — найти причину недостачи сложно."
     },
     {
      "t": "Предсказать невозможно",
      "d": "Какой продукт заканчивается и когда нужно делать заказ — узнать заранее не получается."
     }
    ],
    "featH": "Что делает Octopos для борьбы с недостачей?",
    "featP": "Автоматический учёт и контроль — недостачи снижаются сами.",
    "feat": [
     {
      "t": "Автоматический складской учёт",
      "d": "Каждый проданный товар автоматически списывается со склада — ручной подсчёт не нужен."
     },
     {
      "t": "Оповещения о запасах",
      "d": "Настройте пороги — система уведомит, когда продукция заканчивается или расход превышен."
     },
     {
      "t": "Анализ расходов",
      "d": "Какой продукт тратится больше и почему — все данные в аналитике."
     },
     {
      "t": "Планирование закупок",
      "d": "Система определяет, когда и сколько заказывать — ни лишнего, ни недостающего."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Добавьте продукцию",
      "d": "Внесите все товары на складе и начальные остатки в систему."
     },
     {
      "t": "Продажи списываются автоматически",
      "d": "Каждая продажа автоматически уменьшает остатки на складе."
     },
     {
      "t": "Контролируйте",
      "d": "Предвидите недостачи и делайте заказы вовремя."
     }
    ],
    "faq": [
     {
      "q": "Как снижаются недостачи?",
      "a": "Автоматический складской учёт и контроль в реальном времени."
     },
     {
      "q": "Можно ли узнать, когда делать заказ?",
      "a": "Да, система анализирует остатки и определяет оптимальное время заказа."
     },
     {
      "q": "Есть ли анализ расходов?",
      "a": "Да, какой продукт тратится больше и почему — всё в аналитике."
     }
    ],
    "ctaH": "Хотите избавиться от недостач?"
   },
   "en": {
    "title": "Reducing Shortages — Every product accounted for",
    "desc": "Automatic inventory and real-time control — shortages decrease significantly. Every product is tracked.",
    "name": "Reducing Shortages",
    "h1": "Reducing Shortages — every product accounted for",
    "lead": "Automatic inventory and real-time control — shortages decrease significantly. Every product is tracked.",
    "probH": "Why shortages happen",
    "prob": [
     {
      "t": "Manual deduction errors",
      "d": "Staff forget to log ingredients or enter wrong quantities — stock numbers drift from reality."
     },
     {
      "t": "Theft and pilferage",
      "d": "Without accountability, products disappear — and there's no way to trace who took what."
     },
     {
      "t": "No audit trail",
      "d": "When every staff member has the same access, there's no way to hold anyone accountable."
     }
    ],
    "featH": "Eliminate shortages with automation",
    "featP": "Automatic deductions and full accountability — every product is accounted for.",
    "feat": [
     {
      "t": "Auto deduction",
      "d": "Every sale automatically deducts ingredients — no manual entry, no opportunity for errors."
     },
     {
      "t": "Staff audit trail",
      "d": "Every action is logged with the employee's name — full transparency and accountability."
     },
     {
      "t": "Real-time alerts",
      "d": "Get notified instantly when stock drops unexpectedly — catch issues before they escalate."
     },
     {
      "t": "Waste reports",
      "d": "Detailed reports show where products go — spot patterns and reduce waste over time."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Set up inventory",
      "d": "Add your ingredients and define recipes for each menu item."
     },
     {
      "t": "Link to POS",
      "d": "Connect inventory to your POS — every sale triggers automatic deductions."
     },
     {
      "t": "Watch shortages disappear",
      "d": "Track accountability in real time and watch stock accurately update."
     }
    ],
    "faq": [
     {
      "q": "How does Octopos reduce shortages?",
      "a": "Every transaction automatically deducts ingredients. No manual entry means no opportunity for theft or errors."
     },
     {
      "q": "Can I see who made changes?",
      "a": "Yes, every action is logged with the staff member's name."
     },
     {
      "q": "Does it work in real time?",
      "a": "Yes, stock levels update instantly with every sale."
     }
    ],
    "ctaH": "Stop losing money"
   },
   "ko": {
    "title": "품질 관리 — 모든 제품이 추적됩니다",
    "desc": "자동 재고 관리와 실시간 통제 — 품질이 크게 줄어듭니다. 모든 제품이 추적됩니다.",
    "name": "품질 관리",
    "h1": "품질 관리 — 모든 제품이 추적됩니다",
    "lead": "자동 재고 관리와 실시간 통제 — 품질이 크게 줄어듭니다. 모든 제품이 추적됩니다.",
    "probH": "품질이 발생하는 이유",
    "prob": [
     {
      "t": "수기 차감 오류",
      "d": "직원이 재료를 기록하거나 잘못된 수량을 입력하면 재고 수치가 실제와 달라집니다."
     },
     {
      "t": "도난 및 절도",
      "d": "책임감이 없으면 제품이 사라지고 누가 가져갔는지 추적할 방법이 없습니다."
     },
     {
      "t": "감사 기록 부족",
      "d": "모든 직원이 동일한 접근 권한을 가지면 책임을 물을 방법이 없습니다."
     }
    ],
    "featH": "자동화로 품질을 제거하세요",
    "featP": "자동 차감과 완전한 책임감 — 모든 제품이 추적됩니다.",
    "feat": [
     {
      "t": "자동 차감",
      "d": "모든 판매가 자동으로 재료를 차감합니다 — 수기 입력이 없으면 오류의 기회도 없습니다."
     },
     {
      "t": "직원 감사 기록",
      "d": "모든 작업이 직원 이름과 함께 기록됩니다 — 완전한 투명성과 책임감."
     },
     {
      "t": "실시간 알림",
      "d": "재고가 예상치 못하게 떨어지면 즉시 알림을 받습니다 — 문제가 확대되기 전에 발견합니다."
     },
     {
      "t": "낭비 보고서",
      "d": "상세한 보고서가 제품의 흐름을 보여줍니다 — 패턴을 파악하고 시간이 지남에 따라 낭비를 줄입니다."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "재고 설정",
      "d": "재료를 추가하고 각 메뉴 항목에 대한 레시피를 정의합니다."
     },
     {
      "t": "POS 연결",
      "d": "재고를 POS와 연결합니다 — 모든 판매가 자동 차감을 트리거합니다."
     },
     {
      "t": "품질이 사라지는 것을 확인하세요",
      "d": "실시간으로 책임감을 추적하고 재고가 정확하게 업데이트되는 것을 확인합니다."
     }
    ],
    "faq": [
     {
      "q": "Octopos가 품질을 줄이는 방법은?",
      "a": "모든 거래가 자동으로 재료를 차감합니다. 수기 입력이 없으면 도난이나 오류의 기회가 없습니다."
     },
     {
      "q": "누가 변경했는지 볼 수 있나요?",
      "a": "네, 모든 작업이 직원 이름과 함께 기록됩니다."
     },
     {
      "q": "실시간으로 작동하나요?",
      "a": "네, 각 판매 시 재고 수준이 즉시 업데이트됩니다."
     }
    ],
    "ctaH": "손실을 멈추세요"
   }
  }
 },
 {
  "key": "remote-cafe-management",
  "app": "dash",
  "slugs": {
   "uz": "kafeni-boshqarish",
   "ru": "distantsionnoye-upravleniye",
   "en": "remote-cafe-management",
   "ko": "remote-cafe-management"
  },
  "content": {
   "uz": {
    "title": "Kafeni telefonadan boshqarish — Har qayerdan nazorat",
    "desc": "Qayerda bo'lsangiz ham, kafengizni to'liq boshqaring. Analitika, ombor, moliya va xodimlar — real vaqtda.",
    "name": "Kafeni boshqarish",
    "h1": "Kafeni telefonadan boshqarish",
    "lead": "Ishoningizdan qat'i nazar, kafengizni har qayerdan nazorat qiling. Analitika, ombor, moliya va xodimlar — real vaqtda.",
    "probH": "Nima uchun egalar masofadan boshqarishi kerak?",
    "prob": [
     {
      "t": "Fizik mavjudlik kerak",
      "d": "Savdo hajmi, qoldiqlar va xodimlar faqat kafeda bo'lganingizda ko'rinadi."
     },
     {
      "t": "Xodimlarga ishonish qiyin",
      "d": "Nima sodir bo'layotganini bilish uchun doimiy joyda bo'lish kerak — bu mumkin emas."
     },
     {
      "t": "Tez qarorlar qiyin",
      "d": "Savdo tushib ketayotganini yoki ombor qisqarayotganini faqat kechqurun bilasiz."
     }
    ],
    "featH": "Octopos nima beradi?",
    "featP": "Barcha ma'lumotlar real vaqtda — telefon yoki kompyuteringizda.",
    "feat": [
     {
      "t": "Mobil ilova",
      "d": "iOS va Android ilova orqali istalgan vaqtda tizimga kiring."
     },
     {
      "t": "Real vaqt hisobotlari",
      "d": "Joriy savdo, qoldiqlar va xodimlar faoliyatini jonli ko'ring."
     },
     {
      "t": "Xabardorlik",
      "d": "Kritik holatlar — kam qoldiqlar, bekor qilingan cheklar — darhol xabardorlik."
     },
     {
      "t": "Xodimlarni boshqarish",
      "d": "Smenalar, ruxsatlar va kirishlarni masofadan turib belgilang."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Ilovani o'rnating",
      "d": "iOS yoki Android ga Octopos ni yuklab oling."
     },
     {
      "t": "Tizimga kiring",
      "d": "Login va parol bilan barcha ma'lumotlaringizga kiring."
     },
     {
      "t": "Nazorat qiling",
      "d": "Qayerda bo'lsangiz ham, istalgan vaqtda to'liq boshqarish."
     }
    ],
    "faq": [
     {
      "q": "Telefondan boshqarish mumkinmi?",
      "a": "Ha, iOS va Android ilova orqali istalgan vaqtda tizimga kiring."
     },
     {
      "q": "Xabardor qilish tizimi bormi?",
      "a": "Ha, kritik holatlar — kam qoldiqlar, bekor qilingan cheklar — darhol xabardor qilinadi."
     },
     {
      "q": "Xodimlarni masofadan boshqarish mumkinmi?",
      "a": "Ha, smenalar, ruxsatlar va turnirlarni masofadan turib belgilash mumkin."
     }
    ],
    "ctaH": "Kafengizni istalgan joydan boshqaringmi?"
   },
   "ru": {
    "title": "Удалённое управление кафе — Полный контроль из любого места",
    "desc": "Удалённое управление кафе с телефона: аналитика, склад, финансы и персонал — в реальном времени из любой точки мира.",
    "name": "Дистанционное управление",
    "h1": "Удалённое управление кафе с телефона",
    "lead": "Где бы вы ни были — полный контроль над вашим заведением. Аналитика, склад, финансы и персонал — в реальном времени.",
    "probH": "Почему владельцы кафе не могут контролировать всё?",
    "prob": [
     {
      "t": "Нужно присутствовать лично",
      "d": "Объём продаж, остатки и действия персонала видны только при нахождении в кафе."
     },
     {
      "t": "Доверие к персоналу — риск",
      "d": "Без возможности контролировать процессы, владелец не знает, что происходит в его заведении."
     },
     {
      "t": "Позднее принятие решений",
      "d": "Снижение продаж или уменьшение остатков на складе становится известно только к вечеру."
     }
    ],
    "featH": "Что даёт Octopos для удалённого управления?",
    "featP": "Все данные в реальном времени — на вашем телефоне или компьютере.",
    "feat": [
     {
      "t": "Мобильное приложение",
      "d": "iOS и Android приложение для доступа в систему в любое время."
     },
     {
      "t": "Отчёты в реальном времени",
      "d": "Текущие продажи, остатки и активность персонала — всё вживую."
     },
     {
      "t": "Уведомления",
      "d": "Критические ситуации — малые остатки, отменённые чеки — мгновенные оповещения."
     },
     {
      "t": "Управление персоналом",
      "d": "Смены, роли и доступы настраивайте удалённо."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Установите приложение",
      "d": "Скачайте Octopos на iOS или Android."
     },
     {
      "t": "Войдите в систему",
      "d": "Ваш логин и пароль дают доступ ко всем данным кафе."
     },
     {
      "t": "Контролируйте",
      "d": "Откуда угодно, в любое время — полное управление вашим кафе."
     }
    ],
    "faq": [
     {
      "q": "Можно ли управлять с телефона?",
      "a": "Да, через приложение iOS и Android в любое время."
     },
     {
      "q": "Есть ли система уведомлений?",
      "a": "Да, критические ситуации — мгновенные оповещения."
     },
     {
      "q": "Можно ли управлять персоналом удалённо?",
      "a": "Да, смены, роли и доступы настраиваются удалённо."
     }
    ],
    "ctaH": "Хотите управлять кафе из любой точки мира?"
   },
   "en": {
    "title": "Remote Cafe Management — Full control from anywhere",
    "desc": "Manage your cafe from your phone: analytics, inventory, finance and staff — in real time from anywhere in the world.",
    "name": "Remote Cafe Management",
    "h1": "Remote Cafe Management — full control from anywhere",
    "lead": "Manage your cafe from your phone: analytics, inventory, finance and staff — in real time from anywhere in the world.",
    "probH": "Why remote management matters",
    "prob": [
     {
      "t": "Can't be everywhere",
      "d": "When you're not on-site, you rely on phone calls and trust. Visibility disappears."
     },
     {
      "t": "Delayed decisions",
      "d": "Waiting for daily reports means reacting to yesterday's problems instead of today's."
     },
     {
      "t": "Trust issues",
      "d": "Without transparent data, you can't be sure if operations are running correctly."
     }
    ],
    "featH": "Your cafe in your pocket",
    "featP": "Full access to everything happening in your cafe — from anywhere in the world.",
    "feat": [
     {
      "t": "Live dashboard",
      "d": "Real-time sales, orders and performance — updated as it happens, on your phone."
     },
     {
      "t": "Inventory alerts",
      "d": "Get notified when stock runs low before it impacts service. Never run out unexpectedly."
     },
     {
      "t": "Staff oversight",
      "d": "See who's working, what they're doing and how performance stacks up — remotely."
     },
     {
      "t": "Financial reports",
      "d": "Revenue, expenses and profit — available anytime, anywhere, in real time."
     }
    ],
    "stepsH": "Get started in 3 steps",
    "steps": [
     {
      "t": "Connect your cafe",
      "d": "Plug in your POS and existing systems in minutes."
     },
     {
      "t": "Set up your dashboard",
      "d": "Customize views, alerts and permissions."
     },
     {
      "t": "Manage from anywhere",
      "d": "Access everything from your phone, wherever you are."
     }
    ],
    "faq": [
     {
      "q": "Can I manage from my phone?",
      "a": "Yes, the full dashboard is available on mobile."
     },
     {
      "q": "Do I need to be at the cafe?",
      "a": "No, everything is accessible remotely — sales, inventory, staff and reports."
     },
     {
      "q": "Is it secure?",
      "a": "Yes, role-based access ensures staff only see what they need."
     }
    ],
    "ctaH": "Manage your cafe remotely"
   },
   "ko": {
    "title": "원격 카페 관리 — 어디서든 완전한 통제",
    "desc": "휴대폰으로 카페를 관리하세요: 분석, 재고, 재무 및 직원 — 세계 어디서든 실시간으로.",
    "name": "원격 카페 관리",
    "h1": "원격 카페 관리 — 어디서든 완전한 통제",
    "lead": "휴대폰으로 카페를 관리하세요: 분석, 재고, 재무 및 직원 — 세계 어디서든 실시간으로.",
    "probH": "원격 관리가 중요한 이유",
    "prob": [
     {
      "t": "모든 곳에 있을 수 없음",
      "d": "여러 지점을 운영할 때 모든 매장에 동시에 있을 수는 없습니다."
     },
     {
      "t": "지연된 의사결정",
      "d": "실시간 데이터 없이 의사결정을 내리면 기회를 놓치거나 문제가 커질 수 있습니다."
     },
     {
      "t": "신뢰 문제",
      "d": "직원의 보고만 믿고 운영하면 불투명한 관리가 될 수 있습니다."
     }
    ],
    "featH": "카페가 주머니 속에",
    "featP": "언제 어디서든 카페의 모든 것을 확인하고 관리하세요.",
    "feat": [
     {
      "t": "실시간 대시보드",
      "d": "매출, 주문, 고객 수를 실시간으로 확인하세요. 지연 없이."
     },
     {
      "t": "재고 알림",
      "d": "원재료가 부족해지면 자동으로 알림을 받으세요. 품절 위기를 사전에 방지."
     },
     {
      "t": "직원 감독",
      "d": "직원의 근무 시간, 주문 처리 속도, 매출 기여도를 원격으로 모니터링하세요."
     },
     {
      "t": "재무 보고서",
      "d": "일별, 주별, 월별 재무 보고서를 자동으로 생성하고 확인하세요."
     }
    ],
    "stepsH": "3단계로 시작하세요",
    "steps": [
     {
      "t": "카페 연결",
      "d": "카페의 POS 시스템을 Octopos에 연결하세요."
     },
     {
      "t": "대시보드 설정",
      "d": "대시보드 레이아웃과 알림을 설정하세요."
     },
     {
      "t": "어디서든 관리",
      "d": "휴대폰으로 어디서든 카페를 관리하세요."
     }
    ],
    "faq": [
     {
      "q": "휴대폰으로 관리할 수 있나요?",
      "a": "네, 전체 대시보드를 모바일에서 사용할 수 있습니다."
     },
     {
      "q": "카페에 있을 필요가 없나요?",
      "a": "네, 매출, 재고, 직원 및 보고서에 원격으로 접근할 수 있습니다."
     },
     {
      "q": "보안이 되나요?",
      "a": "네, 역할 기반 접근 제어로 직원이 필요한 것만 볼 수 있습니다."
     }
    ],
    "ctaH": "카페를 원격으로 관리하세요"
   }
  }
 },
 {
  "key": "cafe-automation",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "kafe-avtomatlashtirish",
   "ru": "avtomatizatsiya-kafe",
   "en": "cafe-automation",
   "ko": "cafe-automation"
  },
  "content": {
   "uz": {
    "title": "Kafe avtomatlashtirish — Boshqaruvni soddalashtiring",
    "desc": "Kafe va restoranni avtomatlashtirish: POS, oshxona displey, QR menyu va boshqaruv paneli — bitta platformada. 30 kun bepul.",
    "name": "Kafe avtomatlashtirish",
    "h1": "Kafe avtomatlashtirish — boshqaruvni soddalashtiring",
    "lead": "Kafe va restoranni bitta platformada boshqaring — POS, oshxona displey, QR menyu va analitika. Boshlang'ich bosqichda bepul.",
    "probH": "Nima uchun kafe avtomatlashtirish kerak?",
    "prob": [
     {
      "t": "Qo'lda boshqarish",
      "d": "Hisob-kitob, buyurtmalar va ombor — hammasi qo'lda. Vaqt ketadi va xatolar yuz beradi."
     },
     {
      "t": "Chalkashliklar",
      "d": "Tizimsiz ishlaganda buyurtmalar aralashadi, hisob xato bo'ladi va nazorat qiyin."
     },
     {
      "t": "Ko'rinish yo'q",
      "d": "Daromad, qoldiq va xarajatlar real vaqtda ko'rinmasa, to'g'ri qaror qabul qilish qiyin."
     }
    ],
    "featH": "Octopos nima taklif qiladi?",
    "featP": "Beshta ilova, bitta platforma — barcha operatsiyalaringiz sinxron ishlaydi.",
    "feat": [
     {
      "t": "POS tizimi",
      "d": "Vizual zal rejasi, stol boshqaruvi va tezkor buyurtma olish — bir necha bosish bilan."
     },
     {
      "t": "Oshxona displeyi",
      "d": "Buyurtmalar avtomatik yo'naltiriladi, taymerlar va ovozli signal bilan."
     },
     {
      "t": "QR menyu",
      "d": "Mehmonlar o'zlari buyurtma beradi — ofitsiantsiz ham ishlaydi."
     },
     {
      "t": "Boshqaruv paneli",
      "d": "Daromad, ombor va hisobotlar — bitta joyda. Real vaqtda tahlil."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Dash'ni tayyorlang",
      "d": "Pozitsiyalarni qo'shing, zal rejasini chizing va xodimlarni belgilang."
     },
     {
      "t": "POS'ni ishga tushiring",
      "d": "Jamoa sodda interfeysi orqali buyurtma qabul qila boshlaydi."
     },
     {
      "t": "Oshxonani faollashtiring",
      "d": "Oshxona displeyini o'rnating va buyurtmalarni kuzating."
     }
    ],
    "faq": [
     {
      "q": "Qanday biznes turlariga mos keladi?",
      "a": "Kafelar, restoranlar, barlar, fast food va boshqa umumiy ovqatlanish maskanlari."
     },
     {
      "q": "Qurilmalar talab qilinadimi?",
      "a": "Har qanday planshet yoki kompyuter — alohida uskuna sotib olish shart emas."
     },
     {
      "q": "O'rnatish qancha vaqt oladi?",
      "a": "1-2 soat ichida tizim to'liq ishga tushiriladi."
     }
    ],
    "ctaH": "Kafengizni avtomatlashtiring"
   },
   "ru": {
    "title": "Автоматизация кафе — Упростите управление",
    "desc": "Автоматизация кафе и ресторана: POS, кухонный экран, QR-меню и панель управления — на одной платформе. Первый месяц бесплатно.",
    "name": "Автоматизация кафе",
    "h1": "Автоматизация кафе — упростите управление",
    "lead": "Управляйте кафе и рестораном на одной платформе — POS, кухонный экран, QR-меню и аналитика. Первый месяц бесплатно.",
    "probH": "Зачем автоматизировать кафе?",
    "prob": [
     {
      "t": "Ручное управление",
      "d": "Расчёты, заказы и склад — всё вручную. Это отнимает время и приводит к ошибкам."
     },
     {
      "t": "Хаос и путаница",
      "d": "Без системы заказы путаются, расчёт неверный, а контроль затруднён."
     },
     {
      "t": "Нет видимости",
      "d": "Выручка, остатки и расходы не видны в реальном времени — принимать решения трудно."
     }
    ],
    "featH": "Что предлагает Octopos?",
    "featP": "Пять приложений, одна платформа — все операции синхронизированы.",
    "feat": [
     {
      "t": "POS-система",
      "d": "Визуальный план зала, управление столами и быстрый приём заказов — в несколько касаний."
     },
     {
      "t": "Кухонный экран",
      "d": "Заказы автоматически направляются — с таймерами и звуковыми сигналами."
     },
     {
      "t": "QR-меню",
      "d": "Гости заказывают сами — работает и без официанта."
     },
     {
      "t": "Панель управления",
      "d": "Выручка, склад и отчёты — в одном месте. Аналитика в реальном времени."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Настройте Дашборд",
      "d": "Добавьте позиции, спроектируйте зал и задайте права сотрудников."
     },
     {
      "t": "Запустите POS",
      "d": "Команда сразу начнёт принимать заказы через простой интерфейс."
     },
     {
      "t": "Подключите кухню",
      "d": "Установите кухонный экран и наблюдайте за заказами."
     }
    ],
    "faq": [
     {
      "q": "Какие заведения подходят?",
      "a": "Кафе, рестораны, бары, фастфуд и другие заведения общественного питания."
     },
     {
      "q": "Нужно ли покупать оборудование?",
      "a": "Любой планшет или компьютер — покупка специального оборудования не требуется."
     },
     {
      "q": "Сколько времени занимает настройка?",
      "a": "1-2 часа — и система полностью запущена."
     }
    ],
    "ctaH": "Автоматизируйте кафе"
   },
   "en": {
    "title": "Cafe Automation — Simplify your management",
    "desc": "Automate your cafe and restaurant: POS, kitchen display, QR menu and management panel — on one platform. 30 days free.",
    "name": "Cafe Automation",
    "h1": "Cafe Automation — simplify your management",
    "lead": "POS, kitchen display, QR menu and management panel — on one platform. 30 days free.",
    "probH": "Why automate your cafe?",
    "prob": [
     {
      "t": "Too many tools",
      "d": "Billing, orders and inventory — all in different apps. It wastes time and causes errors."
     },
     {
      "t": "Manual processes",
      "d": "Without a system, orders get mixed up, bills are wrong, and control is difficult."
     },
     {
      "t": "No unified view",
      "d": "Revenue, stock and expenses not visible in real time — making decisions is hard."
     }
    ],
    "featH": "One platform, everything connected",
    "featP": "Five apps, one platform — all your operations work in sync.",
    "feat": [
     {
      "t": "POS & ordering",
      "d": "Visual floor plan, table management and quick order taking — in a few taps."
     },
     {
      "t": "Kitchen display",
      "d": "Orders are automatically routed — with timers and audio alerts."
     },
     {
      "t": "QR menu",
      "d": "Guests order themselves — works even without a waiter."
     },
     {
      "t": "Management dashboard",
      "d": "Revenue, inventory and reports — all in one place. Real-time analytics."
     }
    ],
    "stepsH": "Get started in three steps",
    "steps": [
     {
      "t": "Tell us about your cafe",
      "d": "Add menu items, design your floor plan and set up staff permissions."
     },
     {
      "t": "We set it up",
      "d": "Our team configures everything so you can start taking orders right away."
     },
     {
      "t": "Start serving smarter",
      "d": "Launch your cafe with a modern system your team will love."
     }
    ],
    "faq": [
     {
      "q": "What does cafe automation include?",
      "a": "POS, kitchen display, QR menu, inventory, reports and staff management."
     },
     {
      "q": "How long does setup take?",
      "a": "Most cafes are up and running within a day."
     },
     {
      "q": "Is training included?",
      "a": "Yes, we provide free setup assistance and training."
     }
    ],
    "ctaH": "Automate your cafe"
   },
   "ko": {
    "title": "카페 자동화 — 관리를 간소화",
    "desc": "카페와 레스토랑을 자동화하세요: POS, 주방 디스플레이, QR 메뉴 및 관리 패널 — 하나의 플랫폼에서. 30일 무료.",
    "name": "카페 자동화",
    "h1": "카페 자동화 — 관리를 간소화하세요",
    "lead": "POS, 주방 디스플레이, QR 메뉴 및 관리 패널 — 하나의 플랫폼에서. 30일 무료.",
    "probH": "카페를 자동화해야 하는 이유",
    "prob": [
     {
      "t": "너무 많은 도구",
      "d": "과금, 주문과 재고가 각각 다른 앱에 있습니다. 시간을 낭비하고 오류를 유발합니다."
     },
     {
      "t": "수기 프로세스",
      "d": "시스템이 없으면 주문이 뒤섞이고, 계산서가 잘못되고, 관리가 어려워집니다."
     },
     {
      "t": "통합된 뷰 부족",
      "d": "매출, 재고와 비용이 실시간으로 보이지 않아 의사결정이 어렵습니다."
     }
    ],
    "featH": "하나의 플랫폼, 모든것이 연결됨",
    "featP": "다섯 가지 앱, 하나의 플랫폼 — 모든 운영이 동기화됩니다.",
    "feat": [
     {
      "t": "POS 및 주문",
      "d": "시각적 매장 도면, 좌석 관리와 빠른 주문 접수 — 몇 번의 탭으로 가능합니다."
     },
     {
      "t": "주방 디스플레이",
      "d": "주문이 자동으로 라우팅됩니다 — 타이머와 오디오 알림이 포함됩니다."
     },
     {
      "t": "QR 메뉴",
      "d": "손님이 직접 주문합니다 — 웨이터 없이도 작동합니다."
     },
     {
      "t": "관리 대시보드",
      "d": "매출, 재고와 보고서가 모두 한 곳에 있습니다. 실시간 분석."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "카페에 대해 알려주세요",
      "d": "메뉴 항목을 추가하고, 매장 도면을 설계하며, 직원 권한을 설정합니다."
     },
     {
      "t": "설정해 드립니다",
      "d": "팀이 모든 것을 구성하여 즉시 주문을 접수할 수 있도록 합니다."
     },
     {
      "t": "더 스마트하게 서비스 시작",
      "d": "팀이 좋아할 현대적인 시스템으로 카페를 시작하세요."
     }
    ],
    "faq": [
     {
      "q": "카페 자동화에 무엇이 포함되나요?",
      "a": "POS, 주방 디스플레이, QR 메뉴, 재고, 보고서 및 직원 관리."
     },
     {
      "q": "설정에 얼마나 걸리나요?",
      "a": "대부분의 카페는 하루 내에 설정되고 운영됩니다."
     },
     {
      "q": "교육이 포함되나요?",
      "a": "네, 무료 설정 지원과 교육을 제공합니다."
     }
    ],
    "ctaH": "카페를 자동화하세요"
   }
  }
 },
 {
  "key": "restaurant-management",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "restoran-boshqaruvi",
   "ru": "upravleniye-restoranom",
   "en": "restaurant-management",
   "ko": "restaurant-management"
  },
  "content": {
   "uz": {
    "title": "Restoran boshqaruvi — Butun biznesni bir joydan boshqaring",
    "desc": "Ko'p filialli restoran boshqaruvi: analitika, ombor, moliya va xodimlar — bitta boshqaruv panelidan. Real vaqt.",
    "name": "Restoran boshqaruvi",
    "h1": "Restoran boshqaruvi — butun biznesni bir joydan boshqaring",
    "lead": "Analitika, ombor, moliya va xodimlar — bitta boshqaruv panelidan. Ko'p filiallarni ham boshqarishingiz mumkin.",
    "probH": "Nima uchun boshqaruv paneli kerak?",
    "prob": [
     {
      "t": "Ma'lumotlar tarqalgan",
      "d": "Hisobotlar, ombor va moliya alohida — hammasini bir joyda ko'rish qiyin."
     },
     {
      "t": "Ko'p filial",
      "d": "Bir nechta filialni boshqarish — har biri alohida Excel da bo'lsa, chalkashlik bo'ladi."
     },
     {
      "t": "Nazorat yo'q",
      "d": "Xodimlarning kirishi va ruxsatlari nazorat qilinmasa, xavfsizlik muammo bo'ladi."
     }
    ],
    "featH": "Dash nima beradi?",
    "featP": "Barcha ma'lumotlar bitta joyda — real vaqtda tahlil qilishingiz mumkin.",
    "feat": [
     {
      "t": "Real vaqtli tahlil",
      "d": "Daromad, foyda va tendentsiyalar — bir zumda ko'rinadi."
     },
     {
      "t": "Ombor va moliya",
      "d": "Qoldiq, xarajat va daromad — hammasi bitta joyda."
     },
     {
      "t": "Rol boshqaruvi",
      "d": "Har bir xodim faqat o'ziga tegishli funksiyalarga kirishadi."
     },
     {
      "t": "Ko'p filial",
      "d": "Bir nechta filialni bitta joydan boshqaring — menyu, inventar va hisobotlar."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Filiallarni qo'shing",
      "d": "Bitta yoki bir nechta filial — hammasi bitta joyda."
     },
     {
      "t": "Ma'lumotlarni kiriting",
      "d": "Menyu, ombor va xodimlarni sozlang."
     },
     {
      "t": "Boshqaring",
      "d": "Real vaqtda nazorat qiling."
     }
    ],
    "faq": [
     {
      "q": "Bitta tizim bilan nechta filialni boshqarish mumkin?",
      "a": "Cheksiz. Barcha filiallar bitta dashboard dan boshqariladi."
     },
     {
      "q": "Filiallar o'rtasidagi ma'lumotlar sinxronlanadimi?",
      "a": "Ha, barcha ma'lumotlar real vaqtda sinxronlanadi."
     },
     {
      "q": "Masofadan boshqarish mumkinmi?",
      "a": "Ha, istalgan joydan internet orqali to'liq boshqarish imkoniyati."
     }
    ],
    "ctaH": "Restoranni boshqaring"
   },
   "ru": {
    "title": "Управление рестораном — Весь бизнес в одном месте",
    "desc": "Управление сетью ресторанов: аналитика, склад, финансы и персонал — из одной панели управления. В реальном времени.",
    "name": "Управление рестораном",
    "h1": "Управление рестораном — весь бизнес в одном месте",
    "lead": "Аналитика, склад, финансы и персонал — из одной панели управления. Можно управлять и сетью ресторанов.",
    "probH": "Зачем нужна панель управления?",
    "prob": [
     {
      "t": "Данные разрознены",
      "d": "Отчёты, склад и финансы в разных местах — сложно увидеть общую картину."
     },
     {
      "t": "Несколько точек",
      "d": "Управлять несколькими точками, если каждая в отдельном Excel — хаос."
     },
     {
      "t": "Нет контроля",
      "d": "Доступ сотрудников и разрешения не контролируются — вопрос безопасности."
     }
    ],
    "featH": "Что даёт Dash?",
    "featP": "Все данные в одном месте — анализируйте в реальном времени.",
    "feat": [
     {
      "t": "Аналитика в реальном времени",
      "d": "Выручка, прибыль и тенденции — видны мгновенно."
     },
     {
      "t": "Склад и финансы",
      "d": "Остатки, расходы и доходы — всё в одном месте."
     },
     {
      "t": "Ролевой доступ",
      "d": "Каждый сотрудник видит только свои данные."
     },
     {
      "t": "Многоточечное управление",
      "d": "Управляйте несколькими точками из одного места — меню, склад и отчёты."
     }
    ],
    "stepsH": "Начните за три шага",
    "steps": [
     {
      "t": "Добавьте точки",
      "d": "Одна или несколько точек — всё в одном месте."
     },
     {
      "t": "Введите данные",
      "d": "Настройте меню, склад и персонал."
     },
     {
      "t": "Управляйте",
      "d": "Контролируйте в реальном времени."
     }
    ],
    "faq": [
     {
      "q": "Сколько точек можно управлять?",
      "a": "Неограниченно. Все точки из одного дашборда."
     },
     {
      "q": "Синхронизируются ли данные между точками?",
      "a": "Да, все данные синхронизируются в реальном времени."
     },
     {
      "q": "Можно ли управлять удалённо?",
      "a": "Да, полное управление из любой точки мира через интернет."
     }
    ],
    "ctaH": "Управляйте рестораном"
   },
   "en": {
    "title": "Restaurant Management — Run your entire business from one place",
    "desc": "Multi-location restaurant management: analytics, inventory, finance and staff — from one dashboard. Real-time.",
    "name": "Restaurant Management",
    "h1": "Restaurant Management — run your entire business from one place",
    "lead": "Multi-location restaurant management: analytics, inventory, finance and staff — from one dashboard. Real-time.",
    "probH": "Why restaurant management software matters",
    "prob": [
     {
      "t": "Scattered data",
      "d": "Sales in one app, inventory in another, staff in spreadsheets. Nothing connects."
     },
     {
      "t": "No central control",
      "d": "Managing multiple locations without a unified view leads to inconsistencies and lost revenue."
     },
     {
      "t": "Manual reporting",
      "d": "Compiling reports from multiple sources takes days. By the time you have them, they're outdated."
     }
    ],
    "featH": "Everything in one dashboard",
    "featP": "Complete visibility across all your locations — analytics, staff, finance and inventory.",
    "feat": [
     {
      "t": "Multi-location view",
      "d": "Compare performance across branches, identify top performers and spot issues instantly."
     },
     {
      "t": "Staff & roles",
      "d": "Assign roles, set permissions, manage schedules and track performance — all from one place."
     },
     {
      "t": "Financial overview",
      "d": "Revenue, expenses, profit margins and cash flow — updated in real time across all locations."
     },
     {
      "t": "Inventory control",
      "d": "Track stock levels, set alerts for low inventory and manage suppliers from one dashboard."
     }
    ],
    "stepsH": "Get started in 3 steps",
    "steps": [
     {
      "t": "Add your locations",
      "d": "Connect each branch to your central dashboard."
     },
     {
      "t": "Set up roles & permissions",
      "d": "Define who sees what across your organization."
     },
     {
      "t": "Manage from anywhere",
      "d": "Access real-time data on phone or desktop."
     }
    ],
    "faq": [
     {
      "q": "Can I manage multiple locations?",
      "a": "Yes, view and manage all locations from a single dashboard."
     },
     {
      "q": "Does it include staff management?",
      "a": "Yes, roles, permissions, schedules and performance tracking."
     },
     {
      "q": "Is there a mobile app?",
      "a": "Yes, manage your restaurant from anywhere on your phone."
     }
    ],
    "ctaH": "Take control of your restaurant"
   },
   "ko": {
    "title": "레스토랑 관리 — 모든 비즈니스를 한 곳에서 관리",
    "desc": "다지점 레스토랑 관리: 분석, 재고, 재무 및 직원 — 하나의 대시보드에서. 실시간.",
    "name": "레스토랑 관리",
    "h1": "레스토랑 관리 — 모든 비즈니스를 한 곳에서 관리하세요",
    "lead": "다지점 레스토랑 관리: 분석, 재고, 재무 및 직원 — 하나의 대시보드에서. 실시간.",
    "probH": "레스토랑 관리 소프트웨어가 중요한 이유",
    "prob": [
     {
      "t": "분산된 데이터",
      "d": "여러 시스템에 데이터가 흩어져 있으면 비즈니스 전체를 한눈에 파악하기 어렵습니다."
     },
     {
      "t": "중앙 통제 부족",
      "d": "각 지점이 독립적으로 운영되면 정책과 기준을 통일하기 어렵습니다."
     },
     {
      "t": "수기 보고",
      "d": "수기로 보고서를 작성하면 시간이 오래 걸리고 정확성이 떨어집니다."
     }
    ],
    "featH": "모든것이 하나의 대시보드에서",
    "featP": "모든 지점을 한눈에 파악하고 효율적으로 관리하세요.",
    "feat": [
     {
      "t": "다지점 보기",
      "d": "하나의 화면에서 모든 지점의 매출, 주문 및 실적을 비교하세요."
     },
     {
      "t": "직원 및 역할",
      "d": "직원별 역할과 권한을 설정하고, 일정과 성과를 관리하세요."
     },
     {
      "t": "재무 개요",
      "d": "매출, 비용, 이익을 실시간으로 확인하고 재무 상태를 파악하세요."
     },
     {
      "t": "재고 관리",
      "d": "원재료 재고를 추적하고, 자동 주문 알림으로 품절을 방지하세요."
     }
    ],
    "stepsH": "3단계로 시작하세요",
    "steps": [
     {
      "t": "지점 추가",
      "d": "각 지점을 시스템에 등록하세요."
     },
     {
      "t": "역할 및 권한 설정",
      "d": "직원별 역할과 접근 권한을 설정하세요."
     },
     {
      "t": "어디서든 관리",
      "d": "휴대폰이나 컴퓨터로 어디서든 관리하세요."
     }
    ],
    "faq": [
     {
      "q": "다지점을 관리할 수 있나요?",
      "a": "네, 하나의 대시보드에서 모든 지점을 보고 관리할 수 있습니다."
     },
     {
      "q": "직원 관리가 포함되나요?",
      "a": "네, 역할, 권한, 일정 및 성과 추적이 포함됩니다."
     },
     {
      "q": "모바일 앱이 있나요?",
      "a": "네, 휴대폰으로 어디서든 레스토랑을 관리할 수 있습니다."
     }
    ],
    "ctaH": "레스토랑을 통제하세요"
   }
  }
 },
 {
  "key": "store-pos",
  "app": "pos-market",
  "slugs": {
   "uz": "dokon-uchun-dastur",
   "ru": "programma-dlya-magazina",
   "en": "retail-pos",
   "ko": "retail-pos"
  },
  "content": {
   "uz": {
    "title": "Do'kon va market uchun dastur — kassa, qoldiq va fiskal chek",
    "desc": "Do'kon, magazin va market uchun dastur: shtrix-kod va tarozi bilan savdo, tovar qoldig'i, qaytarish, smena hisoboti va fiskal chek. Joyida o'rnatamiz.",
    "name": "Do'kon uchun dastur",
    "h1": "Do'kon va market uchun dastur",
    "lead": "MarketPOS do'konni avtomatlashtiradi: shtrix-kod va tarozi bilan tez savdo, tovar qoldig'i o'zi hisoblanadi, har savdoga fiskal chek chiqadi. Mahsulotlar ro'yxatini Excel'dan yuklaymiz.",
    "probH": "Do'konda nima qiyin?",
    "prob": [
     {
      "t": "Qoldiq noma'lum",
      "d": "Qaysi tovar tugaganini sotuvchi xaridor so'raganda biladi. Inventarizatsiya kunlab cho'ziladi."
     },
     {
      "t": "Kassada navbat",
      "d": "Narxni qidirish va qo'lda yozish vaqt oladi, xatolar esa pulga tushadi."
     },
     {
      "t": "Smena oxirida farq",
      "d": "Kassadagi naqd pul hisob bilan mos kelmaydi va sababini topish qiyin."
     }
    ],
    "featH": "MarketPOS nima qiladi?",
    "featP": "Kassa, qoldiq va hisobot — bitta dasturda, do'kon va market uchun.",
    "feat": [
     {
      "t": "Shtrix-kod va tarozi",
      "d": "Skaner va tarozi ulanadi: tovar bir bosishda chekka tushadi, narx o'zi chiqadi."
     },
     {
      "t": "Tovar qoldig'i",
      "d": "Har savdo qoldiqdan ayiriladi; tugagan tovar sotuvdan to'xtatiladi."
     },
     {
      "t": "Qaytarish va almashtirish",
      "d": "Qaytarish, almashtirish va do'kon krediti — har biri o'z cheki bilan."
     },
     {
      "t": "Smena hisoboti",
      "d": "Smena ochiladi va yopiladi; naqd, karta va qaytarishlar bitta hisobotda."
     },
     {
      "t": "Ulgurji narxlar",
      "d": "Mijoz guruhlari uchun alohida narx, masalan ulgurji xaridorlarga."
     },
     {
      "t": "Xaridor ekrani",
      "d": "Ikkinchi ekranda xaridor tovarlar va summani ko'rib turadi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Tovarlarni yuklang",
      "d": "Excel'dan yoki shtrix-kod bilan — o'zimiz yordam beramiz."
     },
     {
      "t": "Uskunani ulang",
      "d": "Skaner, tarozi, chek printeri va karta terminali."
     },
     {
      "t": "Savdoni boshlang",
      "d": "Kassirlarni joyida o'qitamiz, keyin Telegramda yordam beramiz."
     }
    ],
    "faq": [
     {
      "q": "Market va do'kon uchun dastur nima qiladi?",
      "a": "Savdo, chek, tovar qoldig'i, qaytarish va kunlik hisobotni bitta joyda yuritadi."
     },
     {
      "q": "Fiskal chek chiqaradimi?",
      "a": "Ha, har savdo virtual kassa orqali soliq tizimiga yuboriladi, qaytarish ham chek bilan."
     },
     {
      "q": "Internet uzilsa ishlaydimi?",
      "a": "Ha, savdo davom etadi; aloqa qaytgach ma'lumot o'zi sinxronlanadi."
     },
     {
      "q": "Qaysi uskunalar kerak?",
      "a": "Kompyuter yoki planshet, shtrix-kod skaneri, chek printeri; kerak bo'lsa tarozi va pul qutisi."
     }
    ],
    "ctaH": "Do'koningizni avtomatlashtiring"
   },
   "ru": {
    "title": "Программа для магазина — касса, учёт товара и фискальный чек",
    "desc": "Программа для магазина и маркета в Узбекистане: продажа по штрихкоду и весам, учёт остатков, возвраты, отчёт по смене и фискальный чек. Установка на месте.",
    "name": "Программа для магазина",
    "h1": "Программа для магазина и маркета",
    "lead": "MarketPOS автоматизирует магазин: быстрая продажа по штрихкоду и весам, остатки считаются сами, на каждую продажу — фискальный чек. Список товаров загрузим из Excel.",
    "probH": "Что мешает магазину?",
    "prob": [
     {
      "t": "Остатки неизвестны",
      "d": "Что закончилось, продавец узнаёт, когда спрашивает покупатель. Инвентаризация тянется днями."
     },
     {
      "t": "Очереди на кассе",
      "d": "Поиск цены и ручной ввод отнимают время, а ошибки стоят денег."
     },
     {
      "t": "Расхождения в конце смены",
      "d": "Наличные в кассе не сходятся с учётом, и причину трудно найти."
     }
    ],
    "featH": "Что делает MarketPOS?",
    "featP": "Касса, учёт товара и отчёты — в одной программе для магазина и маркета.",
    "feat": [
     {
      "t": "Штрихкод и весы",
      "d": "Подключаются сканер и весы: товар попадает в чек одним касанием, цена подставляется сама."
     },
     {
      "t": "Учёт остатков",
      "d": "Каждая продажа списывает остаток; закончившийся товар снимается с продажи."
     },
     {
      "t": "Возврат и обмен",
      "d": "Возврат, обмен и кредит магазина — каждый со своим чеком."
     },
     {
      "t": "Отчёт по смене",
      "d": "Смена открывается и закрывается; наличные, карты и возвраты — в одном отчёте."
     },
     {
      "t": "Оптовые цены",
      "d": "Отдельные цены для групп клиентов, например для оптовых покупателей."
     },
     {
      "t": "Экран покупателя",
      "d": "На втором экране покупатель видит товары и сумму."
     }
    ],
    "stepsH": "Начните в три шага",
    "steps": [
     {
      "t": "Загрузите товары",
      "d": "Из Excel или по штрихкоду — поможем сами."
     },
     {
      "t": "Подключите оборудование",
      "d": "Сканер, весы, чековый принтер и терминал."
     },
     {
      "t": "Начните продавать",
      "d": "Обучим кассиров на месте, дальше — поддержка в Telegram."
     }
    ],
    "faq": [
     {
      "q": "Что умеет программа для магазина?",
      "a": "Ведёт продажи, чеки, остатки товара, возвраты и дневной отчёт в одном месте."
     },
     {
      "q": "Печатает фискальный чек?",
      "a": "Да, каждая продажа уходит в налоговую через виртуальную кассу, возврат — тоже с чеком."
     },
     {
      "q": "Работает без интернета?",
      "a": "Да, продажи продолжаются; когда связь вернётся, данные синхронизируются сами."
     },
     {
      "q": "Какое нужно оборудование?",
      "a": "Компьютер или планшет, сканер штрихкодов, чековый принтер; при необходимости весы и денежный ящик."
     }
    ],
    "ctaH": "Автоматизируйте свой магазин"
   },
   "en": {
    "title": "Retail POS for shops and markets — checkout, stock and fiscal receipts",
    "desc": "Retail POS for shops and grocery markets in Uzbekistan: barcode and scale checkout, stock levels, returns, shift reports and fiscal receipts. Set up on site.",
    "name": "Retail POS",
    "h1": "Retail POS for shops and markets",
    "lead": "MarketPOS runs your shop: fast checkout with a barcode scanner and scale, stock that counts itself, and a fiscal receipt for every sale. We import your product list from Excel.",
    "probH": "What slows a shop down?",
    "prob": [
     {
      "t": "Unknown stock",
      "d": "Staff find out an item is gone when a customer asks. Stocktakes drag on for days."
     },
     {
      "t": "Queues at the till",
      "d": "Looking up prices and typing them in takes time, and mistakes cost money."
     },
     {
      "t": "End-of-shift gaps",
      "d": "Cash in the drawer doesn't match the records, and the reason is hard to find."
     }
    ],
    "featH": "What MarketPOS does",
    "featP": "Checkout, stock and reports in one app built for shops and markets.",
    "feat": [
     {
      "t": "Barcode and scale",
      "d": "Connect a scanner and a scale: items go on the receipt in one tap, with the price filled in."
     },
     {
      "t": "Stock levels",
      "d": "Every sale takes stock down; items that run out are paused for sale."
     },
     {
      "t": "Returns and exchanges",
      "d": "Returns, exchanges and store credit, each with its own receipt."
     },
     {
      "t": "Shift reports",
      "d": "Open and close shifts; cash, card and returns in a single report."
     },
     {
      "t": "Wholesale prices",
      "d": "Separate prices for customer groups, such as wholesale buyers."
     },
     {
      "t": "Customer display",
      "d": "A second screen shows the customer their items and total."
     }
    ],
    "stepsH": "Start in three steps",
    "steps": [
     {
      "t": "Import products",
      "d": "From Excel or by barcode, and we help."
     },
     {
      "t": "Connect hardware",
      "d": "Scanner, scale, receipt printer and card terminal."
     },
     {
      "t": "Start selling",
      "d": "We train cashiers on site, then support you on Telegram."
     }
    ],
    "faq": [
     {
      "q": "What does a retail POS do?",
      "a": "It handles sales, receipts, stock, returns and the daily report in one place."
     },
     {
      "q": "Does it print fiscal receipts?",
      "a": "Yes. Every sale goes to the tax system through a virtual cash register, and returns get a receipt too."
     },
     {
      "q": "Does it work offline?",
      "a": "Yes. Sales continue, and data syncs on its own when the connection is back."
     },
     {
      "q": "What hardware do I need?",
      "a": "A computer or tablet, a barcode scanner and a receipt printer; a scale and cash drawer if you need them."
     }
    ],
    "ctaH": "Automate your shop"
   },
   "ko": {
    "title": "매장·마트용 POS — 계산, 재고, 영수증",
    "desc": "우즈베키스탄 매장과 마트를 위한 POS: 바코드·저울 계산, 재고 관리, 반품, 교대 보고서, 세무 영수증. 현장 설치.",
    "name": "매장용 POS",
    "h1": "매장과 마트를 위한 POS",
    "lead": "MarketPOS는 매장 운영을 자동화합니다. 바코드 스캐너와 저울로 빠르게 계산하고, 재고는 자동으로 집계되며, 모든 판매에 세무 영수증이 발행됩니다. 상품 목록은 Excel에서 가져옵니다.",
    "probH": "매장에서 어려운 점",
    "prob": [
     {
      "t": "재고를 모름",
      "d": "손님이 물어볼 때야 품절을 알게 됩니다. 재고 조사는 며칠씩 걸립니다."
     },
     {
      "t": "계산대 대기 줄",
      "d": "가격을 찾아 직접 입력하면 시간이 걸리고, 실수는 손실이 됩니다."
     },
     {
      "t": "교대 마감 차이",
      "d": "금고의 현금이 기록과 맞지 않고 원인을 찾기 어렵습니다."
     }
    ],
    "featH": "MarketPOS가 하는 일",
    "featP": "계산, 재고, 보고서를 매장과 마트용 하나의 앱에서.",
    "feat": [
     {
      "t": "바코드와 저울",
      "d": "스캐너와 저울을 연결하면 한 번에 상품이 영수증에 담기고 가격이 자동 입력됩니다."
     },
     {
      "t": "재고 관리",
      "d": "판매할 때마다 재고가 차감되고, 품절 상품은 판매가 중지됩니다."
     },
     {
      "t": "반품과 교환",
      "d": "반품, 교환, 매장 적립금 — 각각 별도 영수증으로."
     },
     {
      "t": "교대 보고서",
      "d": "교대를 열고 닫으며 현금, 카드, 반품을 한 보고서로 확인합니다."
     },
     {
      "t": "도매 가격",
      "d": "도매 고객 등 고객 그룹별로 다른 가격을 설정합니다."
     },
     {
      "t": "고객용 화면",
      "d": "두 번째 화면에서 고객이 상품과 합계를 확인합니다."
     }
    ],
    "stepsH": "세 단계로 시작",
    "steps": [
     {
      "t": "상품 가져오기",
      "d": "Excel 또는 바코드로 — 저희가 도와드립니다."
     },
     {
      "t": "장비 연결",
      "d": "스캐너, 저울, 영수증 프린터, 카드 단말기."
     },
     {
      "t": "판매 시작",
      "d": "현장에서 계산원을 교육하고 이후 Telegram으로 지원합니다."
     }
    ],
    "faq": [
     {
      "q": "매장용 POS는 무엇을 하나요?",
      "a": "판매, 영수증, 재고, 반품, 일일 보고서를 한곳에서 관리합니다."
     },
     {
      "q": "세무 영수증이 발행되나요?",
      "a": "네. 모든 판매는 가상 금전등록기를 통해 세무 시스템으로 전송되며, 반품도 영수증이 발행됩니다."
     },
     {
      "q": "인터넷 없이도 작동하나요?",
      "a": "네. 판매는 계속되고, 연결이 복구되면 데이터가 자동으로 동기화됩니다."
     },
     {
      "q": "어떤 장비가 필요한가요?",
      "a": "컴퓨터나 태블릿, 바코드 스캐너, 영수증 프린터. 필요하면 저울과 금고."
     }
    ],
    "ctaH": "매장을 자동화하세요"
   }
  }
 },
 {
  "key": "cash-register-software",
  "app": "pos-market",
  "slugs": {
   "uz": "kassa-dasturi",
   "ru": "kassovaya-programma",
   "en": "cash-register-software",
   "ko": "cash-register-software"
  },
  "content": {
   "uz": {
    "title": "Kassa dasturi — savdo, fiskal chek va smena hisoboti",
    "desc": "Kassa dasturi do'kon, kafe va restoran uchun: tez savdo, fiskal chek, naqd, karta, Click va Payme to'lovlari, qaytarish va smena hisoboti. Internetsiz ham ishlaydi.",
    "name": "Kassa dasturi",
    "h1": "Kassa dasturi: savdo, chek va hisobot bitta joyda",
    "lead": "Octopos kassa dasturi oddiy kompyuter yoki planshetni onlayn kassaga aylantiradi: savdo, fiskal chek, to'lovlar va smena hisoboti. Kassa apparati alohida kerak emas.",
    "probH": "Eski kassa bilan nima qiyin?",
    "prob": [
     {
      "t": "Faqat chek chiqaradi",
      "d": "Kassa apparati qoldiq ham, hisobot ham bermaydi — hammasi alohida daftar yoki Excel'da."
     },
     {
      "t": "Qo'lda hisob",
      "d": "Kun oxirida savdoni sanash va naqd pulni solishtirish soatlab vaqt oladi."
     },
     {
      "t": "Nazorat yo'q",
      "d": "Egasi kassada nima bo'layotganini faqat joyida turib ko'ra oladi."
     }
    ],
    "featH": "Kassa dasturi nima qiladi?",
    "featP": "Savdo, chek va hisobot — telefondan ko'rinadigan bitta tizimda.",
    "feat": [
     {
      "t": "Fiskal chek",
      "d": "Har savdo virtual kassa orqali soliq tizimiga ketadi; chekda soliq QR-kodi bo'ladi."
     },
     {
      "t": "Barcha to'lovlar",
      "d": "Naqd, karta, Click va Payme; hisobni bo'lib to'lash ham mumkin."
     },
     {
      "t": "Smena va naqd pul",
      "d": "Smena ochiladi va yopiladi; kassaga kiritilgan va olingan pul hisobotda ko'rinadi."
     },
     {
      "t": "Internetsiz ishlaydi",
      "d": "Aloqa uzilsa ham savdo to'xtamaydi, ma'lumot keyin o'zi yuboriladi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Menyu yoki tovarlar",
      "d": "Ro'yxatni Excel'dan yuklaymiz yoki birga kiritamiz."
     },
     {
      "t": "Uskunani ulang",
      "d": "Chek printeri, skaner va karta terminali."
     },
     {
      "t": "Savdoni boshlang",
      "d": "Kassirni joyida o'qitamiz."
     }
    ],
    "faq": [
     {
      "q": "Kassa dasturi va kassa apparati farqi nima?",
      "a": "Kassa apparati faqat chek chiqaradi. Kassa dasturi bundan tashqari qoldiq, hisobot va to'lovlarni bitta joyda yuritadi."
     },
     {
      "q": "Fiskal chek qonuniymi?",
      "a": "Ha, cheklar virtual kassa orqali soliq tizimiga yuboriladi va xaridor ularni QR-kod orqali tekshira oladi."
     },
     {
      "q": "Qaysi qurilmada ishlaydi?",
      "a": "Windows kompyuter, monoblok, Android planshet va veb-brauzerda."
     },
     {
      "q": "Bepul sinab ko'rsa bo'ladimi?",
      "a": "Ha, 30 kun bepul sinov mavjud."
     }
    ],
    "ctaH": "Kassa dasturini sinab ko'ring"
   },
   "ru": {
    "title": "Кассовая программа — продажи, фискальный чек и отчёт по смене",
    "desc": "Кассовая программа для магазина, кафе и ресторана в Узбекистане: продажи, фискальный чек, наличные, карты, Click и Payme, возвраты и отчёт по смене. Работает без интернета.",
    "name": "Кассовая программа",
    "h1": "Кассовая программа: продажи, чеки и отчёты в одном месте",
    "lead": "Кассовая программа Octopos превращает обычный компьютер или планшет в онлайн-кассу: продажи, фискальный чек, оплаты и отчёт по смене. Отдельный кассовый аппарат не нужен.",
    "probH": "Чем неудобен обычный кассовый аппарат?",
    "prob": [
     {
      "t": "Только печатает чек",
      "d": "Ни остатков, ни отчётов — всё ведётся отдельно в тетради или Excel."
     },
     {
      "t": "Ручной подсчёт",
      "d": "Подсчёт выручки и сверка наличных в конце дня занимают часы."
     },
     {
      "t": "Нет контроля",
      "d": "Владелец видит, что происходит на кассе, только когда стоит рядом."
     }
    ],
    "featH": "Что делает кассовая программа?",
    "featP": "Продажи, чеки и отчёты — в одной системе, которую видно с телефона.",
    "feat": [
     {
      "t": "Фискальный чек",
      "d": "Каждая продажа уходит в налоговую через виртуальную кассу; на чеке есть налоговый QR-код."
     },
     {
      "t": "Все способы оплаты",
      "d": "Наличные, карты, Click и Payme; можно разделить счёт."
     },
     {
      "t": "Смена и наличные",
      "d": "Смена открывается и закрывается; внесения и изъятия наличных видны в отчёте."
     },
     {
      "t": "Работает без интернета",
      "d": "Если связь пропала, продажи не останавливаются, данные отправятся позже сами."
     }
    ],
    "stepsH": "Начните в три шага",
    "steps": [
     {
      "t": "Меню или товары",
      "d": "Загрузим список из Excel или внесём вместе."
     },
     {
      "t": "Подключите оборудование",
      "d": "Чековый принтер, сканер и терминал."
     },
     {
      "t": "Начните продавать",
      "d": "Обучим кассира на месте."
     }
    ],
    "faq": [
     {
      "q": "Чем кассовая программа отличается от кассового аппарата?",
      "a": "Аппарат только печатает чек. Программа вдобавок ведёт остатки, отчёты и оплаты в одном месте."
     },
     {
      "q": "Фискальный чек законный?",
      "a": "Да, чеки уходят в налоговую через виртуальную кассу, покупатель может проверить их по QR-коду."
     },
     {
      "q": "На каких устройствах работает?",
      "a": "На компьютере с Windows, моноблоке, Android-планшете и в браузере."
     },
     {
      "q": "Можно попробовать бесплатно?",
      "a": "Да, 30 дней бесплатно."
     }
    ],
    "ctaH": "Попробуйте кассовую программу"
   },
   "en": {
    "title": "Cash register software — sales, fiscal receipts and shift reports",
    "desc": "Cash register software for shops, cafes and restaurants in Uzbekistan: sales, fiscal receipts, cash, card, Click and Payme, returns and shift reports. Works offline.",
    "name": "Cash register software",
    "h1": "Cash register software: sales, receipts and reports in one place",
    "lead": "Octopos turns an ordinary computer or tablet into an online cash register: sales, fiscal receipts, payments and shift reports. No separate cash register machine needed.",
    "probH": "What's wrong with a plain cash register?",
    "prob": [
     {
      "t": "It only prints receipts",
      "d": "No stock and no reports, so everything is kept in a notebook or Excel."
     },
     {
      "t": "Counting by hand",
      "d": "Totalling sales and checking the cash at the end of the day takes hours."
     },
     {
      "t": "No oversight",
      "d": "Owners only see what happens at the till when they're standing next to it."
     }
    ],
    "featH": "What the cash register software does",
    "featP": "Sales, receipts and reports in one system you can check from your phone.",
    "feat": [
     {
      "t": "Fiscal receipts",
      "d": "Every sale goes to the tax system through a virtual cash register, with a tax QR code on the receipt."
     },
     {
      "t": "Every payment type",
      "d": "Cash, card, Click and Payme; bills can be split."
     },
     {
      "t": "Shifts and cash",
      "d": "Open and close shifts; cash paid in and taken out shows in the report."
     },
     {
      "t": "Works offline",
      "d": "If the connection drops, sales carry on and data is sent later on its own."
     }
    ],
    "stepsH": "Start in three steps",
    "steps": [
     {
      "t": "Menu or products",
      "d": "We import the list from Excel or enter it with you."
     },
     {
      "t": "Connect hardware",
      "d": "Receipt printer, scanner and card terminal."
     },
     {
      "t": "Start selling",
      "d": "We train your cashier on site."
     }
    ],
    "faq": [
     {
      "q": "How is it different from a cash register machine?",
      "a": "A machine only prints receipts. The software also keeps stock, reports and payments in one place."
     },
     {
      "q": "Are the fiscal receipts legal?",
      "a": "Yes. Receipts go to the tax system through a virtual cash register, and customers can check them by QR code."
     },
     {
      "q": "Which devices does it run on?",
      "a": "Windows computers, all-in-ones, Android tablets and the web browser."
     },
     {
      "q": "Can I try it for free?",
      "a": "Yes, 30-day free trial available."
     }
    ],
    "ctaH": "Try the cash register software"
   },
   "ko": {
    "title": "POS 계산 프로그램 — 판매, 세무 영수증, 교대 보고서",
    "desc": "우즈베키스탄 매장, 카페, 레스토랑을 위한 계산 프로그램: 판매, 세무 영수증, 현금·카드·Click·Payme 결제, 반품, 교대 보고서. 오프라인에서도 작동.",
    "name": "계산 프로그램",
    "h1": "계산 프로그램: 판매, 영수증, 보고서를 한곳에서",
    "lead": "Octopos는 일반 컴퓨터나 태블릿을 온라인 금전등록기로 바꿉니다. 판매, 세무 영수증, 결제, 교대 보고서까지. 별도의 금전등록기는 필요 없습니다.",
    "probH": "일반 금전등록기의 불편함",
    "prob": [
     {
      "t": "영수증만 출력",
      "d": "재고도 보고서도 없어 모든 것을 노트나 Excel로 따로 관리합니다."
     },
     {
      "t": "수기 정산",
      "d": "하루 매출을 세고 현금을 맞추는 데 몇 시간이 걸립니다."
     },
     {
      "t": "관리 불가",
      "d": "사장님은 계산대 옆에 있어야만 상황을 알 수 있습니다."
     }
    ],
    "featH": "계산 프로그램이 하는 일",
    "featP": "판매, 영수증, 보고서를 휴대폰으로 확인하는 하나의 시스템.",
    "feat": [
     {
      "t": "세무 영수증",
      "d": "모든 판매가 가상 금전등록기를 통해 세무 시스템으로 전송되고, 영수증에 세무 QR 코드가 표시됩니다."
     },
     {
      "t": "모든 결제 방식",
      "d": "현금, 카드, Click, Payme. 분할 결제도 가능합니다."
     },
     {
      "t": "교대와 현금",
      "d": "교대를 열고 닫으며, 현금 입출금이 보고서에 표시됩니다."
     },
     {
      "t": "오프라인 작동",
      "d": "연결이 끊겨도 판매는 계속되고, 데이터는 나중에 자동 전송됩니다."
     }
    ],
    "stepsH": "세 단계로 시작",
    "steps": [
     {
      "t": "메뉴 또는 상품",
      "d": "Excel에서 가져오거나 함께 입력합니다."
     },
     {
      "t": "장비 연결",
      "d": "영수증 프린터, 스캐너, 카드 단말기."
     },
     {
      "t": "판매 시작",
      "d": "현장에서 계산원을 교육합니다."
     }
    ],
    "faq": [
     {
      "q": "금전등록기와 무엇이 다른가요?",
      "a": "금전등록기는 영수증만 출력합니다. 프로그램은 재고, 보고서, 결제까지 한곳에서 관리합니다."
     },
     {
      "q": "세무 영수증은 합법인가요?",
      "a": "네. 영수증은 가상 금전등록기를 통해 세무 시스템으로 전송되며, 고객은 QR 코드로 확인할 수 있습니다."
     },
     {
      "q": "어떤 기기에서 작동하나요?",
      "a": "Windows 컴퓨터, 일체형 PC, Android 태블릿, 웹 브라우저."
     },
     {
      "q": "무료로 사용해 볼 수 있나요?",
      "a": "네, 30일 무료 체험이 가능합니다."
     }
    ],
    "ctaH": "계산 프로그램을 사용해 보세요"
   }
  }
 },
 {
  "key": "restaurant-software",
  "app": "pos-restaurant",
  "slugs": {
   "uz": "restoran-uchun-dastur",
   "ru": "programma-dlya-restorana",
   "en": "restaurant-software",
   "ko": "restaurant-software"
  },
  "content": {
   "uz": {
    "title": "Restoran uchun dastur — kassa, oshxona, ombor va hisobot",
    "desc": "Restoran va kafe uchun dastur: zal rejasi, ofitsiant plansheti, oshxona ekrani, QR menyu, ombor va fiskal chek bitta tizimda. O'rnatish va o'qitish joyida.",
    "name": "Restoran uchun dastur",
    "h1": "Restoran uchun dastur: zaldan hisobotgacha bitta tizim",
    "lead": "Octopos restoranni to'liq avtomatlashtiradi: buyurtma ofitsiant planshetida yoki QR menyuda olinadi, o'zi oshxona ekraniga tushadi, chek yopilishi bilan ombor va hisobot yangilanadi.",
    "probH": "Restoranda nima ko'p vaqt oladi?",
    "prob": [
     {
      "t": "Qog'oz buyurtmalar",
      "d": "Ofitsiant yozadi, oshpaz o'qiy olmaydi, taom kechikadi yoki noto'g'ri chiqadi."
     },
     {
      "t": "Har xil dasturlar",
      "d": "Kassa, ombor va hisobot alohida — raqamlar bir-biriga to'g'ri kelmaydi."
     },
     {
      "t": "Kamomad",
      "d": "Mahsulot qayerga ketganini kun oxirida bilib bo'lmaydi."
     }
    ],
    "featH": "Bitta tizimda nima bor?",
    "featP": "Sakkizta ilova bitta buyurtma bilan ishlaydi — hech kim uni qayta yozmaydi.",
    "feat": [
     {
      "t": "Zal rejasi va POS",
      "d": "Band va bo'sh stollar rangi bilan, buyurtma bir necha bosishda."
     },
     {
      "t": "Oshxona ekrani",
      "d": "Taomlar stansiyalarga bo'linadi, kutish vaqti ko'rinib turadi."
     },
     {
      "t": "QR menyu",
      "d": "Mehmon stoldan menyuni ochadi, buyurtma beradi va ofitsiantni chaqiradi."
     },
     {
      "t": "Ombor va kalkulyatsiya",
      "d": "Taom texnologik karta bo'yicha ombordan chiqadi, tannarx va marja ko'rinadi."
     },
     {
      "t": "Hisobotlar",
      "d": "Savdo, foyda, xodimlar va to'lovlar — Dash'da, telefondan."
     },
     {
      "t": "Fiskal chek",
      "d": "Har savdo soliq tizimiga avtomatik yuboriladi."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Menyu va zal",
      "d": "Menyuni rasm yoki ro'yxatdan yuklaymiz, zal rejasini chizamiz."
     },
     {
      "t": "Uskunalar",
      "d": "Planshetlar, printerlar va oshxona ekranini ulaymiz."
     },
     {
      "t": "Jamoani o'qitish",
      "d": "Ofitsiant, oshpaz va kassirni joyida o'qitamiz."
     }
    ],
    "faq": [
     {
      "q": "Restoran uchun dastur nimalardan iborat?",
      "a": "Kassa (POS), ofitsiant plansheti, oshxona ekrani, QR menyu, ombor va hisobotlar — barchasi bitta tizimda."
     },
     {
      "q": "Kichik kafega ham mos keladimi?",
      "a": "Ha. Bitta kassali kafe ham, bir nechta filialli restoran ham bitta tizimda ishlaydi."
     },
     {
      "q": "Internet uzilsa nima bo'ladi?",
      "a": "Kassa, printer va oshxona ekrani mahalliy tarmoqda ishlashda davom etadi."
     },
     {
      "q": "Bepul sinab ko'rsa bo'ladimi?",
      "a": "Ha, 30 kun bepul sinov mavjud."
     }
    ],
    "ctaH": "Restoraningizni avtomatlashtiring"
   },
   "ru": {
    "title": "Программа для ресторана — касса, кухня, склад и отчёты",
    "desc": "Программа для ресторана и кафе в Узбекистане: план зала, планшет официанта, кухонный экран, QR-меню, склад и фискальный чек в одной системе. Установка и обучение на месте.",
    "name": "Программа для ресторана",
    "h1": "Программа для ресторана: от зала до отчётов в одной системе",
    "lead": "Octopos полностью автоматизирует ресторан: заказ принимается на планшете официанта или через QR-меню, сам попадает на кухонный экран, а после закрытия чека обновляются склад и отчёты.",
    "probH": "На что уходит время в ресторане?",
    "prob": [
     {
      "t": "Бумажные заказы",
      "d": "Официант пишет, повар не может прочитать, блюдо задерживается или выходит не тем."
     },
     {
      "t": "Разные программы",
      "d": "Касса, склад и отчёты отдельно — цифры не сходятся."
     },
     {
      "t": "Недостача",
      "d": "К концу дня непонятно, куда ушли продукты."
     }
    ],
    "featH": "Что есть в одной системе?",
    "featP": "Восемь приложений работают с одним заказом — никто не вводит его заново.",
    "feat": [
     {
      "t": "План зала и POS",
      "d": "Свободные и занятые столы по цвету, заказ в несколько касаний."
     },
     {
      "t": "Кухонный экран",
      "d": "Блюда распределяются по цехам, время ожидания видно сразу."
     },
     {
      "t": "QR-меню",
      "d": "Гость открывает меню со стола, заказывает и вызывает официанта."
     },
     {
      "t": "Склад и калькуляция",
      "d": "Блюдо списывается со склада по техкарте, видны себестоимость и маржа."
     },
     {
      "t": "Отчёты",
      "d": "Продажи, прибыль, сотрудники и оплаты — в Dash, с телефона."
     },
     {
      "t": "Фискальный чек",
      "d": "Каждая продажа автоматически уходит в налоговую."
     }
    ],
    "stepsH": "Начните в три шага",
    "steps": [
     {
      "t": "Меню и зал",
      "d": "Загрузим меню с фото или списка, нарисуем план зала."
     },
     {
      "t": "Оборудование",
      "d": "Подключим планшеты, принтеры и кухонный экран."
     },
     {
      "t": "Обучение команды",
      "d": "Обучим официантов, поваров и кассира на месте."
     }
    ],
    "faq": [
     {
      "q": "Из чего состоит программа для ресторана?",
      "a": "Касса (POS), планшет официанта, кухонный экран, QR-меню, склад и отчёты — всё в одной системе."
     },
     {
      "q": "Подойдёт для небольшого кафе?",
      "a": "Да. И кафе с одной кассой, и ресторан с несколькими филиалами работают в одной системе."
     },
     {
      "q": "Что будет, если пропадёт интернет?",
      "a": "Касса, принтер и кухонный экран продолжают работать в локальной сети."
     },
     {
      "q": "Можно попробовать бесплатно?",
      "a": "Да, 30 дней бесплатно."
     }
    ],
    "ctaH": "Автоматизируйте свой ресторан"
   },
   "en": {
    "title": "Restaurant software — POS, kitchen, inventory and reports",
    "desc": "Restaurant and cafe software for Uzbekistan: floor plan, waiter tablet, kitchen display, QR menu, inventory and fiscal receipts in one system. Set-up and training on site.",
    "name": "Restaurant software",
    "h1": "Restaurant software: from the floor to the reports in one system",
    "lead": "Octopos automates the whole restaurant: orders are taken on the waiter's tablet or the QR menu, go straight to the kitchen display, and stock and reports update the moment the bill closes.",
    "probH": "Where does a restaurant lose time?",
    "prob": [
     {
      "t": "Paper tickets",
      "d": "The waiter writes, the cook can't read it, and the dish comes late or wrong."
     },
     {
      "t": "Separate tools",
      "d": "Till, stock and reports live apart, so the numbers never match."
     },
     {
      "t": "Shortages",
      "d": "By the end of the day nobody knows where the ingredients went."
     }
    ],
    "featH": "What's in the one system",
    "featP": "Eight apps work on the same order, and nobody types it twice.",
    "feat": [
     {
      "t": "Floor plan and POS",
      "d": "Free and busy tables by colour, orders in a few taps."
     },
     {
      "t": "Kitchen display",
      "d": "Dishes split by station, with waiting times in plain view."
     },
     {
      "t": "QR menu",
      "d": "Guests open the menu at the table, order and call the waiter."
     },
     {
      "t": "Inventory and costing",
      "d": "Each dish comes off stock by its recipe card, with cost and margin shown."
     },
     {
      "t": "Reports",
      "d": "Sales, profit, staff and payments in Dash, on your phone."
     },
     {
      "t": "Fiscal receipts",
      "d": "Every sale goes to the tax system automatically."
     }
    ],
    "stepsH": "Start in three steps",
    "steps": [
     {
      "t": "Menu and floor",
      "d": "We import the menu from a photo or a list and draw your floor plan."
     },
     {
      "t": "Hardware",
      "d": "We connect tablets, printers and the kitchen display."
     },
     {
      "t": "Train the team",
      "d": "We train waiters, cooks and the cashier on site."
     }
    ],
    "faq": [
     {
      "q": "What does restaurant software include?",
      "a": "A POS, waiter tablet, kitchen display, QR menu, inventory and reports, all in one system."
     },
     {
      "q": "Does it suit a small cafe?",
      "a": "Yes. A one-till cafe and a multi-branch restaurant run on the same system."
     },
     {
      "q": "What happens if the internet goes down?",
      "a": "The till, printer and kitchen display keep working on the local network."
     },
     {
      "q": "Can I try it for free?",
      "a": "Yes, 30-day free trial available."
     }
    ],
    "ctaH": "Automate your restaurant"
   },
   "ko": {
    "title": "레스토랑 프로그램 — POS, 주방, 재고, 보고서",
    "desc": "우즈베키스탄 레스토랑과 카페를 위한 프로그램: 홀 배치도, 직원용 태블릿, 주방 화면, QR 메뉴, 재고, 세무 영수증을 하나의 시스템으로. 현장 설치 및 교육.",
    "name": "레스토랑 프로그램",
    "h1": "레스토랑 프로그램: 홀부터 보고서까지 하나의 시스템",
    "lead": "Octopos는 레스토랑 전체를 자동화합니다. 직원 태블릿이나 QR 메뉴로 받은 주문이 바로 주방 화면으로 가고, 계산이 끝나는 순간 재고와 보고서가 업데이트됩니다.",
    "probH": "레스토랑에서 시간이 새는 곳",
    "prob": [
     {
      "t": "종이 주문서",
      "d": "직원이 쓰고 셰프는 알아보지 못해 음식이 늦거나 잘못 나옵니다."
     },
     {
      "t": "따로 노는 프로그램",
      "d": "계산, 재고, 보고서가 분리되어 숫자가 맞지 않습니다."
     },
     {
      "t": "재고 손실",
      "d": "하루가 끝나도 식자재가 어디로 갔는지 알 수 없습니다."
     }
    ],
    "featH": "하나의 시스템에 담긴 것",
    "featP": "여덟 개의 앱이 같은 주문으로 일하며, 아무도 다시 입력하지 않습니다.",
    "feat": [
     {
      "t": "홀 배치도와 POS",
      "d": "빈 테이블과 사용 중인 테이블을 색으로 구분, 몇 번의 터치로 주문."
     },
     {
      "t": "주방 화면",
      "d": "메뉴가 스테이션별로 나뉘고 대기 시간이 바로 보입니다."
     },
     {
      "t": "QR 메뉴",
      "d": "손님이 테이블에서 메뉴를 열고 주문하고 직원을 부릅니다."
     },
     {
      "t": "재고와 원가",
      "d": "레시피 카드대로 재고가 차감되고 원가와 마진이 표시됩니다."
     },
     {
      "t": "보고서",
      "d": "매출, 이익, 직원, 결제를 Dash에서 휴대폰으로."
     },
     {
      "t": "세무 영수증",
      "d": "모든 판매가 세무 시스템으로 자동 전송됩니다."
     }
    ],
    "stepsH": "세 단계로 시작",
    "steps": [
     {
      "t": "메뉴와 홀",
      "d": "사진이나 목록으로 메뉴를 가져오고 홀 배치도를 그립니다."
     },
     {
      "t": "장비",
      "d": "태블릿, 프린터, 주방 화면을 연결합니다."
     },
     {
      "t": "팀 교육",
      "d": "직원, 셰프, 계산원을 현장에서 교육합니다."
     }
    ],
    "faq": [
     {
      "q": "레스토랑 프로그램에는 무엇이 포함되나요?",
      "a": "POS, 직원용 태블릿, 주방 화면, QR 메뉴, 재고, 보고서가 하나의 시스템에."
     },
     {
      "q": "작은 카페에도 맞나요?",
      "a": "네. 계산대 하나인 카페도, 여러 지점의 레스토랑도 같은 시스템에서 운영됩니다."
     },
     {
      "q": "인터넷이 끊기면 어떻게 되나요?",
      "a": "계산대, 프린터, 주방 화면은 로컬 네트워크에서 계속 작동합니다."
     },
     {
      "q": "무료로 사용해 볼 수 있나요?",
      "a": "네, 30일 무료 체험이 가능합니다."
     }
    ],
    "ctaH": "레스토랑을 자동화하세요"
   }
  }
 },
 {
  "key": "pharmacy-software",
  "app": "pos-market",
  "mock": "pharmacy",
  "slugs": {
   "uz": "dorixona-uchun-dastur",
   "ru": "programma-dlya-apteki",
   "en": "pharmacy-pos",
   "ko": "pharmacy-pos"
  },
  "content": {
   "uz": {
    "title": "Dorixona uchun dastur — kassa, partiyalar, yaroqlilik muddati va Asl belgisi",
    "desc": "Dorixona uchun dastur: shtrix-kod bilan tez savdo, quti yoki dona bilan sotish, partiya va yaroqlilik muddati hisobi, Asl belgisi kodlari va fiskal chek. Internetsiz ham ishlaydi.",
    "name": "Dorixona uchun dastur",
    "h1": "Dorixona uchun dastur",
    "lead": "MarketPOS dorixonani avtomatlashtiradi: dori shtrix-kod bilan bir zumda chekka tushadi, qutidan yoki dona bilan sotiladi, qoldiq partiyalar bo'yicha yuritiladi, muddati yaqinlashgan dorilarni Dash oldindan ko'rsatadi.",
    "probH": "Dorixonada nima qiyin?",
    "prob": [
     {
      "t": "Muddati o'tgan dori",
      "d": "Qaysi partiyaning muddati tugayotganini javondan qarab topish kerak. Kech qolsangiz, dori hisobdan chiqariladi va pul yo'qoladi."
     },
     {
      "t": "Qutidan dona bilan sotish",
      "d": "Xaridor bitta blister so'raydi. Qo'lda hisoblangan qoldiq va narx kun oxirida mos kelmaydi."
     },
     {
      "t": "Asl belgisi va chek",
      "d": "Markirovkalangan dorining har bir donasi o'z kodi bilan chekka yozilishi kerak. Qo'lda bu sekin va xatoga olib keladi."
     }
    ],
    "featH": "MarketPOS dorixonada nima qiladi?",
    "featP": "Kassa, partiyalar va buyurtmalar bitta tizimda. Egasi esa hammasini Dash'da ko'radi.",
    "feat": [
     {
      "t": "Shtrix-kod bilan tez savdo",
      "d": "Skaner ulanadi: dori bir zumda chekka tushadi, narx o'zi chiqadi. Nomi bo'yicha qidiruv ham bor."
     },
     {
      "t": "Quti yoki dona",
      "d": "Har dori qutida ham, dona bilan ham sotiladi, har birining o'z narxi bor. Qoldiq aniq qoladi."
     },
     {
      "t": "Partiya va yaroqlilik muddati",
      "d": "Har yetkazib berish alohida partiya sifatida o'z muddati bilan saqlanadi. Muddati yaqinlashganlarini Dash oldindan ko'rsatadi."
     },
     {
      "t": "Asl belgisi kodlari",
      "d": "Markirovkalangan dori har bir dona kodi bilan skanerlanadi va kod fiskal chekka yoziladi."
     },
     {
      "t": "Buyurtma va yetkazib beruvchilar",
      "d": "To'ldirish qoidalari nima tugayotganini aytib turadi. Xaridlar va yetkazib beruvchilar bitta joyda."
     },
     {
      "t": "Bir nechta filial",
      "d": "Har filialning qoldig'i va savdosi alohida, umumiy hisobot esa Dash'da."
     }
    ],
    "stepsH": "Uch qadamda boshlang",
    "steps": [
     {
      "t": "Dorilarni yuklang",
      "d": "Excel'dan yoki shtrix-kod bilan: biz yordam beramiz."
     },
     {
      "t": "Uskunani ulang",
      "d": "Shtrix-kod skaneri, chek printeri va karta terminali."
     },
     {
      "t": "Savdoni boshlang",
      "d": "Farmatsevtlarni joyida o'qitamiz, keyin Telegramda yordam beramiz."
     }
    ],
    "faq": [
     {
      "q": "Dorini qutidan dona bilan sotsa bo'ladimi?",
      "a": "Ha. Har dori uchun qadoqlarni belgilaysiz: quti, blister yoki dona, har birining o'z narxi bilan. Qoldiq birlikda yuritiladi, shuning uchun aniq qoladi."
     },
     {
      "q": "Yaroqlilik muddatini kuzatadimi?",
      "a": "Ha. Har yetkazib berish o'z muddati bilan partiya sifatida saqlanadi. Muddati yaqinlashgan partiyalarni Dash ro'yxat qilib ko'rsatadi."
     },
     {
      "q": "Asl belgisi markirovkasi bilan ishlaydimi?",
      "a": "Ha. Markirovkalangan tovarning har bir donasi kodi bilan skanerlanadi va kod fiskal chekka yoziladi."
     },
     {
      "q": "Fiskal chek chiqaradimi?",
      "a": "Ha, har savdo va qaytarish chek bilan rasmiylashtiriladi."
     },
     {
      "q": "Internet uzilsa ishlaydimi?",
      "a": "Ha, savdo davom etadi. Aloqa qaytgach, ma'lumotlar o'zi sinxronlanadi."
     },
     {
      "q": "Narxi qancha?",
      "a": "Bepul tarif bor. Pullik tariflar oyiga 350 000 so'mdan boshlanadi va filiallar soniga qarab tanlanadi."
     }
    ],
    "ctaH": "Dorixonangizni avtomatlashtiring"
   },
   "ru": {
    "title": "Программа для аптеки — касса, партии, сроки годности и Asl Belgisi",
    "desc": "Программа для аптеки в Узбекистане: продажа по штрихкоду, продажа упаковкой или поштучно, учёт партий и сроков годности, коды маркировки Asl Belgisi и фискальный чек. Работает без интернета.",
    "name": "Программа для аптеки",
    "h1": "Программа для аптеки",
    "lead": "MarketPOS автоматизирует аптеку: лекарство попадает в чек по штрихкоду за секунду, продаётся упаковкой или поштучно, остатки ведутся по партиям, а Dash заранее показывает, у чего подходит срок годности.",
    "probH": "Что мешает аптеке?",
    "prob": [
     {
      "t": "Просроченные лекарства",
      "d": "Какая партия скоро истекает, приходится искать на полке. Не успели — товар списывается вместе с деньгами."
     },
     {
      "t": "Продажа поштучно из упаковки",
      "d": "Покупатель просит один блистер. Остаток и цена, посчитанные вручную, к концу дня не сходятся."
     },
     {
      "t": "Маркировка и чек",
      "d": "Каждая единица маркированного лекарства должна попасть в чек со своим кодом. Вручную это медленно и с ошибками."
     }
    ],
    "featH": "Что MarketPOS делает в аптеке?",
    "featP": "Касса, партии и закупки — в одной системе. Владелец видит всё в Dash.",
    "feat": [
     {
      "t": "Быстрая продажа по штрихкоду",
      "d": "Подключается сканер: лекарство сразу в чеке, цена подставляется сама. Есть и поиск по названию."
     },
     {
      "t": "Упаковкой или поштучно",
      "d": "Любое лекарство продаётся и упаковкой, и поштучно, у каждого варианта своя цена. Остаток остаётся точным."
     },
     {
      "t": "Партии и сроки годности",
      "d": "Каждая поставка хранится отдельной партией со своим сроком. Dash заранее показывает, у чего срок подходит к концу."
     },
     {
      "t": "Коды Asl Belgisi",
      "d": "Маркированное лекарство сканируется поштучно по коду, и код попадает в фискальный чек."
     },
     {
      "t": "Закупки и поставщики",
      "d": "Правила пополнения подсказывают, что заканчивается. Закупки и поставщики — в одном месте."
     },
     {
      "t": "Несколько филиалов",
      "d": "Остатки и продажи у каждой аптеки свои, общий отчёт — в Dash."
     }
    ],
    "stepsH": "Начните в три шага",
    "steps": [
     {
      "t": "Загрузите товары",
      "d": "Из Excel или по штрихкоду — поможем сами."
     },
     {
      "t": "Подключите оборудование",
      "d": "Сканер штрихкодов, чековый принтер и терминал."
     },
     {
      "t": "Начните продавать",
      "d": "Обучим фармацевтов на месте, дальше поддержка в Telegram."
     }
    ],
    "faq": [
     {
      "q": "Можно продавать лекарство поштучно из упаковки?",
      "a": "Да. Для каждого лекарства задаются фасовки — упаковка, блистер или штука, каждая со своей ценой. Остаток ведётся в единицах и остаётся точным."
     },
     {
      "q": "Учитываются ли сроки годности?",
      "a": "Да. Каждая поставка хранится партией со своим сроком годности. Партии, у которых срок подходит к концу, Dash показывает списком."
     },
     {
      "q": "Работает ли с маркировкой Asl Belgisi?",
      "a": "Да. Каждая единица маркированного товара сканируется по коду, и код записывается в фискальный чек."
     },
     {
      "q": "Печатает ли фискальный чек?",
      "a": "Да, каждая продажа и возврат оформляются чеком."
     },
     {
      "q": "Работает ли без интернета?",
      "a": "Да, продажи продолжаются. Когда связь вернётся, данные синхронизируются сами."
     },
     {
      "q": "Сколько стоит?",
      "a": "Есть бесплатный тариф. Платные тарифы — от 350 000 сумов в месяц, выбираются по числу филиалов."
     }
    ],
    "ctaH": "Автоматизируйте свою аптеку"
   },
   "en": {
    "title": "Pharmacy POS software — till, batches, expiry dates and Asl Belgisi",
    "desc": "Pharmacy software for Uzbekistan: fast barcode sales, sell by the box or by the piece, batch and expiry tracking, Asl Belgisi marking codes and fiscal receipts. Works offline.",
    "name": "Pharmacy software",
    "h1": "Pharmacy software",
    "lead": "MarketPOS runs your pharmacy: a medicine is on the receipt the moment its barcode is scanned, it sells by the box or by the piece, stock is kept by batch, and Dash shows ahead of time what is about to expire.",
    "probH": "What makes running a pharmacy hard?",
    "prob": [
     {
      "t": "Expired stock",
      "d": "Finding which batch is about to expire means checking the shelves. Miss it, and the stock is written off with the money."
     },
     {
      "t": "Selling single strips from a box",
      "d": "A customer asks for one blister. Stock and prices counted by hand don't add up at the end of the day."
     },
     {
      "t": "Marking codes on the receipt",
      "d": "Every unit of a marked medicine has to reach the receipt with its own code. By hand, that is slow and error-prone."
     }
    ],
    "featH": "What MarketPOS does in a pharmacy",
    "featP": "Till, batches and purchasing in one system, and the owner sees all of it in Dash.",
    "feat": [
     {
      "t": "Fast barcode sales",
      "d": "Plug in a scanner: the medicine is on the receipt at once, with its price. Search by name works too."
     },
     {
      "t": "By the box or by the piece",
      "d": "Any medicine sells by the box or by the piece, each at its own price, and stock stays exact."
     },
     {
      "t": "Batches and expiry dates",
      "d": "Each delivery is kept as its own batch with its expiry date. Dash shows what is about to expire before it does."
     },
     {
      "t": "Asl Belgisi codes",
      "d": "Marked medicines are scanned unit by unit, and each code goes on the fiscal receipt."
     },
     {
      "t": "Purchasing and suppliers",
      "d": "Reorder rules tell you what is running low. Purchases and suppliers live in one place."
     },
     {
      "t": "Several branches",
      "d": "Each pharmacy keeps its own stock and sales; the combined report is in Dash."
     }
    ],
    "stepsH": "Start in three steps",
    "steps": [
     {
      "t": "Load your products",
      "d": "From Excel or by barcode — we help."
     },
     {
      "t": "Connect the hardware",
      "d": "Barcode scanner, receipt printer and card terminal."
     },
     {
      "t": "Start selling",
      "d": "We train your pharmacists on site, then support you on Telegram."
     }
    ],
    "faq": [
     {
      "q": "Can I sell single strips from a box?",
      "a": "Yes. Set the packs for each medicine — box, blister or piece — each with its own price. Stock is kept in units, so it stays exact."
     },
     {
      "q": "Does it track expiry dates?",
      "a": "Yes. Each delivery is kept as a batch with its expiry date, and Dash lists the batches that are about to expire."
     },
     {
      "q": "Does it work with Asl Belgisi marking?",
      "a": "Yes. Each unit of a marked product is scanned by its code, and the code is written on the fiscal receipt."
     },
     {
      "q": "Does it print fiscal receipts?",
      "a": "Yes, every sale and return gets a receipt."
     },
     {
      "q": "Does it work without internet?",
      "a": "Yes, sales go on. When the connection is back, the data syncs by itself."
     },
     {
      "q": "How much does it cost?",
      "a": "There is a free plan. Paid plans start at 350,000 so'm a month and are chosen by the number of branches."
     }
    ],
    "ctaH": "Automate your pharmacy"
   },
   "ko": {
    "title": "약국 POS 프로그램 — 계산대, 배치, 유통기한, Asl Belgisi",
    "desc": "우즈베키스탄 약국용 프로그램: 바코드 판매, 박스·낱개 판매, 배치와 유통기한 관리, Asl Belgisi 표시 코드, 영수증 발행. 인터넷 없이도 작동합니다.",
    "name": "약국 프로그램",
    "h1": "약국 프로그램",
    "lead": "MarketPOS가 약국을 자동화합니다. 바코드를 찍는 순간 약이 영수증에 올라가고, 박스나 낱개로 판매되며, 재고는 배치별로 관리되고, 유통기한이 다가오는 약은 Dash가 미리 알려 줍니다.",
    "probH": "약국 운영이 어려운 이유",
    "prob": [
     {
      "t": "유통기한 지난 약",
      "d": "어느 배치의 기한이 다가오는지 진열대를 직접 봐야 합니다. 놓치면 재고와 돈이 함께 폐기됩니다."
     },
     {
      "t": "박스에서 낱개 판매",
      "d": "손님은 블리스터 하나만 원합니다. 손으로 계산한 재고와 가격은 하루가 끝나면 맞지 않습니다."
     },
     {
      "t": "표시 코드와 영수증",
      "d": "표시 대상 의약품은 낱개마다 고유 코드가 영수증에 기록되어야 합니다. 수작업은 느리고 실수가 생깁니다."
     }
    ],
    "featH": "MarketPOS가 약국에서 하는 일",
    "featP": "계산대, 배치, 구매를 하나의 시스템에서. 사장님은 Dash에서 모두 확인합니다.",
    "feat": [
     {
      "t": "빠른 바코드 판매",
      "d": "스캐너를 연결하면 약이 바로 영수증에 올라가고 가격도 자동으로 표시됩니다. 이름 검색도 됩니다."
     },
     {
      "t": "박스 또는 낱개",
      "d": "모든 약을 박스로도 낱개로도 각각의 가격으로 판매하며, 재고는 정확하게 유지됩니다."
     },
     {
      "t": "배치와 유통기한",
      "d": "입고마다 유통기한과 함께 별도 배치로 관리됩니다. 기한이 다가오는 약은 Dash가 미리 보여 줍니다."
     },
     {
      "t": "Asl Belgisi 코드",
      "d": "표시 대상 의약품은 낱개마다 코드를 스캔하고, 코드는 영수증에 기록됩니다."
     },
     {
      "t": "구매와 공급업체",
      "d": "재주문 규칙이 부족해지는 품목을 알려 줍니다. 구매와 공급업체를 한곳에서 관리합니다."
     },
     {
      "t": "여러 지점",
      "d": "지점마다 재고와 판매를 따로 관리하고, 통합 보고서는 Dash에서 봅니다."
     }
    ],
    "stepsH": "세 단계로 시작하세요",
    "steps": [
     {
      "t": "상품 등록",
      "d": "엑셀이나 바코드로 — 저희가 도와드립니다."
     },
     {
      "t": "장비 연결",
      "d": "바코드 스캐너, 영수증 프린터, 카드 단말기."
     },
     {
      "t": "판매 시작",
      "d": "약사분들을 현장에서 교육하고, 이후 텔레그램으로 지원합니다."
     }
    ],
    "faq": [
     {
      "q": "박스에서 낱개로 팔 수 있나요?",
      "a": "네. 약마다 박스, 블리스터, 낱개 등 포장 단위를 각각의 가격으로 설정합니다. 재고는 단위로 관리되어 정확합니다."
     },
     {
      "q": "유통기한을 관리하나요?",
      "a": "네. 입고마다 유통기한이 있는 배치로 관리되며, 기한이 다가오는 배치는 Dash에 목록으로 표시됩니다."
     },
     {
      "q": "Asl Belgisi 표시제와 연동되나요?",
      "a": "네. 표시 대상 상품은 낱개마다 코드를 스캔하고, 코드는 영수증에 기록됩니다."
     },
     {
      "q": "영수증을 발행하나요?",
      "a": "네, 모든 판매와 반품에 영수증이 발행됩니다."
     },
     {
      "q": "인터넷 없이도 작동하나요?",
      "a": "네, 판매는 계속됩니다. 연결이 돌아오면 데이터가 자동으로 동기화됩니다."
     },
     {
      "q": "가격은 얼마인가요?",
      "a": "무료 요금제가 있습니다. 유료 요금제는 월 350,000숨부터이며 지점 수에 따라 선택합니다."
     }
    ],
    "ctaH": "약국을 자동화하세요"
   }
  }
 }
];
