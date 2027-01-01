import type { L } from "./types";

/**
 * The page /[lang]/services. Written for owners of shops and companies, not for recruiters:
 * what they get in their own words, and a real project next to each promise.
 */
export type Service = {
  id: string;
  /** Short name, for the list at the top of the page. */
  short: L;
  title: L;
  body: L;
  /** Projects that show it, and what each one is. */
  proof: { slug: string; what: L }[];
  /** Which pictures of the first project stand beside the text. */
  media: { kind: "site" | "phones" | "film" | "chat"; images: string[] };
  /** What the WhatsApp message already says when it opens. The visitor finishes the sentence. */
  message: L;
};

export const services: Service[] = [
  {
    id: "website",
    short: { en: "A website in two languages", ar: "موقع بلغتين" },
    title: { en: "A website in Arabic and English that you edit yourself", ar: "موقع بالعربية والإنجليزية تعدّله بنفسك" },
    body: {
      en: "Your services, your past work and how to reach you, in one place that reads well on a phone. You add a project or change a picture from a control panel, without calling a developer.",
      ar: "خدماتك وأعمالك وطرق التواصل معك في مكان واحد يسهل تصفّحه من الهاتف. وتضيف مشروعاً أو تغيّر صورة من لوحة تحكم، دون الرجوع إلى مبرمج.",
    },
    proof: [
      { slug: "sada-almasar", what: { en: "a construction company in Saudi Arabia", ar: "شركة مقاولات في السعودية" } },
      { slug: "label", what: { en: "a fashion brand in Damascus", ar: "علامة أزياء في دمشق" } },
      { slug: "direct-ways", what: { en: "a travel agency in the UAE, design and front-end only", ar: "وكالة سفر في الإمارات، التصميم والواجهات فقط" } },
    ],
    media: { kind: "site", images: ["hero.webp", "home-mobile.webp"] },
    message: { en: "Hi Mohammed, I need a website. My business is: ", ar: "مرحباً محمد، أحتاج موقعاً. عملي هو: " },
  },
  {
    id: "orders",
    short: { en: "Orders and bookings", ar: "طلبات وحجوزات" },
    title: { en: "An app or system that takes orders and bookings", ar: "تطبيق أو نظام يستقبل الطلبات والحجوزات" },
    body: {
      en: "Your customer chooses, sees the price and sends the order from their phone. It reaches your staff on one screen right away, and a booking is built so that two people do not get the same time.",
      ar: "يختار الزبون ويرى السعر ويرسل طلبه من هاتفه، فيصل فوراً إلى شاشة واحدة يعمل عليها موظفوك. ويُبنى الحجز بحيث لا يأخذ شخصان الموعد نفسه.",
    },
    proof: [
      { slug: "belle-biens", what: { en: "a flower, cake and coffee shop in Damascus", ar: "متجر ورد وكيك وقهوة في دمشق" } },
      { slug: "mss-airlines", what: { en: "my own booking system, for an airline I invented", ar: "نظام حجز من مشاريعي الخاصة، لشركة طيران متخيّلة" } },
    ],
    media: { kind: "phones", images: ["screen-home.webp", "screen-pbouquet.webp", "screen-track.webp"] },
    message: { en: "Hi Mohammed, I need a system for orders or bookings. Right now they reach me through: ", ar: "مرحباً محمد، أحتاج نظاماً للطلبات أو الحجوزات. تصلني الآن عن طريق: " },
  },
  {
    id: "3d",
    short: { en: "A building or product in 3D", ar: "مبنى أو منتج ثلاثي الأبعاد" },
    title: { en: "A building or a product in 3D, in the browser", ar: "مبنى أو منتج بعرض ثلاثي الأبعاد داخل المتصفح" },
    body: {
      en: "A buyer walks through a building that is still a plan, opens its floors and sees the area of each unit, from a link on their phone. Or they turn a product around and take it apart to see what it is made of.",
      ar: "يتجوّل المشتري في مبنى ما زال على المخطط، ويفتح طوابقه ويرى مساحة كل وحدة، من رابط على هاتفه. أو يدير المنتج بيده ويفكّكه ليرى ما بداخله.",
    },
    proof: [
      { slug: "building-3d", what: { en: "a planned 9-storey building, my own project", ar: "مبنى مخطّط من 9 طوابق، من مشاريعي الخاصة" } },
      { slug: "gt3rs", what: { en: "my own film of a car, not made for Porsche", ar: "فيلم عن سيارة من مشاريعي الخاصة، لا علاقة له بشركة Porsche" } },
      { slug: "spacecraft", what: { en: "a room designer for furniture stores, first version", ar: "مصمّم غرف لمتاجر الأثاث، نسخة أولى" } },
    ],
    media: { kind: "film", images: [] },
    message: { en: "Hi Mohammed, I want to show this in 3D: ", ar: "مرحباً محمد، أريد عرضاً ثلاثي الأبعاد لـ: " },
  },
  {
    id: "bot",
    short: { en: "A Telegram bot", ar: "بوت تيليغرام" },
    title: { en: "A Telegram bot for your institute or group", ar: "بوت تيليغرام لمعهدك أو مجموعتك" },
    body: {
      en: "It sends files, timetables and reminders to everyone who asks, so the same question is not answered by hand every day. You run it from an admin panel inside Telegram.",
      ar: "يرسل الملفات والمواعيد والتذكيرات لكل من يسأل، فلا يُجاب عن السؤال نفسه يدوياً كل يوم. وتديره من لوحة إدارة داخل تيليغرام.",
    },
    proof: [{ slug: "aspu-it-bot", what: { en: "for IT students at my university", ar: "لطلاب المعلوماتية في جامعتي" } }],
    media: { kind: "chat", images: ["latest.webp", "admin.webp"] },
    message: { en: "Hi Mohammed, I need a Telegram bot for: ", ar: "مرحباً محمد، أحتاج بوت تيليغرام لـ: " },
  },
];

export const servicesPage = {
  eyebrow: { en: "Services", ar: "الخدمات" },
  title: { en: "Websites, apps and 3D views for your business", ar: "مواقع وتطبيقات وعروض ثلاثية الأبعاد لعملك" },
  description: {
    en: "Websites in Arabic and English, ordering and booking systems, 3D views of buildings and products, and Telegram bots. By Mohammed Samman, software engineer in Damascus.",
    ar: "مواقع بالعربية والإنجليزية، وأنظمة طلبات وحجوزات، وعروض ثلاثية الأبعاد للمباني والمنتجات، وبوتات تيليغرام. من محمد سمان، مهندس برمجيات في دمشق.",
  },
  lead: {
    en: "I am Mohammed Samman, a software engineer in Damascus. I have delivered work to clients in Syria, Saudi Arabia and the UAE. Tell me what you need, and I will tell you what fits and what you can do without.",
    ar: "أنا محمد سمان، مهندس برمجيات في دمشق. سلّمت أعمالاً لعملاء في سوريا والسعودية والإمارات. أخبرني بما تحتاجه، وأخبرك بما ينفعك وما لا يلزمك.",
  },
  whatsapp: { en: "Message me on WhatsApp", ar: "راسلني على واتساب" },
  ask: { en: "Ask about this on WhatsApp", ar: "اسأل عن هذه الخدمة على واتساب" },
  email: { en: "Or by email", ar: "أو عبر البريد" },
  seen: { en: "See it in", ar: "شاهدها في" },
  list: { en: "On this page", ar: "في هذه الصفحة" },
  message: { en: "Hi Mohammed, I saw your services page. I need: ", ar: "مرحباً محمد، رأيت صفحة خدماتك. أحتاج: " },
  steps: {
    title: { en: "How it goes", ar: "كيف يسير العمل" },
    items: [
      { t: { en: "You write to me", ar: "تكتب لي" }, d: { en: "Two lines about your business and what you need are enough to start.", ar: "يكفي للبدء سطران عن عملك وما تحتاجه." } },
      { t: { en: "You get a written offer", ar: "يصلك عرض مكتوب" }, d: { en: "What I will build, what is not included, the price and the time it takes.", ar: "ما سأبنيه، وما لا يشمله العرض، والسعر والمدة." } },
      { t: { en: "You follow it on a test link", ar: "تتابع العمل على رابط تجريبي" }, d: { en: "Open it on your phone and tell me what to change before anyone else sees it.", ar: "تفتحه من هاتفك وتخبرني بما يتغيّر قبل أن يراه أحد." } },
      { t: { en: "You receive it in your name", ar: "تستلمه باسمك" }, d: { en: "The site, the domain and the accounts, and I show you how to use the control panel.", ar: "الموقع والدومين والحسابات، وأشرح لك استخدام لوحة التحكم." } },
    ],
  },
  questions: {
    title: { en: "Questions you may have", ar: "أسئلة متوقعة" },
    items: [
      {
        q: { en: "How much does it cost?", ar: "كم يكلّف؟" },
        a: {
          en: "It depends on the number of pages or screens and on what the system has to do. Send me what you need and you get a price in writing before you pay anything.",
          ar: "يعتمد ذلك على عدد الصفحات أو الشاشات وعلى ما يجب أن يفعله النظام. أرسل لي ما تحتاجه، ويصلك السعر مكتوباً قبل أن تدفع أي شيء.",
        },
      },
      {
        q: { en: "Do you work with companies outside Syria?", ar: "هل تعمل مع شركات خارج سوريا؟" },
        a: {
          en: "Yes. Two of the sites on this page were made for a construction company in Saudi Arabia and a travel agency in the UAE.",
          ar: "نعم. اثنان من المواقع في هذه الصفحة لشركة مقاولات في السعودية ووكالة سفر في الإمارات.",
        },
      },
      {
        q: { en: "What happens after delivery?", ar: "ماذا بعد التسليم؟" },
        a: {
          en: "You can run it yourself or give it to another developer. If you would like me to look after hosting and changes, we agree on that separately, by the month.",
          ar: "يمكنك أن تديره بنفسك أو تسلّمه لمبرمج آخر. وإن أردت أن أتابع الاستضافة والتعديلات، نتفق على ذلك باتفاق شهري منفصل.",
        },
      },
    ],
  },
  close: {
    title: { en: "Two lines about your business are enough.", ar: "يكفي سطران عن عملك." },
  },
} satisfies Record<string, L | object>;
