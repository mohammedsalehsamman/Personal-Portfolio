import type { CvVariant, L, SkillGroup } from "./types";

export const profile = {
  name: { en: "Mohammed Saleh Samman", ar: "محمد صالح سمّان" } satisfies L,
  /** The name as people type it into a search box: page titles and /about use it. */
  shortName: { en: "Mohammed Samman", ar: "محمد سمان" } satisfies L,
  /** Every spelling in use, for structured data. */
  aliases: ["Mohammed Samman", "محمد سمان", "محمد صالح سمّان", "محمد صالح سمان"],
  /** The Instagram user name. Shown as text on /about and in Contact, so a search for it finds this site. */
  handle: "mohammedsamman_",
  location: { en: "Damascus, Syria", ar: "دمشق، سوريا" } satisfies L,
  email: "contact@mohammedsamman.com",
  phone: "+963 985 911 577",
  links: {
    portfolio: "https://mohammedsamman.com",
    github: "https://github.com/mohammedsalehsamman",
    instagram: "https://www.instagram.com/mohammedsamman_/",
  },
  headline: {
    ai: {
      en: "AI Engineer · NLP & Machine Learning · Python",
      ar: "مهندس ذكاء اصطناعي · معالجة لغات طبيعية وتعلّم آلي · Python",
    },
    backend: {
      en: "Backend Engineer · Django · NestJS · PostgreSQL",
      ar: "مهندس أنظمة خلفية · Django · NestJS · PostgreSQL",
    },
  } satisfies Record<CvVariant, L>,
  /** Short role line for the portfolio hero. */
  role: {
    en: "AI & Backend Engineer",
    ar: "مهندس ذكاء اصطناعي وأنظمة خلفية",
  } satisfies L,
  /** One or two plain sentences for search results and link previews. */
  metaDescription: {
    en: "Mohammed Saleh Samman, backend and AI engineer in Damascus. Commerce and airline booking platforms, six free Windows tools for developers, trading research, and 3D films for the web.",
    ar: "محمد صالح سمّان، مهندس أنظمة خلفية وذكاء اصطناعي في دمشق. منصات تجارة وحجز طيران، وستة تطبيقات ويندوز مجانية للمطوّرين، وأبحاث تداول، وأفلام ثلاثية الأبعاد للويب.",
  } satisfies L,
  summary: {
    ai: {
      en: "AI Engineering graduate who builds the systems around models as carefully as the models themselves. Built the IEEE checker, claim-to-evidence analysis and metadata quality score of ASPU Insight, a research platform adopted by Alsham Private University. Builds leakage-safe ML pipelines with purged walk-forward validation, meta-labeling and causal backtesting, and the Django, Celery and PostgreSQL backends that serve them.",
      ar: "خريج هندسة ذكاء اصطناعي، أبني الأنظمة المحيطة بالنماذج بالعناية التي تُبنى بها النماذج نفسها. بنيت مدقّق IEEE وتحليل الادعاءات والأدلة ودرجة جودة البيانات الوصفية في ASPU Insight، المنصة البحثية التي اعتمدتها جامعة الشام الخاصة. وبنيت خطوط تعلّم آلي خالية من تسرّب البيانات بتحقق Walk-Forward مع Purging وMeta-Labeling واختبار رجعي سببي، والأنظمة الخلفية التي تخدمها بـ Django وCelery وPostgreSQL.",
    },
    backend: {
      en: "Backend engineer and AI Engineering graduate. Built Belle Biens, a commerce platform for a paying client (NestJS, PostgreSQL, Flutter and Next.js; 125 API operations, 800+ automated tests), a booking server that sells the last seat once under 200 simultaneous buyers, and six released Windows tools for developers in .NET. Focused on API design, data integrity, asynchronous processing and security.",
      ar: "مهندس أنظمة خلفية وخريج هندسة ذكاء اصطناعي. بنيت Belle Biens، منصة تجارة لعميل حقيقي (NestJS وPostgreSQL وFlutter وNext.js؛ 125 عملية API وأكثر من 800 اختبار آلي)، وخادم حجز يبيع المقعد الأخير مرة واحدة أمام 200 مشترٍ متزامن، وستة تطبيقات ويندوز للمطوّرين (.NET) منشورة للعموم. ركّزت على تصميم الواجهات البرمجية، وسلامة البيانات، والمعالجة غير المتزامنة، والأمان.",
    },
  } satisfies Record<CvVariant, L>,
  about: [
    {
      en: "I graduated in Information Engineering, majoring in Artificial Intelligence, from Alsham Private University in 2026. In my graduation project, ASPU Insight, I built a large part of the backend and three of its AI services. The university adopted it.",
      ar: "تخرّجت في هندسة المعلوماتية باختصاص الذكاء الاصطناعي من جامعة الشام الخاصة عام 2026. وفي مشروع تخرّجي ASPU Insight بنيت جزءاً كبيراً من النظام الخلفي وثلاثاً من خدمات الذكاء الاصطناعي، واعتمدته الجامعة.",
    },
    {
      en: "I ship for clients: a full commerce platform for a Damascus shop, and live sites for companies in Syria, Saudi Arabia and the UAE. For myself I build tools I need, a booking platform for an airline I invented, and 3D films for the browser.",
      ar: "أسلّم مشاريع لعملاء: منصة تجارة متكاملة لمتجر في دمشق، ومواقع منشورة لشركات في سوريا والسعودية والإمارات. ولنفسي أبني أدوات أحتاجها، ومنصة حجز لشركة طيران اخترعتها، وأفلاماً ثلاثية الأبعاد للمتصفح.",
    },
    {
      en: "I care about the unglamorous parts that make software trustworthy: contracts, transactions, tests, and numbers that say how they were measured.",
      ar: "يهمّني ما لا يلفت النظر لكنه يصنع الثقة بالبرمجيات: العقود البرمجية، والمعاملات، والاختبارات، وأرقام تذكر كيف قيست.",
    },
  ] satisfies L[],
  education: {
    degree: {
      en: "B.Eng. Information Engineering — Artificial Intelligence",
      ar: "بكالوريوس هندسة المعلوماتية — اختصاص الذكاء الاصطناعي",
    } satisfies L,
    school: {
      en: "Alsham Private University (ASPU), Damascus",
      ar: "جامعة الشام الخاصة (ASPU)، دمشق",
    } satisfies L,
    period: { en: "Graduated August 2026", ar: "تخرّج آب 2026" } satisfies L,
  },
  languages: [
    { en: "Arabic — native", ar: "العربية — اللغة الأم" },
    { en: "English — advanced", ar: "الإنجليزية — متقدّم" },
  ] satisfies L[],
};

/** `proof` links each group to the projects that show it best, so the list is never just a list. */
export const skills: SkillGroup[] = [
  {
    title: { en: "Backend", ar: "الأنظمة الخلفية" },
    items: ["Django", "Django REST Framework", "django-ninja", "NestJS", "Prisma", "Celery", "Django Channels", "OpenAPI", "REST", "JWT / OAuth", "WebSockets / SSE", "Stripe"],
    proof: ["belle-biens", "mss-airlines", "aspu-insight"],
    cvOrder: { ai: 2, backend: 1 },
  },
  {
    title: { en: "Languages", ar: "لغات البرمجة" },
    items: ["Python", "TypeScript", "C#", "SQL", "Dart", "Java", "JavaScript"],
    proof: ["momentum-signal-system", "mss-suite", "dscc-dis"],
    cvOrder: { ai: 3, backend: 2 },
  },
  {
    title: { en: "Data & Infrastructure", ar: "البيانات والبنية التحتية" },
    items: ["PostgreSQL", "MySQL", "SQLite", "Redis / Valkey", "Supabase", "Docker", "Linux", "GitHub Actions", "Vercel", "Cloudflare"],
    proof: ["mss-airlines", "datalens", "al-mawwar"],
    cvOrder: { ai: 4, backend: 3 },
  },
  {
    title: { en: "AI / ML", ar: "الذكاء الاصطناعي / التعلّم الآلي" },
    items: ["Hugging Face Transformers", "Sentence-Transformers", "Zero-shot classification", "Embeddings & semantic search", "XGBoost", "scikit-learn", "SHAP", "Pandas", "NumPy", "Time-series validation"],
    proof: ["momentum-signal-system", "aspu-insight", "telecom-churn"],
    cvOrder: { ai: 1, backend: 4 },
  },
  {
    title: { en: "Desktop & Mobile", ar: "سطح المكتب والجوال" },
    items: [".NET 10", "WPF", "Flutter", "Capacitor", "Inno Setup"],
    proof: ["mss-suite", "belle-biens", "mss-vpn"],
    cvOrder: { ai: 7, backend: 5 },
  },
  {
    title: { en: "Frontend & 3D", ar: "الواجهات والبعد الثالث" },
    items: ["React", "Next.js", "Tailwind CSS", "TanStack Start", "three.js / React Three Fiber", "GSAP", "Blender (Python)"],
    proof: ["gt3rs", "spacecraft", "label"],
    cvOrder: { ai: 6, backend: 6 },
  },
  {
    title: { en: "Testing & Quality", ar: "الاختبار والجودة" },
    items: ["pytest", "xUnit", "Jest / Vitest", "Playwright", "k6", "Locust", "OWASP ZAP", "Lighthouse / axe-core"],
    proof: ["mss-airlines", "webaudit", "belle-biens"],
    cvOrder: { ai: 5, backend: 7 },
  },
];
