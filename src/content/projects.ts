import type { Project } from "./types";

const gh = (repo: string) => `https://github.com/mohammedsalehsamman/${repo}`;

export const projects: Project[] = [
  {
    // CV shows Belle under Experience; this entry powers the portfolio case study.
    slug: "belle-biens",
    featured: 1,
    name: { en: "Belle Biens", ar: "Belle Biens" },
    tagline: {
      en: "Commerce platform for a flower, cake & coffee shop — API, mobile app, staff dashboard",
      ar: "منصة تجارة لمتجر ورد وكيك وقهوة — واجهة برمجية وتطبيق جوال ولوحة موظفين",
    },
    period: "2026",
    role: { en: "Freelance full-stack engineer — client project", ar: "مهندس برمجيات متكاملة — مشروع لعميل" },
    stack: ["NestJS 12", "Prisma", "PostgreSQL", "Redis", "Flutter", "Riverpod", "Next.js 16", "OpenAPI", "Docker", "k6"],
    metrics: [
      { value: "125", label: { en: "API operations", ar: "عملية API" } },
      { value: "806", label: { en: "automated tests", ar: "اختبار آلي" } },
      { value: "23 ms", label: { en: "p95 browsing latency", ar: "زمن استجابة p95" } },
      { value: "36", label: { en: "database tables", ar: "جدولاً" } },
    ],
    images: [
      { src: "/work/belle-biens/screen-home.webp", frame: "phone", alt: { en: "Belle Biens app home screen in Arabic", ar: "الشاشة الرئيسية لتطبيق Belle Biens" } },
      { src: "/work/belle-biens/screen-dsg1.webp", frame: "phone", alt: { en: "Bouquet designer, step 1 of 4", ar: "مصمّم الباقات، الخطوة 1 من 4" } },
      { src: "/work/belle-biens/screen-pbouquet.webp", frame: "phone", alt: { en: "Bouquet product page with a link into the designer", ar: "صفحة باقة جاهزة مع زر لتخصيصها في المصمّم" } },
      { src: "/work/belle-biens/screen-checkout.webp", frame: "phone", alt: { en: "Checkout with delivery slot and payment choice", ar: "إتمام الطلب مع اختيار موعد التوصيل وطريقة الدفع" } },
      { src: "/work/belle-biens/screen-track.webp", frame: "phone", alt: { en: "Order tracking screen", ar: "شاشة تتبّع الطلب" } },
      { src: "/work/belle-biens/preview_luxury-100-stems-three-colors.webp", frame: "plain", alt: { en: "Rendered 100-stem bouquet preview from the shared layout engine", ar: "معاينة باقة من 100 وردة ناتجة عن محرك التنسيق المشترك" } },
    ],
    cvOrder: {},
    bullets: [],
  },
  {
    slug: "aspu-insight",
    live: "https://www.aspuinsight.duckdns.org",
    kind: "graduation",
    featured: 3,
    name: { en: "ASPU Insight", ar: "ASPU Insight" },
    tagline: {
      en: "AI-powered research submission & peer-review platform",
      ar: "منصة لتقديم الأبحاث وتحكيمها مدعومة بالذكاء الاصطناعي",
    },
    period: "2026",
    role: { en: "Backend & AI lead — graduation project", ar: "مسؤول النظام الخلفي والذكاء الاصطناعي — مشروع التخرج" },
    stack: [
      "Django 5.2",
      "DRF",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Django Channels",
      "PyTorch",
      "Sentence-Transformers",
      "KeyBERT",
      "Docker",
    ],
    metrics: [
      { value: "852", label: { en: "automated tests", ar: "اختبار آلي" } },
      { value: "89%", label: { en: "test coverage", ar: "تغطية الاختبارات" } },
      { value: "76", label: { en: "API routes", ar: "مسار API" } },
      { value: "10", label: { en: "model experiments", ar: "تجربة تدريب" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("aspu-insight") }],
    images: [
      { src: "/work/aspu-insight/home.webp", frame: "browser", alt: { en: "ASPU Insight journal home page", ar: "الصفحة الرئيسية لمجلة ASPU Insight" } },
      { src: "/work/aspu-insight/admin.webp", frame: "browser", alt: { en: "Admin dashboard with users and papers by status", ar: "لوحة الإدارة: المستخدمون والأبحاث حسب الحالة" } },
      { src: "/work/aspu-insight/editor.webp", frame: "browser", alt: { en: "Editor workspace with papers awaiting review", ar: "مساحة المحرّر مع الأبحاث بانتظار التحكيم" } },
      { src: "/work/aspu-insight/home-mobile.webp", frame: "phone", alt: { en: "Home page on a phone", ar: "الصفحة الرئيسية على الجوال" } },
    ],
    cvOrder: { ai: 1, backend: 1 },
    bullets: [
      {
        cv: ["ai", "backend"],
        text: {
          en: "Led the backend and AI of a research submission and peer-review platform adopted by Alsham Private University: Django 5.2, DRF, JWT and PostgreSQL, with 21 data models and 76 API routes covering submission, committee assignment and multi-role review.",
          ar: "قدت النظام الخلفي والذكاء الاصطناعي لمنصة تقديم الأبحاث وتحكيمها التي اعتمدتها جامعة الشام الخاصة: Django 5.2 وDRF وJWT وPostgreSQL، مع 21 نموذج بيانات و76 مساراً تغطي التقديم وتعيين اللجان والتحكيم متعدد الأدوار.",
        },
      },
      {
        cv: ["ai", "backend"],
        text: {
          en: "Fine-tuned a multilingual MiniLM sentence-transformer for Arabic/English plagiarism detection across 10 tracked experiments, combining internal embedding similarity search with external source verification.",
          ar: "درّبت نموذج MiniLM متعدد اللغات (Sentence-Transformer) لكشف الانتحال بالعربية والإنجليزية عبر 10 تجارب موثّقة، يجمع بين البحث بالتشابه الدلالي داخلياً والتحقق من المصادر الخارجية.",
        },
      },
      {
        cv: ["ai"],
        text: {
          en: "Built an IEEE citation compliance checker that parses PDF/DOCX papers, matches in-text citations to references and verifies DOIs through the Crossref API.",
          ar: "بنيت مدقّقاً لتوافق الاستشهادات مع معيار IEEE يحلّل ملفات PDF/DOCX ويطابق الاستشهادات بالمراجع ويتحقق من معرّفات DOI عبر Crossref API.",
        },
      },
      {
        cv: ["ai"],
        text: {
          en: "Developed an NLP claim-evidence graph extractor, metadata quality scoring, and an embedding-based paper and reviewer recommendation engine to support reviewers.",
          ar: "طوّرت مستخرجاً لمخطط الادعاءات والأدلة بمعالجة اللغات الطبيعية، وتقييماً لجودة البيانات الوصفية، ومحرك توصية بالأبحاث والمحكّمين قائماً على التضمينات الدلالية.",
        },
      },
      {
        cv: ["ai", "backend"],
        text: {
          en: "Moved plagiarism checks, citation analysis and embedding jobs to Celery/Redis workers, with real-time notifications over Django Channels and Daphne.",
          ar: "نقلت فحص الانتحال وتحليل الاستشهادات وتوليد التضمينات إلى عمّال Celery/Redis، مع إشعارات فورية عبر Django Channels وDaphne.",
        },
      },
      {
        cv: ["ai", "backend"],
        text: {
          en: "Reached 852 tests and 89% coverage, load-tested with Locust, documented the API with OpenAPI (drf-spectacular), hardened login with django-axes, and deployed a 7-service Docker Compose stack to Oracle Cloud ARM through GitHub Actions.",
          ar: "وصلت إلى 852 اختباراً وتغطية 89%، واختبرت الحمل بـ Locust، ووثّقت الواجهة بـ OpenAPI (drf-spectacular)، وحصّنت تسجيل الدخول بـ django-axes، ونشرت 7 خدمات عبر Docker Compose على Oracle Cloud ARM بواسطة GitHub Actions.",
        },
      },
    ],
  },
  {
    slug: "momentum-signal-system",
    featured: 2,
    name: { en: "Momentum Signal System", ar: "Momentum Signal System" },
    tagline: {
      en: "ML trading research & execution SaaS for XAU/USD",
      ar: "منصة SaaS لأبحاث وتنفيذ التداول بالتعلّم الآلي على الذهب",
    },
    period: "2025 – 2026",
    stack: [
      "Django 6",
      "DRF",
      "Celery",
      "Channels",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "XGBoost",
      "scikit-learn",
      "TA-Lib",
      "MetaTrader 5",
      "React",
    ],
    metrics: [
      { value: "25", label: { en: "ATR-normalised features", ar: "ميزة مطبّعة بـ ATR" } },
      { value: "9", label: { en: "strategies under look-ahead tests", ar: "استراتيجيات تحت اختبار التسرّب" } },
      { value: "~450", label: { en: "backend tests", ar: "اختبار للنظام الخلفي" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("momentum-signal-system-backend") }],
    images: [
      { src: "/work/momentum-signal-system/landing.webp", frame: "browser", alt: { en: "Momentum Signal System landing page with a sample XAU/USD signal card", ar: "الصفحة الرئيسية مع بطاقة إشارة تجريبية للذهب" } },
      { src: "/work/momentum-signal-system/landing-2.webp", frame: "browser", alt: { en: "Feature overview: signals, risk management, MT5 sync", ar: "نظرة على الميزات: الإشارات وإدارة المخاطر والربط مع MT5" } },
      { src: "/work/momentum-signal-system/mt5-docs.webp", frame: "browser", alt: { en: "MT5 integration documentation page", ar: "صفحة توثيق الربط مع MetaTrader 5" } },
    ],
    cvOrder: { ai: 2, backend: 2 },
    bullets: [
      {
        cv: ["ai"],
        text: {
          en: "Built an XGBoost meta-labeling model (25 ATR-normalised features) that approves or rejects rule-based XAU/USD setups, trained with purged expanding walk-forward validation, an embargo, isotonic calibration and an untouched holdout.",
          ar: "بنيت نموذج Meta-Labeling بـ XGBoost (25 ميزة مطبّعة بـ ATR) يقبل أو يرفض إشارات الذهب الناتجة عن القواعد، مدرّباً بتحقق Walk-Forward توسّعي مع Purging وEmbargo ومعايرة Isotonic وفترة اختبار نهائية لم تُلمس.",
        },
      },
      {
        cv: ["ai"],
        text: {
          en: "Wrote a causal backtester that reuses the live risk manager: bid/ask fills on M1 bars, stop-first resolution, an hour-of-week spread model, slippage, commission and Monte Carlo drawdown, with look-ahead tests across 9 strategies.",
          ar: "كتبت محرك اختبار رجعي سببي يعيد استخدام مدير المخاطر الحي: تنفيذ على Bid/Ask بشموع دقيقة، وأولوية وقف الخسارة، ونموذج سبريد حسب ساعة الأسبوع، وانزلاق وعمولة، وتقدير السحب بـ Monte Carlo، مع اختبارات تسرّب لـ 9 استراتيجيات.",
        },
      },
      {
        cv: ["ai"],
        text: {
          en: "Audited earlier research for look-ahead leakage and gated every model behind readiness stages: demo-only until out-of-sample results stay positive after costs, with SHA-256-pinned model files that refuse feature-schema mismatches.",
          ar: "راجعت الأبحاث السابقة بحثاً عن تسرّب البيانات المستقبلية، وأخضعت كل نموذج لمراحل جاهزية: حساب تجريبي فقط حتى تبقى النتائج خارج العينة إيجابية بعد التكاليف، مع تثبيت ملفات النماذج ببصمة SHA-256 ورفض أي اختلاف في مخطط الميزات.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "Built a subscription SaaS (Django 6, DRF, Celery, Channels, PostgreSQL, Stripe) that runs automated MetaTrader 5 strategies on users' own accounts, with KYC, an admin panel and live trade streaming over WebSockets.",
          ar: "بنيت منصة SaaS باشتراكات (Django 6 وDRF وCelery وChannels وPostgreSQL وStripe) تشغّل استراتيجيات MetaTrader 5 آلياً على حسابات المستخدمين، مع توثيق الهوية KYC ولوحة إدارة وبث مباشر للصفقات عبر WebSockets.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "Designed a distributed execution gateway: Linux web servers dispatch orders to Windows MT5 terminal nodes through per-terminal Celery workers, with Redis locks and Fernet-encrypted broker credentials.",
          ar: "صمّمت بوابة تنفيذ موزّعة: خوادم Linux ترسل الأوامر إلى عُقد MT5 على Windows عبر عامل Celery لكل منصة، مع أقفال Redis وتشفير بيانات الوسيط بـ Fernet.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "Added ~450 backend tests, look-ahead tests for 9 strategies, and SHA-256-verified model loading that refuses feature-schema mismatches.",
          ar: "أضفت نحو 450 اختباراً للنظام الخلفي، واختبارات تسرّب لـ 9 استراتيجيات، وتحميلاً للنماذج موثّقاً ببصمة SHA-256 يرفض اختلاف مخطط الميزات.",
        },
      },
    ],
  },
  {
    slug: "telecom-churn",
    featured: 6,
    name: { en: "Telecom Customer Churn Prediction", ar: "التنبؤ بتسرّب عملاء الاتصالات" },
    tagline: {
      en: "10-model comparison with SMOTE, SHAP and segmentation",
      ar: "مقارنة 10 نماذج مع SMOTE وSHAP وتقسيم العملاء",
    },
    period: "2025",
    stack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "CatBoost", "imbalanced-learn", "SHAP", "Pandas"],
    metrics: [
      { value: "0.79", label: { en: "recall (SVM + SMOTE)", ar: "Recall (SVM + SMOTE)" } },
      { value: "0.85", label: { en: "best ROC-AUC", ar: "أفضل ROC-AUC" } },
      { value: "7,043", label: { en: "customers", ar: "عميل" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: "https://github.com/Mohammedsamman18/telecom-churn-prediction" }],
    images: [
      { src: "/work/telecom-churn/f1-comparison.webp", frame: "plain", alt: { en: "F1, recall, precision and ROC-AUC for 10 models, with and without SMOTE", ar: "مقارنة F1 وRecall وPrecision وROC-AUC لـ 10 نماذج مع SMOTE وبدونه" } },
      { src: "/work/telecom-churn/roc-curves.webp", frame: "plain", alt: { en: "ROC curves of the compared models", ar: "منحنيات ROC للنماذج المقارنة" } },
      { src: "/work/telecom-churn/shap-summary.webp", frame: "plain", alt: { en: "SHAP summary of the features that drive churn", ar: "ملخص SHAP للميزات المؤثرة في التسرّب" } },
      { src: "/work/telecom-churn/segments.webp", frame: "plain", alt: { en: "Customer segments by tenure and monthly charges", ar: "شرائح العملاء حسب مدة الاشتراك والفاتورة الشهرية" } },
    ],
    cvOrder: { ai: 3 },
    bullets: [
      {
        cv: ["ai"],
        text: {
          en: "Compared 10 classifiers (Logistic Regression, SVM, XGBoost, LightGBM, CatBoost and others) on 7,043 customers with and without SMOTE: best recall 0.79 (SVM + SMOTE, ROC-AUC 0.82) and best ROC-AUC 0.85 (Logistic Regression).",
          ar: "قارنت 10 مصنّفات (Logistic Regression وSVM وXGBoost وLightGBM وCatBoost وغيرها) على 7,043 عميلاً مع SMOTE وبدونه: أفضل Recall بلغ 0.79 (SVM + SMOTE، ROC-AUC 0.82) وأفضل ROC-AUC بلغ 0.85 (Logistic Regression).",
        },
      },
      {
        cv: ["ai"],
        text: {
          en: "Explained churn drivers with SHAP and segmented customers with K-Means, isolating a high-risk segment with 47% churn versus 12% in the lowest-risk segment.",
          ar: "فسّرت أسباب التسرّب بـ SHAP وقسّمت العملاء بـ K-Means، فحدّدت شريحة عالية الخطورة بنسبة تسرّب 47% مقابل 12% في الشريحة الأقل خطورة.",
        },
      },
    ],
  },
  {
    slug: "aspu-it-bot",
    live: "https://t.me/MSS_ASPUIT_bot",
    featured: 5,
    name: { en: "ASPU IT Bot", ar: "بوت ASPU IT" },
    tagline: {
      en: "Telegram bot delivering lectures to IT students",
      ar: "بوت تيليغرام يوصل المحاضرات لطلاب المعلوماتية",
    },
    period: "2026",
    stack: ["Python", "aiogram 3", "SQLAlchemy (async)", "APScheduler", "Google Drive API", "Docker", "pytest"],
    metrics: [],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("ASPU_IT_BOT") }],
    images: [
      { src: "/work/aspu-it-bot/latest.webp", frame: "plain", alt: { en: "Latest uploads: lectures synced from Google Drive, with paging", ar: "آخر الإضافات: محاضرات متزامنة من Google Drive مقسّمة على صفحات" } },
      { src: "/work/aspu-it-bot/subjects.webp", frame: "plain", alt: { en: "Pick a year, choose your subjects, check upcoming exams", ar: "اختيار السنة الدراسية والمواد ومتابعة الامتحانات القادمة" } },
      { src: "/work/aspu-it-bot/admin.webp", frame: "plain", alt: { en: "Admin panel: join requests, contributions, exams, broadcast, Drive sync, backup", ar: "لوحة الإدارة: طلبات الانضمام والمساهمات والامتحانات والإذاعة ومزامنة Drive والنسخ الاحتياطي" } },
    ],
    cvOrder: { backend: 3 },
    cvOneLine: {
      cv: ["ai"],
      text: {
        en: "ASPU IT Bot — async Telegram bot (aiogram 3, SQLAlchemy) serving lectures synced from Google Drive, with exam reminders and PDF security scanning.",
        ar: "بوت ASPU IT — بوت تيليغرام غير متزامن (aiogram 3 وSQLAlchemy) يقدّم المحاضرات المتزامنة من Google Drive مع تذكير بالامتحانات وفحص أمني لملفات PDF.",
      },
    },
    bullets: [
      {
        cv: ["backend"],
        text: {
          en: "Built a Telegram bot (aiogram 3, async SQLAlchemy, APScheduler) that serves IT students their lectures synced from Google Drive, with exam reminders and an admin panel.",
          ar: "بنيت بوت تيليغرام (aiogram 3 وSQLAlchemy غير المتزامن وAPScheduler) يقدّم لطلاب المعلوماتية محاضراتهم المتزامنة من Google Drive مع تذكير بالامتحانات ولوحة إدارة.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "Accepted student-contributed files safely through PDF security scanning; containerised with Docker and covered with pytest.",
          ar: "أتحت للطلاب رفع ملفات بأمان عبر فحص أمني لملفات PDF، مع حاويات Docker واختبارات pytest.",
        },
      },
    ],
  },
  {
    slug: "multi-chain-wallet",
    featured: 4,
    name: { en: "Multi-Chain Wallet", ar: "محفظة متعددة السلاسل" },
    tagline: {
      en: "Mobile crypto wallet for 8 chains",
      ar: "محفظة عملات رقمية للجوال تدعم 8 شبكات",
    },
    period: "2025",
    stack: ["React Native", "Expo", "TypeScript", "ethers.js", "Reanimated", "SecureStore"],
    metrics: [
      { value: "8", label: { en: "chains incl. TRON", ar: "شبكات منها TRON" } },
      { value: "13", label: { en: "screens", ar: "شاشة" } },
    ],
    images: [{ src: "/work/multi-chain-wallet/start.webp", frame: "phone", alt: { en: "Wallet welcome screen: create or import a wallet", ar: "شاشة البداية: إنشاء محفظة أو استيراد محفظة" } }],
    cvOrder: {},
    cvOneLine: {
      cv: ["ai", "backend"],
      text: {
        en: "Multi-Chain Wallet — React Native/Expo wallet for 8 EVM and TRON chains: send flow, swaps, portfolio, biometric lock and SecureStore.",
        ar: "محفظة متعددة السلاسل — تطبيق React Native/Expo لـ 8 شبكات EVM وTRON: إرسال، تبديل، محفظة استثمارية، قفل بالبصمة وتخزين آمن.",
      },
    },
    bullets: [],
  },
  {
    slug: "sheda-online",
    live: "https://sheda-online.vercel.app",
    featured: 7,
    name: { en: "Sheda Online", ar: "شدّة أونلاين" },
    tagline: {
      en: "Real-time multiplayer version of a traditional card game",
      ar: "نسخة جماعية فورية من لعبة ورق شعبية",
    },
    period: "2025",
    stack: ["React", "TypeScript", "Supabase Realtime", "Deno Edge Functions", "PostgreSQL RLS", "Tailwind"],
    metrics: [{ value: "4", label: { en: "bot difficulty levels", ar: "مستويات للاعب الآلي" } }],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("sheda-online") }],
    images: [
      { src: "/work/sheda-online/table.webp", frame: "browser", alt: { en: "Game table against three bots", ar: "طاولة اللعب ضد ثلاثة لاعبين آليين" } },
      { src: "/work/sheda-online/home.webp", frame: "browser", alt: { en: "Home screen: play solo or online with friends", ar: "الشاشة الرئيسية: لعب فردي أو أونلاين مع الأصدقاء" } },
      { src: "/work/sheda-online/levels.webp", frame: "browser", alt: { en: "Choosing the bots' difficulty", ar: "اختيار مستوى صعوبة اللاعبين الآليين" } },
      { src: "/work/sheda-online/table-mobile.webp", frame: "phone", alt: { en: "The table on a phone", ar: "الطاولة على الجوال" } },
    ],
    cvOrder: {},
    cvOneLine: {
      cv: ["ai", "backend"],
      text: {
        en: "Sheda Online — real-time 2v2 card game: Supabase Realtime, an authoritative Deno Edge Function game server and row-level security; 800-line rules engine with AI bots.",
        ar: "شدّة أونلاين — لعبة ورق 2 ضد 2 فورية: Supabase Realtime وخادم لعب موثوق عبر Deno Edge Function وأمان على مستوى الصفوف؛ ومحرك قواعد من 800 سطر مع لاعبين آليين.",
      },
    },
    bullets: [],
  },
  {
    slug: "dscc-dis",
    name: { en: "DSCC Distributed System", ar: "نظام DSCC الموزّع" },
    tagline: {
      en: "SOAP + RMI distributed services in Java",
      ar: "خدمات موزّعة بـ SOAP وRMI بلغة Java",
    },
    period: "2026",
    stack: ["Java 17", "JAX-WS", "Java RMI", "Maven", "Swing", "SQLite"],
    metrics: [],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("dscc-dis") }],
    images: [
      { src: "/work/dscc-dis/dashboard.webp", frame: "plain", alt: { en: "Dashboard combining both servers: SOAP employees and payroll, RMI library stats, and a live activity feed", ar: "لوحة تجمع الخادمين: الموظفون والرواتب عبر SOAP، وإحصاءات المكتبة عبر RMI، مع سجل نشاط مباشر" } },
      { src: "/work/dscc-dis/employees.webp", frame: "plain", alt: { en: "Employees over SOAP: search, filter by department, add, edit, delete, CSV and PDF export", ar: "الموظفون عبر SOAP: بحث وتصفية حسب القسم وإضافة وتعديل وحذف وتصدير CSV وPDF" } },
      { src: "/work/dscc-dis/reports.webp", frame: "plain", alt: { en: "Reports: overdue loans with fines so far, from RMI listLoans", ar: "التقارير: الإعارات المتأخرة مع الغرامات المترتبة، من RMI listLoans" } },
      { src: "/work/dscc-dis/sign-in.webp", frame: "plain", alt: { en: "One sign-in for both systems, as employee or student", ar: "تسجيل دخول واحد للنظامين، كموظف أو كطالب" } },
    ],
    cvOrder: {},
    cvOneLine: {
      cv: ["backend"],
      text: {
        en: "DSCC Distributed System — Java 17 SOAP (JAX-WS) and RMI services with live callbacks, single sign-on and PBKDF2 password hashing.",
        ar: "نظام DSCC الموزّع — خدمات SOAP (JAX-WS) وRMI بـ Java 17 مع استدعاءات راجعة فورية وتسجيل دخول موحّد وتشفير كلمات المرور بـ PBKDF2.",
      },
    },
    bullets: [],
  },
  {
    slug: "sada-almasar",
    client: true,
    live: "https://www.sada-almasar.com",
    name: { en: "Sada Al-Masar", ar: "صدى المسار" },
    tagline: {
      en: "Bilingual construction company site with a custom CMS",
      ar: "موقع شركة مقاولات ثنائي اللغة مع نظام إدارة محتوى مخصّص",
    },
    period: "2026",
    role: { en: "Freelance — design, build, hosting & support", ar: "عمل حر — تصميم وتطوير واستضافة ودعم" },
    stack: ["TanStack Start", "React 19", "Tailwind 4", "Supabase", "Cloudflare"],
    metrics: [{ value: "6", label: { en: "CMS-managed tables", ar: "جداول يديرها المالك" } }],
    images: [
      { src: "/work/sada-almasar/hero.webp", frame: "browser", alt: { en: "Sada Al-Masar home page", ar: "الصفحة الرئيسية لموقع صدى المسار" } },
      { src: "/work/sada-almasar/projects.webp", frame: "browser", alt: { en: "Projects section with category filters", ar: "قسم المشاريع مع تصفية حسب النوع" } },
      { src: "/work/sada-almasar/services.webp", frame: "browser", alt: { en: "Services section", ar: "قسم الخدمات" } },
      { src: "/work/sada-almasar/home-mobile.webp", frame: "phone", alt: { en: "Home page on a phone", ar: "الصفحة الرئيسية على الجوال" } },
    ],
    cvOrder: {},
    bullets: [],
  },
  {
    slug: "direct-ways",
    client: true,
    live: "https://direct-ways.vercel.app",
    name: { en: "Direct Ways", ar: "Direct Ways" },
    tagline: {
      en: "UAE travel agency site — flights, hotels, Umrah, visas",
      ar: "موقع وكالة سفر إماراتية — طيران وفنادق وعمرة وتأشيرات",
    },
    period: "2026",
    role: { en: "Freelance — design & front-end", ar: "عمل حر — تصميم وتطوير واجهات" },
    stack: ["TanStack Start", "React 19", "Tailwind 4", "Recharts"],
    metrics: [],
    images: [
      { src: "/work/direct-ways/home.webp", frame: "browser", alt: { en: "Direct Ways home page", ar: "الصفحة الرئيسية لموقع Direct Ways" } },
      { src: "/work/direct-ways/offers.webp", frame: "browser", alt: { en: "Travel offers section", ar: "قسم عروض السفر" } },
      { src: "/work/direct-ways/packages.webp", frame: "browser", alt: { en: "Packages page", ar: "صفحة الباقات" } },
      { src: "/work/direct-ways/home-mobile.webp", frame: "phone", alt: { en: "Home page on a phone", ar: "الصفحة الرئيسية على الجوال" } },
    ],
    cvOrder: {},
    bullets: [],
  },

  // ---------- added 2026-12: facts from each repo (README, HANDOVER, package.json, seed data) ----------
  {
    slug: "label",
    live: "https://label-sy.vercel.app",
    client: true,
    featured: 8,
    name: { en: "LABEL", ar: "LABEL" },
    tagline: {
      en: "Scroll-story site for a Damascus streetwear brand, with an Arabic CMS",
      ar: "موقع قصصي بالتمرير لعلامة أزياء دمشقية، مع لوحة تحكم عربية",
    },
    period: "2026",
    role: { en: "Freelance — build, CMS, security & handover", ar: "عمل حر — تطوير ولوحة تحكم وأمان وتسليم" },
    stack: ["Next.js 15", "React 19", "Tailwind 4", "Supabase", "Framer Motion", "WebGL", "Web Audio", "k6"],
    metrics: [
      { value: "18/18", label: { en: "anonymous RLS checks passed", ar: "فحص RLS لزائر مجهول ناجح" } },
      { value: "0", label: { en: "production dependency vulnerabilities", ar: "ثغرة في اعتماديات الإنتاج" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("LABEL") }],
    images: [
      { src: "/work/label/hero.webp", frame: "browser", alt: { en: "LABEL home: “Not louder. Just clearer.”", ar: "الصفحة الرئيسية لـ LABEL" } },
      { src: "/work/label/chapter.webp", frame: "browser", alt: { en: "A scroll chapter over the WebGL background", ar: "فصل من القصة بالتمرير فوق خلفية WebGL" } },
      { src: "/work/label/hero-mobile.webp", frame: "phone", alt: { en: "LABEL on a phone", ar: "LABEL على الجوال" } },
      { src: "/work/label/admin-login.webp", frame: "browser", alt: { en: "Admin sign-in for the Arabic CMS", ar: "تسجيل الدخول إلى لوحة التحكم العربية" } },
    ],
    cvOrder: {},
    bullets: [
      {
        cv: [],
        text: {
          en: "Built a sticky scroll-chapter homepage over a WebGL shader background, with sound generated in the browser (Web Audio) that reacts to scrolling, and English/Arabic copy.",
          ar: "بنيت صفحة رئيسية بفصول تثبت أثناء التمرير فوق خلفية WebGL، مع صوت يُولَّد في المتصفح (Web Audio) ويتفاعل مع التمرير، ونصوص عربية وإنجليزية.",
        },
      },
      {
        cv: [],
        text: {
          en: "Gave the owner an Arabic CMS on Supabase for pieces, stories, feed, menu, categories, audio and contact; pieces are ordered through WhatsApp with size selection.",
          ar: "سلّمت المالك لوحة تحكم عربية على Supabase للقطع والقصص والمنشورات والقائمة والتصنيفات والصوت والتواصل؛ وتُطلب القطع عبر واتساب مع اختيار المقاس.",
        },
      },
      {
        cv: [],
        text: {
          en: "Checked the admin on the server three times (request, page, database RLS), closed public sign-up, rejected the CVE-2025-29927 middleware bypass, and cached the homepage with ISR that refreshes on every save.",
          ar: "تُفحص لوحة التحكم على الخادم ثلاث مرات (الطلب، الصفحة، RLS في قاعدة البيانات)، وأُغلق التسجيل العام، ورُفض تجاوز middleware المعروف بـ CVE-2025-29927، وتُخزَّن الصفحة الرئيسية بـ ISR وتتحدّث بعد كل حفظ.",
        },
      },
    ],
  },
  {
    slug: "spacecraft",
    featured: 1.5,
    name: { en: "SpaceCraft", ar: "سبيس كرافت" },
    tagline: {
      en: "3D room designer connected to a furniture store: arrange, price, order",
      ar: "مصمّم غرف ثلاثي الأبعاد مرتبط بمتجر أثاث: رتّب، شاهد السعر، اطلب",
    },
    period: "2026",
    role: { en: "Product — design & full-stack build (MVP)", ar: "منتج — تصميم وتطوير متكامل (نسخة أولى)" },
    stack: ["Next.js 16", "React 19", "React Three Fiber", "three.js", "Prisma 7", "PostgreSQL", "Better Auth", "S3", "Playwright", "Docker"],
    metrics: [
      { value: "26", label: { en: "test files (unit, integration, E2E)", ar: "ملف اختبار (وحدات، تكامل، E2E)" } },
      { value: "2", label: { en: "editors: desktop & touch", ar: "محرّران: سطح المكتب واللمس" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("spacecraft") }],
    images: [
      { src: "/work/spacecraft/editor.webp", frame: "browser", alt: { en: "3D editor: a furnished living room with a live price summary", ar: "المحرّر ثلاثي الأبعاد: غرفة معيشة مؤثّثة مع ملخص سعر مباشر" } },
      { src: "/work/spacecraft/store.webp", frame: "browser", alt: { en: "Store home in Arabic", ar: "الصفحة الرئيسية للمتجر" } },
      { src: "/work/spacecraft/product.webp", frame: "browser", alt: { en: "Product page with real dimensions and “try it in a room”", ar: "صفحة منتج بأبعاد حقيقية وزر «جرّبه في غرفة»" } },
      { src: "/work/spacecraft/editor-en.webp", frame: "browser", alt: { en: "The editor in English", ar: "المحرّر بالإنجليزية" } },
      { src: "/work/spacecraft/editor-mobile.webp", frame: "phone", alt: { en: "Touch editor on a phone", ar: "محرّر اللمس على الجوال" } },
    ],
    cvOrder: {},
    bullets: [
      {
        cv: [],
        text: {
          en: "A design is a versioned JSON scene holding only ids, millimetre positions and finish codes; prices, stock and names always come from the database, and the cart is priced on the server from the saved design.",
          ar: "التصميم مشهد JSON بإصدارات لا يحمل إلا المعرّفات والمواقع بالمليمتر ورموز التشطيب؛ الأسعار والمخزون والأسماء تأتي دائماً من قاعدة البيانات، والسلة تُسعَّر على الخادم من التصميم المحفوظ.",
        },
      },
      {
        cv: [],
        text: {
          en: "Pure, unit-tested geometry keeps furniture inside the room (hard clamp, slides along walls); a GLB pipeline validates and compresses uploaded models against their real dimensions.",
          ar: "هندسة ثنائية الأبعاد مختبرة تبقي الأثاث داخل الغرفة (يتوقف عند الجدار وينزلق بمحاذاته)، وخط معالجة لملفات GLB يتحقق من أبعاد النماذج المرفوعة ويضغطها.",
        },
      },
      {
        cv: [],
        text: {
          en: "Checkout through a test payment gateway with signed webhooks and stock reservation; Arabic-first RTL, CSP and rate limits, and a lint rule that keeps three.js out of the store bundles.",
          ar: "إتمام الطلب عبر بوابة دفع تجريبية مع webhooks موقّعة وحجز للمخزون؛ العربية أولاً مع RTL، وCSP وحدود للطلبات، وقاعدة lint تمنع three.js من دخول حزم المتجر.",
        },
      },
    ],
  },
  {
    slug: "building-3d",
    live: "https://building-3d-viewer.vercel.app",
    featured: 9,
    name: { en: "Mahdar 2310/4 — 3D Building Viewer", ar: "مبنى المحضر 2310/4 — عارض ثلاثي الأبعاد" },
    tagline: {
      en: "Interactive 3D model of a planned 9-storey building, generated from one config file",
      ar: "نموذج تفاعلي ثلاثي الأبعاد لمبنى مخطّط من 9 طوابق، يُولَّد من ملف إعداد واحد",
    },
    period: "2026",
    stack: ["three.js", "JavaScript (ES modules)", "Vite", "polygon-clipping"],
    metrics: [
      { value: "529 m²", label: { en: "surveyed corner lot", ar: "مساحة العقار" } },
      { value: "30", label: { en: "studios across 5 floors", ar: "استوديو على 5 طوابق" } },
      { value: "17", label: { en: "parking stalls", ar: "موقف سيارات" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("building-3d-viewer") }],
    images: [
      { src: "/work/building-3d/overview.webp", frame: "browser", alt: { en: "The whole building on its surveyed lot", ar: "المبنى كاملاً على حدود العقار المساحية" } },
      { src: "/work/building-3d/exploded.webp", frame: "browser", alt: { en: "Exploded view of every floor", ar: "عرض الطوابق مفكّكة" } },
      { src: "/work/building-3d/unit.webp", frame: "browser", alt: { en: "A studio selected, with its area, balcony and orientation", ar: "استوديو محدّد مع مساحته وبلكونه واتجاهه" } },
      { src: "/work/building-3d/section.webp", frame: "browser", alt: { en: "Section cut through the building", ar: "مقطع عرضي في المبنى" } },
      { src: "/work/building-3d/schedule.webp", frame: "browser", alt: { en: "Area schedule with CSV export", ar: "جدول المساحات مع تصدير CSV" } },
    ],
    cvOrder: {},
    bullets: [
      {
        cv: [],
        text: {
          en: "Solved the lot polygon from surveyed edge lengths and generated every floor plan from a single config file: parking, 4 shops, 4 offices, 30 studios and a rooftop café.",
          ar: "حسبت مضلّع العقار من أطوال الأضلاع المساحية، وتتولّد كل مخططات الطوابق من ملف إعداد واحد: مواقف، 4 محلات، 4 مكاتب، 30 استوديو، ومقهى على السطح.",
        },
      },
      {
        cv: [],
        text: {
          en: "Click any unit to inspect it; exploded, x-ray and section views, sun and shadow by hour, a first-person walk mode, CSV area schedule and shareable deep links.",
          ar: "انقر أي وحدة لتفاصيلها؛ عرض مفكّك وشفاف ومقطعي، وشمس وظلال حسب الساعة، ووضع تجوّل من منظور الشخص، وجدول مساحات بتصدير CSV، وروابط تفتح منظراً محدداً.",
        },
      },
    ],
  },
  {
    slug: "al-maydani",
    live: "https://al-maydani-almumayaz.vercel.app",
    client: true,
    featured: 10,
    name: { en: "Al-Maydani Al-Mumayaz", ar: "الميداني المميز" },
    tagline: {
      en: "Arabic landing site for a restaurant with branches in Rif Dimashq",
      ar: "موقع تعريفي عربي لمطعم بفروع في ريف دمشق",
    },
    period: "2026",
    role: { en: "Freelance — design & front-end", ar: "عمل حر — تصميم وتطوير واجهات" },
    stack: ["React 18", "TypeScript", "Vite", "Tailwind", "shadcn/ui"],
    metrics: [],
    images: [
      { src: "/work/al-maydani/hero.webp", frame: "browser", alt: { en: "Restaurant home page", ar: "الصفحة الرئيسية للمطعم" } },
      { src: "/work/al-maydani/featured.webp", frame: "browser", alt: { en: "Featured dishes", ar: "الأطباق المميزة" } },
      { src: "/work/al-maydani/branches.webp", frame: "browser", alt: { en: "Branches with click-to-call numbers and maps", ar: "الفروع مع أرقام للاتصال المباشر وخرائط" } },
      { src: "/work/al-maydani/hero-mobile.webp", frame: "phone", alt: { en: "Home page on a phone", ar: "الصفحة الرئيسية على الجوال" } },
    ],
    cvOrder: {},
    bullets: [],
  },
  {
    slug: "nextrade",
    live: "https://nextrade-indol.vercel.app",
    featured: 11,
    name: { en: "NexTrade", ar: "NexTrade" },
    tagline: {
      en: "Crypto trading dashboard on live Binance market data",
      ar: "لوحة تداول عملات رقمية ببيانات Binance المباشرة",
    },
    period: "2026",
    stack: ["React 18", "TypeScript", "Vite", "lightweight-charts", "Recharts", "Supabase", "Binance WebSocket"],
    metrics: [],
    images: [
      { src: "/work/nextrade/dashboard.webp", frame: "browser", alt: { en: "Markets table with live prices and sparklines", ar: "جدول الأسواق بأسعار مباشرة ورسوم مصغّرة" } },
      { src: "/work/nextrade/chart.webp", frame: "browser", alt: { en: "Candlestick chart for BTC", ar: "رسم الشموع لعملة BTC" } },
      { src: "/work/nextrade/wallet.webp", frame: "browser", alt: { en: "Wallet page", ar: "صفحة المحفظة" } },
      { src: "/work/nextrade/dashboard-mobile.webp", frame: "phone", alt: { en: "Markets on a phone", ar: "الأسواق على الجوال" } },
    ],
    cvOrder: {},
    bullets: [],
  },
  {
    slug: "mor-scores",
    live: "https://shedaa-calculator.vercel.app",
    featured: 12,
    name: { en: "Mor Score Keeper", ar: "حسابات المور" },
    tagline: {
      en: "Score keeper for groups who play the Mor card game: matches, standings, stats",
      ar: "تطبيق لتسجيل نقاط لعبة المور: المباريات والترتيب والإحصائيات",
    },
    period: "2026",
    stack: ["React 18", "TypeScript", "Vite", "Supabase", "TanStack Query"],
    metrics: [],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: "https://github.com/Mohammedsamman18/Shedaa-Calculator" }],
    images: [
      { src: "/work/mor-scores/home.webp", frame: "phone", alt: { en: "Home screen", ar: "الشاشة الرئيسية" } },
      { src: "/work/mor-scores/stats.webp", frame: "phone", alt: { en: "Player standings (demo data)", ar: "ترتيب اللاعبين (بيانات تجريبية)" } },
      { src: "/work/mor-scores/history.webp", frame: "phone", alt: { en: "Match history (demo data)", ar: "سجل المباريات (بيانات تجريبية)" } },
    ],
    cvOrder: {},
    bullets: [],
  },
];
