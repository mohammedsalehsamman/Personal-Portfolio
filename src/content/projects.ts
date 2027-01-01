import type { Project } from "./types";

const gh = (repo: string) => `https://github.com/mohammedsalehsamman/${repo}`;

/**
 * Every project, in order of importance: the site, the work index, the sitemap and Samman OS all follow this order.
 * Numbers come from each project's own reports. When a number depends on conditions, its `note` states them.
 */
export const projects: Project[] = [
  // ---------- The five chapters of the home page ----------
  {
    // CV shows Belle under Experience; this entry powers the portfolio case study.
    slug: "belle-biens",
    flagship: true,
    categories: ["platforms", "clients"],
    name: { en: "Belle Biens", ar: "Belle Biens" },
    tagline: {
      en: "Commerce platform for a flower, cake and coffee shop: API, mobile app and staff dashboard",
      ar: "منصة تجارة لمتجر ورد وكيك وقهوة: واجهة برمجية وتطبيق جوال ولوحة للموظفين",
    },
    period: "2026",
    role: { en: "Freelance full-stack engineer, client project", ar: "مهندس برمجيات متكاملة، مشروع لعميل" },
    stack: ["NestJS 12", "Prisma", "PostgreSQL", "Redis", "Flutter", "Riverpod", "Next.js 16", "OpenAPI", "Docker", "k6"],
    metrics: [
      { value: "125", label: { en: "API operations", ar: "عملية API" } },
      { value: "806", label: { en: "automated tests", ar: "اختبارات آلية" }, note: { en: "423 for the API, 267 in the Flutter app and 116 in the dashboard.", ar: "423 للواجهة البرمجية و267 لتطبيق Flutter و116 للوحة التحكم." } },
      { value: "23 ms", label: { en: "p95 with 100 shoppers at once", ar: "زمن p95 مع 100 زبون معاً" }, note: { en: "k6 browsing test, about 60 requests/s, with the API in Docker on one laptop. Placing orders in the peak test: p95 of 113 ms.", ar: "اختبار تصفّح بـ k6، نحو 60 طلباً في الثانية، والواجهة البرمجية في Docker على حاسوب محمول واحد. وفي اختبار الذروة بلغ p95 لإرسال الطلبات 113 ms." } },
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
    slug: "mss-airlines",
    flagship: true,
    categories: ["platforms", "3d"],
    live: "https://airlines.mohammedsamman.com",
    privateSource: true,
    notice: {
      en: "MSS Airlines does not exist. Flights, prices and tickets are invented, and payment is simulated. The public site shows the film, the cabin and the globe; the booking server runs only on my computer for now.",
      ar: "MSS Airlines شركة غير موجودة. الرحلات والأسعار والتذاكر متخيّلة، والدفع محاكاة. يعرض الموقع المنشور الفيلم والمقصورة والكرة الأرضية، أما خادم الحجز فيعمل حالياً على حاسوبي فقط.",
    },
    name: { en: "MSS Airlines", ar: "MSS Airlines" },
    tagline: {
      en: "Booking platform for an invented airline: a 3D flight, a cabin you can walk through, and a server that sells the last seat once",
      ar: "منصة حجز لشركة طيران متخيّلة: رحلة ثلاثية الأبعاد، ومقصورة تتجوّل فيها، وخادم يبيع المقعد الأخير مرة واحدة",
    },
    cvTagline: { en: "Booking platform for an invented airline, with a 3D cabin", ar: "منصة حجز لشركة طيران متخيّلة، مع مقصورة ثلاثية الأبعاد" },
    period: "2026",
    role: { en: "Own product: design, 3D, front end and booking server", ar: "منتج خاص: التصميم والنماذج ثلاثية الأبعاد والواجهة وخادم الحجز" },
    stack: ["Django", "django-ninja", "PostgreSQL 17", "Celery", "Valkey", "Next.js 16", "React Three Fiber", "GSAP", "Blender", "Playwright", "Docker"],
    metrics: [
      {
        value: "200 → 1",
        label: { en: "buyers for the last seat, one order", ar: "مشترٍ للمقعد الأخير، وطلب واحد" },
        note: { en: "200 simultaneous requests against the real server and PostgreSQL 17 on one laptop. The other 199 get a clear answer.", ar: "200 طلب متزامن على الخادم الفعلي وPostgreSQL 17 على حاسوب محمول واحد. ويحصل الـ 199 الباقون على جواب واضح." },
      },
      {
        value: "1,571",
        label: { en: "server tests", ar: "اختبار للخادم" },
        note: { en: "All passed on a real PostgreSQL 17, 29 December 2026. The website has 394 unit tests and 395 browser tests of its own.", ar: "نجحت كلها على PostgreSQL 17 فعلي في 29 كانون الأول 2026. وللموقع 394 اختبار وحدات و395 اختبار متصفح." },
      },
      {
        value: "262 ms",
        label: { en: "p95 search, 16 at once", ar: "زمن البحث p95 عند 16 بحثاً معاً" },
        note: { en: "One laptop plays server, database and visitors. With 24 searches at once it is 411 ms, above my 300 ms target.", ar: "حاسوب محمول واحد يقوم بدور الخادم وقاعدة البيانات والزوّار. وعند 24 بحثاً معاً يبلغ 411 ms، أي فوق هدفي البالغ 300 ms." },
      },
      {
        value: "484",
        label: { en: "seats from one file", ar: "مقعداً من ملف واحد" },
        note: { en: "The same seat file feeds Blender, the 3D cabin, the 2D map, the server and the tests.", ar: "يغذّي ملف المقاعد نفسه Blender والمقصورة ثلاثية الأبعاد والمخطط المسطّح والخادم والاختبارات." },
      },
    ],
    images: [
      { src: "/work/mss-airlines/hero.en.webp", srcAr: "/work/mss-airlines/hero.ar.webp", frame: "browser", alt: { en: "The start page: a 3D airliner on the runway, with flight search", ar: "الصفحة الأولى: طائرة ثلاثية الأبعاد على المدرج مع البحث عن رحلة" } },
      { src: "/work/mss-airlines/aircraft-open.webp", frame: "browser", alt: { en: "The aircraft with its upper deck open", ar: "الطائرة وطابقها العلوي مفتوح" } },
      { src: "/work/mss-airlines/cabin-business.webp", frame: "browser", alt: { en: "The business cabin, by day or by night", ar: "مقصورة رجال الأعمال، نهاراً أو ليلاً" } },
      { src: "/work/mss-airlines/seats.en.webp", srcAr: "/work/mss-airlines/seats.ar.webp", frame: "browser", alt: { en: "Choosing a seat in the real cabin layout (local run with the booking server)", ar: "اختيار المقعد على مخطط المقصورة نفسه (تشغيل محلي مع خادم الحجز)" } },
      { src: "/work/mss-airlines/flights.webp", frame: "browser", alt: { en: "Flights, classes and fare rules (local run)", ar: "الرحلات والدرجات وشروط الأسعار (تشغيل محلي)" } },
      { src: "/work/mss-airlines/payment.webp", frame: "browser", alt: { en: "A simulated payment page that can also fail, repeat or arrive late (local run)", ar: "صفحة دفع محاكاة تستطيع أيضاً أن تفشل أو تتكرر أو تتأخر (تشغيل محلي)" } },
      { src: "/work/mss-airlines/trip.webp", frame: "browser", alt: { en: "The finished trip with ticket and invoice (local run)", ar: "الرحلة بعد الحجز مع التذكرة والفاتورة (تشغيل محلي)" } },
      { src: "/work/mss-airlines/globe.webp", frame: "browser", alt: { en: "The route globe: Damascus to Sydney", ar: "كرة الوجهات: من دمشق إلى سيدني" } },
      { src: "/work/mss-airlines/phone.en.webp", srcAr: "/work/mss-airlines/phone.ar.webp", frame: "phone", alt: { en: "The start page on a phone", ar: "الصفحة الأولى على الهاتف" } },
    ],
    video: { src: "/work/mss-airlines/loop.mp4", poster: "/work/mss-airlines/loop-poster.webp", ratio: "1280/800", alt: { en: "The aircraft leaves the runway and climbs above the clouds", ar: "الطائرة تغادر المدرج وترتفع فوق الغيوم" } },
    cvOrder: { backend: 2, ai: 4 },
    bullets: [
      {
        cv: ["backend", "ai"],
        text: {
          en: "Built a booking server for an invented airline (Django, django-ninja, Celery, PostgreSQL 17, Valkey, Docker): search, fares, seat inventory, orders, simulated payment, tickets, customer accounts and staff sign-in.",
          ar: "بنيت خادم حجز لشركة طيران متخيّلة (Django وdjango-ninja وCelery وPostgreSQL 17 وValkey وDocker): البحث والأسعار ومخزون المقاعد والطلبات ودفع محاكى والتذاكر وحسابات الزبائن ودخول الموظفين.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "Made seat sales safe under contention: 200 simultaneous buyers of the last seat end in exactly one order, and 1,600 random order histories replay without a difference; 1,571 server tests run on a real PostgreSQL.",
          ar: "ضمنت سلامة بيع المقاعد عند التزاحم: 200 مشترٍ متزامن للمقعد الأخير ينتهون بطلب واحد فقط، و1,600 سيناريو طلبات عشوائي بلا أي فرق؛ وتعمل 1,571 اختباراً للخادم على PostgreSQL فعلي.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "Built the bilingual website (Next.js 16, React Three Fiber, GSAP, Blender) with a seat chosen in a 3D cabin or a 2D map; 395 browser tests cover Arabic, keyboard, touch and no-3D paths.",
          ar: "بنيت الموقع ثنائي اللغة (Next.js 16 وReact Three Fiber وGSAP وBlender) مع اختيار المقعد من مقصورة ثلاثية الأبعاد أو مخطط مسطّح؛ وتغطي 395 اختبار متصفح العربية ولوحة المفاتيح واللمس والتشغيل دون 3D.",
        },
      },
    ],
  },
  {
    slug: "mss-suite",
    flagship: true,
    categories: ["tools", "platforms"],
    live: "https://mss.mohammedsamman.com",
    privateSource: true,
    name: { en: "MSS Developer Suite", ar: "حزمة MSS للمطوّرين" },
    tagline: {
      en: "Six free Windows apps for developers, local first, each one built around evidence you can open",
      ar: "ستة تطبيقات ويندوز مجانية للمطوّرين، تعمل محلياً، وكل نتيجة فيها يقف خلفها دليل تستطيع فتحه",
    },
    cvTagline: { en: "Six free Windows apps for developers", ar: "ستة تطبيقات ويندوز مجانية للمطوّرين" },
    period: "2026",
    role: { en: "Own products: design, development, installers and website", ar: "منتجات خاصة: التصميم والتطوير وبرامج التثبيت والموقع" },
    stack: ["C#", ".NET 10", "WPF", "SQLite", "OpenTelemetry", "gRPC", "Roslyn", "Tree-sitter", "Playwright", "xUnit", "Next.js"],
    metrics: [
      { value: "6", label: { en: "apps released", ar: "تطبيقات منشورة" }, note: { en: "KeyFlow, DevDock, TraceLab, DataLens, WebAudit and RepoLens, free for Windows 11 (x64). The installers are not code-signed.", ar: "KeyFlow وDevDock وTraceLab وDataLens وWebAudit وRepoLens، مجانية لويندوز 11 (x64). برامج التثبيت غير موقّعة رقمياً." } },
      { value: "1,340", label: { en: "automated tests", ar: "اختبار آلي" }, note: { en: "The sum over the six apps: 117, 254, 129, 351, 212 and 277.", ar: "مجموع التطبيقات الستة: 117 و254 و129 و351 و212 و277." } },
      { value: "2", label: { en: "languages, with real RTL", ar: "لغتان مع دعم RTL كامل" } },
      { value: "0", label: { en: "accounts needed", ar: "حسابات مطلوبة" }, note: { en: "The apps work on your computer. Each product page says exactly when an app uses the network.", ar: "تعمل التطبيقات على جهازك. وتذكر صفحة كل منتج بدقة متى يستخدم الشبكة." } },
    ],
    links: [{ label: { en: "All downloads", ar: "كل التنزيلات" }, href: "https://mss.mohammedsamman.com/en/downloads/", hrefAr: "https://mss.mohammedsamman.com/ar/downloads/" }],
    images: [
      { src: "/work/mss-hub/home.en.webp", srcAr: "/work/mss-hub/home.ar.webp", frame: "browser", alt: { en: "MSS Hub, the home of the suite", ar: "MSS Hub، موقع الحزمة" } },
      { src: "/work/tracelab/waterfall.en.webp", srcAr: "/work/tracelab/waterfall.ar.webp", frame: "plain", alt: { en: "TraceLab: one request over four services", ar: "TraceLab: طلب واحد عبر أربع خدمات" } },
      { src: "/work/datalens/experiment.en.webp", srcAr: "/work/datalens/experiment.ar.webp", frame: "plain", alt: { en: "DataLens: an index measured in the lab", ar: "DataLens: قياس فهرس في المختبر" } },
      { src: "/work/repolens/map.en.webp", srcAr: "/work/repolens/map.ar.webp", frame: "plain", alt: { en: "RepoLens: the map of a repository", ar: "RepoLens: خريطة مستودع" } },
      { src: "/work/webaudit/visual-diff.en.webp", srcAr: "/work/webaudit/visual-diff.ar.webp", frame: "plain", alt: { en: "WebAudit: a visual change beside the approved page", ar: "WebAudit: تغيير في الشكل بجانب الصفحة المعتمدة" } },
      { src: "/work/devdock/dashboard.en.webp", srcAr: "/work/devdock/dashboard.ar.webp", frame: "plain", alt: { en: "DevDock: local projects and their state", ar: "DevDock: المشاريع المحلية وحالتها" } },
      { src: "/work/keyflow/home.en.webp", srcAr: "/work/keyflow/home.ar.webp", frame: "plain", alt: { en: "KeyFlow: the wrong layout corrected in place", ar: "KeyFlow: تصحيح لغة الكتابة في مكانها" } },
    ],
    cvOrder: { backend: 4, ai: 5 },
    bullets: [
      {
        cv: ["backend", "ai"],
        text: {
          en: "Designed, built and released six free Windows desktop tools for developers (C#, .NET 10, WPF) with installers, Arabic and English interfaces and 1,340 automated tests.",
          ar: "صمّمت وبنيت ونشرت ستة تطبيقات ويندوز مجانية للمطوّرين (C# و.NET 10 وWPF) مع برامج تثبيت وواجهات عربية وإنجليزية و1,340 اختباراً آلياً.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "TraceLab ingests OpenTelemetry over gRPC and HTTP into SQLite: 10,436 spans/s, none lost (generated load, one PC). RepoLens maps code with Roslyn and Tree-sitter: 17,683 links match the TypeScript compiler, 10 differ.",
          ar: "يستقبل TraceLab بيانات OpenTelemetry عبر gRPC وHTTP إلى SQLite: 10,436 مقطعاً في الثانية دون فقد (حمل مولّد، جهاز واحد). ويرسم RepoLens خريطة الشيفرة بـ Roslyn وTree-sitter: 17,683 رابطاً مؤكداً يطابق مترجم TypeScript ويختلف 10.",
        },
      },
      {
        cv: ["backend"],
        text: {
          en: "DataLens tests an index in a throwaway PostgreSQL or MySQL lab before the real database is touched, and DevDock diagnoses and starts local projects with 65 rules and repairs that are previewed first.",
          ar: "يختبر DataLens الفهرس في مختبر PostgreSQL أو MySQL مؤقت قبل لمس قاعدة البيانات الحقيقية، ويشخّص DevDock المشاريع المحلية ويشغّلها عبر 65 قاعدة وإصلاحات تُعايَن أولاً.",
        },
      },
    ],
  },
  {
    slug: "aspu-insight",
    live: "https://www.aspuinsight.duckdns.org",
    kind: "graduation",
    flagship: true,
    categories: ["platforms"],
    name: { en: "ASPU Insight", ar: "ASPU Insight" },
    tagline: {
      en: "Research submission and peer review for a university, with AI checks that support the reviewers",
      ar: "منصة لتقديم الأبحاث وتحكيمها في الجامعة، مع فحوص ذكاء اصطناعي تساند المحكّمين",
    },
    cvTagline: { en: "Research submission and peer review for a university", ar: "منصة لتقديم الأبحاث وتحكيمها في الجامعة" },
    period: "2026",
    role: { en: "Backend and AI services developer, graduation project in a team", ar: "مطوّر النظام الخلفي وخدمات الذكاء الاصطناعي، مشروع تخرّج ضمن فريق" },
    stack: [
      "Django 5.2",
      "DRF",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Django Channels",
      "Hugging Face Transformers",
      "Sentence-Transformers",
      "Crossref API",
      "Locust",
    ],
    metrics: [
      { value: "3", label: { en: "AI services I built", ar: "خدمات ذكاء اصطناعي بنيتها" }, note: { en: "IEEE checker, claim-to-evidence analysis and metadata quality score.", ar: "مدقّق IEEE، وتحليل الادعاءات والأدلة، ودرجة جودة البيانات الوصفية." } },
      { value: "10", label: { en: "weighted metadata dimensions", ar: "أبعاد موزونة للبيانات الوصفية" } },
      { value: "852", label: { en: "tests, whole team", ar: "اختباراً، للفريق كاملاً" }, note: { en: "The project's suite at hand-over, 89% coverage. My teammates wrote most of the unit tests.", ar: "اختبارات المشروع عند التسليم بتغطية 89%. وكتب زملائي معظم اختبارات الوحدات." } },
      { value: "89%", label: { en: "coverage, whole team", ar: "تغطية، للفريق كاملاً" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("aspu-insight") }],
    images: [
      { src: "/work/aspu-insight/home.en.webp", srcAr: "/work/aspu-insight/home.ar.webp", frame: "browser", alt: { en: "The journal's home page", ar: "الصفحة الرئيسية للمجلة" } },
      { src: "/work/aspu-insight/metadata.webp", frame: "plain", alt: { en: "Metadata quality: ten weighted checks, here with a missing ORCID", ar: "جودة البيانات الوصفية: عشرة بنود موزونة، وهنا ينقص معرّف ORCID" } },
      { src: "/work/aspu-insight/ieee.en.webp", srcAr: "/work/aspu-insight/ieee.ar.webp", frame: "plain", alt: { en: "IEEE report: citations, references and DOIs verified on Crossref", ar: "تقرير IEEE: الاستشهادات والمراجع ومعرّفات DOI المتحقّق منها في Crossref" } },
      { src: "/work/aspu-insight/claims.en.webp", srcAr: "/work/aspu-insight/claims.ar.webp", frame: "plain", inset: true, alt: { en: "Claim-to-evidence analysis of a sample paper", ar: "تحليل الادعاءات والأدلة لبحث تجريبي" } },
      { src: "/work/aspu-insight/admin.webp", frame: "browser", alt: { en: "Admin dashboard (example data)", ar: "لوحة الإدارة (بيانات للمثال)" } },
      { src: "/work/aspu-insight/notifications.webp", frame: "browser", alt: { en: "Notifications through the review", ar: "الإشعارات خلال مراحل التحكيم" } },
      { src: "/work/aspu-insight/phone.en.webp", srcAr: "/work/aspu-insight/phone.ar.webp", frame: "phone", alt: { en: "On a phone", ar: "على الهاتف" } },
    ],
    cvOrder: { ai: 1, backend: 1 },
    bullets: [
      {
        cv: ["ai", "backend"],
        text: {
          en: "Built a large part of the backend of a research submission and peer-review platform adopted by Alsham Private University (Django 5.2, DRF, PostgreSQL), in a team: accounts with OTP and email verification, the editor and assistant-editor workflow, the admin dashboard, and notifications by email, WebSocket and push.",
          ar: "بنيت جزءاً كبيراً من النظام الخلفي لمنصة تقديم الأبحاث وتحكيمها التي اعتمدتها جامعة الشام الخاصة (Django 5.2 وDRF وPostgreSQL) ضمن فريق: الحسابات مع رمز تحقق وتأكيد البريد، ومسار المحرّر والمحرّر المساعد، ولوحة الإدارة، والإشعارات عبر البريد وWebSocket وPush.",
        },
      },
      {
        cv: ["ai", "backend"],
        text: {
          en: "Built three of its AI services: an IEEE checker that parses PDF/DOCX papers, matches citations to references and verifies DOIs through Crossref; a claim-to-evidence analysis using zero-shot classification and sentence embeddings; and a metadata quality score over 10 weighted dimensions.",
          ar: "بنيت ثلاثاً من خدمات الذكاء الاصطناعي فيها: مدقّق IEEE يحلّل ملفات PDF وDOCX ويطابق الاستشهادات بالمراجع ويتحقق من معرّفات DOI عبر Crossref؛ وتحليلاً يربط الادعاءات بالأدلة بالتصنيف دون تدريب مسبق (Zero-shot) والتضمينات الدلالية؛ ودرجة لجودة البيانات الوصفية من 10 أبعاد موزونة.",
        },
      },
      {
        cv: ["ai", "backend"],
        text: {
          en: "Hardened the API against the findings of a security review, with a regression test for each fix, and load-tested it with Locust. The team's suite reached 852 tests at 89% coverage.",
          ar: "حصّنت الواجهة البرمجية وفق نتائج مراجعة أمنية مع اختبار انحدار لكل إصلاح، واختبرت الحمل بـ Locust. ووصلت اختبارات الفريق إلى 852 اختباراً بتغطية 89%.",
        },
      },
    ],
  },
  {
    slug: "momentum-signal-system",
    flagship: true,
    categories: ["platforms"],
    privateSource: true,
    notice: {
      en: "Not deployed to the public. It is engineering and research work, not financial advice or a promise of profit.",
      ar: "غير منشورة للعموم. هي عمل هندسي وبحثي، وليست نصيحة مالية ولا وعداً بالربح.",
    },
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
      { value: "580", label: { en: "backend tests", ar: "اختباراً للنظام الخلفي" }, note: { en: "Test functions in the repository, December 2026. CI runs them on Windows with SQLite and on Ubuntu with PostgreSQL 17 and Redis.", ar: "عدد دوال الاختبار في المستودع، كانون الأول 2026. ويشغّلها CI على ويندوز مع SQLite وعلى Ubuntu مع PostgreSQL 17 وRedis." } },
      { value: "9", label: { en: "strategies under look-ahead tests", ar: "استراتيجيات تحت اختبار التسرّب" }, note: { en: "Each decision is repeated with the future bars removed and has to stay the same.", ar: "يُعاد كل قرار بعد حذف الشموع اللاحقة، ويجب أن يبقى كما هو." } },
      { value: "25", label: { en: "ATR-normalised features", ar: "ميزة مطبّعة بـ ATR" } },
    ],
    images: [
      { src: "/work/momentum-signal-system/landing.webp", srcAr: "/work/momentum-signal-system/landing.ar.webp", frame: "browser", alt: { en: "Momentum Signal System landing page with a sample XAU/USD signal card", ar: "الصفحة الرئيسية مع بطاقة إشارة تجريبية للذهب" } },
      { src: "/work/momentum-signal-system/mt5-docs.webp", frame: "browser", alt: { en: "MT5 integration documentation page", ar: "صفحة توثيق الربط مع MetaTrader 5" } },
    ],
    cvOrder: { ai: 2, backend: 3 },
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
          en: "Wrote 580 backend tests that run in CI on SQLite and PostgreSQL 17, including look-ahead tests for 9 strategies, and SHA-256-verified model loading that refuses feature-schema mismatches.",
          ar: "كتبت 580 اختباراً للنظام الخلفي تعمل في CI على SQLite وPostgreSQL 17، منها اختبارات تسرّب لـ 9 استراتيجيات، وتحميلاً للنماذج موثّقاً ببصمة SHA-256 يرفض اختلاف مخطط الميزات.",
        },
      },
    ],
  },
  // ---------- MSS tools ----------
  {
    slug: "keyflow",
    categories: ["tools"],
    live: "https://mss.mohammedsamman.com/en/products/keyflow/",
    privateSource: true,
    name: { en: "MSS KeyFlow", ar: "MSS KeyFlow" },
    tagline: {
      en: "Fixes text typed in the wrong Arabic or English keyboard layout, in place, with one shortcut",
      ar: "يصحّح النص المكتوب بلغة لوحة مفاتيح خاطئة، في مكانه، باختصار واحد",
    },
    period: "2026",
    stack: ["C#", ".NET 10", "WPF", "UI Automation", "Win32", "xUnit", "Inno Setup"],
    metrics: [
      { value: "26 ms", label: { en: "to correct one line", ar: "لتصحيح سطر واحد" }, note: { en: "Windows 11 Notepad, Ryzen 7 5800H.", ar: "في المفكرة على ويندوز 11، بمعالج Ryzen 7 5800H." } },
      { value: "117", label: { en: "automated tests", ar: "اختباراً آلياً" } },
    ],
    links: [
      { label: { en: "Download", ar: "تنزيل" }, href: "https://github.com/mohammedsalehsamman/MSS-KeyFlow-Download/releases/latest" },
    ],
    images: [
      { src: "/work/keyflow/home.en.webp", srcAr: "/work/keyflow/home.ar.webp", frame: "plain", alt: { en: "KeyFlow home: the shortcut and the last correction", ar: "واجهة KeyFlow: الاختصار وآخر تصحيح" } },
      { src: "/work/keyflow/playground.en.webp", frame: "plain", alt: { en: "Playground: which physical key produced which letter", ar: "مساحة التجربة: أي مفتاح أعطى أي حرف" } },
      { src: "/work/keyflow/compatibility.en.webp", frame: "plain", alt: { en: "Where it works, and where it refuses on purpose", ar: "أين يعمل، وأين يرفض العمل عمداً" } },
    ],
    video: { src: "/work/keyflow/loop.mp4", poster: "/work/keyflow/loop-poster.webp", ratio: "880/336", alt: { en: "KeyFlow turns sghl into سلام", ar: "KeyFlow يحوّل sghl إلى سلام" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "Converts by physical key position between US QWERTY and Arabic (101), in both directions, and switches the keyboard to the right language. Undo works for 30 seconds.", ar: "يحوّل حسب موضع المفتاح الفيزيائي بين US QWERTY والعربية (101) بالاتجاهين، ويبدّل لوحة المفاتيح إلى اللغة الصحيحة. ويعمل التراجع 30 ثانية." } },
      { cv: [], text: { en: "No keyboard hook and no clipboard polling: it reads the selection only when the shortcut is pressed, and it has no network features.", ar: "لا يراقب لوحة المفاتيح ولا الحافظة: يقرأ التحديد فقط عند ضغط الاختصار، وليس فيه أي ميزة تستخدم الشبكة." } },
      { cv: [], text: { en: "Refuses terminals, password fields and password managers on purpose. When a letter could come from two keys it shows a preview first.", ar: "يرفض عمداً الطرفية وحقول كلمات المرور وبرامج إدارتها. وعندما يحتمل الحرف أكثر من مفتاح يعرض معاينة أولاً." } },
    ],
  },
  {
    slug: "devdock",
    categories: ["tools"],
    live: "https://mss.mohammedsamman.com/en/products/devdock/",
    privateSource: true,
    name: { en: "MSS DevDock", ar: "MSS DevDock" },
    tagline: {
      en: "Finds your local projects, explains why one will not start, and launches its services in order",
      ar: "يجد مشاريعك المحلية، ويوضّح لماذا لا يعمل أحدها، ويشغّل خدماته بالترتيب",
    },
    period: "2026",
    stack: ["C#", ".NET 10", "WPF", "SQLite", "Win32 Job Objects", "xUnit", "Inno Setup"],
    metrics: [
      { value: "65", label: { en: "diagnostic rules", ar: "قاعدة تشخيص" } },
      { value: "254", label: { en: "automated tests", ar: "اختباراً آلياً" } },
    ],
    links: [
      { label: { en: "Download", ar: "تنزيل" }, href: "https://github.com/mohammedsalehsamman/MSS-DevDock-Download/releases/latest" },
    ],
    images: [
      { src: "/work/devdock/dashboard.en.webp", srcAr: "/work/devdock/dashboard.ar.webp", frame: "plain", alt: { en: "Dashboard: discovered projects with their state", ar: "لوحة المشاريع المكتشفة مع حالتها" } },
      { src: "/work/devdock/diagnostics.en.webp", srcAr: "/work/devdock/diagnostics.ar.webp", frame: "plain", alt: { en: "Diagnostics: what was expected and what was observed", ar: "التشخيص: المتوقع وما رُصد فعلاً" } },
      { src: "/work/devdock/repair.en.webp", srcAr: "/work/devdock/repair.ar.webp", frame: "plain", alt: { en: "A repair previewed line by line before it is applied", ar: "معاينة الإصلاح سطراً بسطر قبل تطبيقه" } },
      { src: "/work/devdock/launch.en.webp", srcAr: "/work/devdock/launch.ar.webp", frame: "plain", alt: { en: "Services starting in order, with live logs", ar: "تشغيل الخدمات بالترتيب مع السجلات المباشرة" } },
    ],
    video: { src: "/work/devdock/loop.mp4", poster: "/work/devdock/loop-poster.webp", ratio: "1200/788", alt: { en: "DevDock repairs a port conflict and starts the services", ar: "DevDock يصلح تعارض منفذ ويشغّل الخدمات" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "Checks ports, versions, packages and settings with 65 rules. Every finding names the file, port or version it is based on, and checks that could not be verified are listed as such.", ar: "يفحص المنافذ والإصدارات والحزم والإعدادات عبر 65 قاعدة. وتذكر كل نتيجة الملف أو المنفذ أو الإصدار الذي بُنيت عليه، وما تعذّر التحقق منه يُكتب كذلك." } },
      { cv: [], text: { en: "No command runs before you read and approve it. The approval belongs to that exact command, so a changed script asks again.", ar: "لا يُنفَّذ أي أمر قبل أن تقرأه وتوافق عليه. والموافقة مرتبطة بالأمر نفسه، فإذا تغيّر السكربت يسأل من جديد." } },
      { cv: [], text: { en: "Repairs show their exact lines, take a backup, apply and check again. File changes can be rolled back.", ar: "تعرض الإصلاحات أسطرها بالضبط، وتأخذ نسخة احتياطية، ثم تُطبَّق ويُعاد الفحص. ويمكن التراجع عن تغييرات الملفات." } },
    ],
  },
  {
    slug: "tracelab",
    categories: ["tools"],
    live: "https://mss.mohammedsamman.com/en/products/tracelab/",
    privateSource: true,
    name: { en: "MSS TraceLab", ar: "MSS TraceLab" },
    tagline: {
      en: "An OpenTelemetry viewer on your own PC: see which step made a request slow",
      ar: "عارض OpenTelemetry على جهازك: اعرف الخطوة التي أبطأت الطلب",
    },
    period: "2026",
    stack: ["C#", ".NET 10", "WPF", "Kestrel", "gRPC", "OpenTelemetry", "SQLite", "xUnit"],
    metrics: [
      { value: "10,436", label: { en: "spans per second", ar: "مقطع في الثانية" }, note: { en: "10,000 generated spans sent from the same PC (Ryzen 7 5800H), none lost.", ar: "10,000 مقطع مولّد مرسل من الجهاز نفسه (Ryzen 7 5800H) دون فقد أي منها." } },
      { value: "14", label: { en: "finding rules", ar: "قاعدة لاكتشاف المشاكل" } },
    ],
    links: [
      { label: { en: "Download", ar: "تنزيل" }, href: "https://github.com/mohammedsalehsamman/MSS-TraceLab-Download/releases/latest" },
    ],
    images: [
      { src: "/work/tracelab/waterfall.en.webp", srcAr: "/work/tracelab/waterfall.ar.webp", frame: "plain", alt: { en: "A request drawn as a waterfall over four services", ar: "طلب مرسوم كمخطط زمني عبر أربع خدمات" } },
      { src: "/work/tracelab/service-map.en.webp", srcAr: "/work/tracelab/service-map.ar.webp", frame: "plain", alt: { en: "Service map built only from received data", ar: "خريطة خدمات مبنية فقط من البيانات المستلمة" } },
      { src: "/work/tracelab/findings.en.webp", srcAr: "/work/tracelab/findings.ar.webp", frame: "plain", alt: { en: "Findings that open the spans behind them", ar: "نتائج تفتح المقاطع التي بُنيت عليها" } },
      { src: "/work/tracelab/compare.en.webp", srcAr: "/work/tracelab/compare.ar.webp", frame: "plain", alt: { en: "Two sessions compared: before and after a change", ar: "مقارنة جلستين: قبل التعديل وبعده" } },
    ],
    video: { src: "/work/tracelab/loop.mp4", poster: "/work/tracelab/loop-poster.webp", ratio: "1000/564", alt: { en: "TraceLab follows one slow request", ar: "TraceLab يتتبّع طلباً بطيئاً" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "Receives traces, logs and metrics over gRPC and HTTP on 127.0.0.1, only while a capture runs, and stores them in SQLite.", ar: "يستقبل التتبّعات والسجلات والمقاييس عبر gRPC وHTTP على 127.0.0.1 أثناء الالتقاط فقط، ويخزّنها في SQLite." } },
      { cv: [], text: { en: "Finds errors, slow steps and repeated database calls with 14 fixed rules. Each finding opens its evidence and says what it does not prove.", ar: "يكشف الأخطاء والخطوات البطيئة واستعلامات قاعدة البيانات المكرّرة عبر 14 قاعدة ثابتة. وتفتح كل نتيجة دليلها وتذكر ما لا تثبته." } },
      { cv: [], text: { en: "Compares two recorded sessions by median, 95th percentile and error rate, with the number of samples next to them.", ar: "يقارن جلستين مسجّلتين بالوسيط والمئين 95 ونسبة الأخطاء، مع عدد العيّنات بجانبها." } },
    ],
  },
  {
    slug: "datalens",
    categories: ["tools"],
    live: "https://mss.mohammedsamman.com/en/products/datalens/",
    privateSource: true,
    name: { en: "MSS DataLens", ar: "MSS DataLens" },
    tagline: {
      en: "Reads a database, explains its query plans, and proves an index in a private lab first",
      ar: "يقرأ قاعدة البيانات ويشرح خطط استعلاماتها ويثبت أثر الفهرس في مختبر خاص أولاً",
    },
    period: "2026",
    stack: ["C#", ".NET 10", "WPF", "Npgsql", "MySqlConnector", "PostgreSQL", "MySQL", "xUnit"],
    metrics: [
      { value: "6.40 → 0.31 ms", label: { en: "one index, PostgreSQL", ar: "فهرس واحد، PostgreSQL" }, note: { en: "Median of 5 runs, PostgreSQL 18.1, 203,415 synthetic rows. In another case the same kind of index made MySQL slower (8.62 → 30.51 ms), and the app shows that too.", ar: "وسيط 5 مرات، PostgreSQL 18.1، 203,415 صفاً اصطناعياً. وفي حالة أخرى أبطأ فهرس من النوع نفسه MySQL (8.62 → 30.51 ms)، ويعرض التطبيق ذلك أيضاً." } },
      { value: "351", label: { en: "automated tests", ar: "اختباراً آلياً" } },
    ],
    links: [
      { label: { en: "Download", ar: "تنزيل" }, href: "https://github.com/mohammedsalehsamman/MSS-DataLens-Download/releases/latest" },
    ],
    images: [
      { src: "/work/datalens/experiment.en.webp", srcAr: "/work/datalens/experiment.ar.webp", frame: "plain", alt: { en: "An index experiment with every single run", ar: "تجربة فهرس مع كل مرة قياس على حدة" } },
      { src: "/work/datalens/diagram.en.webp", srcAr: "/work/datalens/diagram.ar.webp", frame: "plain", alt: { en: "Diagram of the declared foreign keys", ar: "مخطط المفاتيح الأجنبية المعرّفة" } },
      { src: "/work/datalens/plan.en.webp", srcAr: "/work/datalens/plan.ar.webp", frame: "plain", alt: { en: "The server's query plan as a tree", ar: "خطة الخادم للاستعلام على شكل شجرة" } },
      { src: "/work/datalens/advisor.en.webp", srcAr: "/work/datalens/advisor.ar.webp", frame: "plain", alt: { en: "Advice with its cost and what was not checked", ar: "نصيحة مع كلفتها وما لم يُفحص" } },
    ],
    video: { src: "/work/datalens/loop.mp4", poster: "/work/datalens/loop-poster.webp", ratio: "1200/676", alt: { en: "DataLens measures an index in its lab", ar: "DataLens يقيس أثر فهرس في مختبره" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "Supports PostgreSQL, MySQL and MariaDB. Estimated, measured and imported plans carry different labels, and planner costs are never shown as milliseconds.", ar: "يدعم PostgreSQL وMySQL وMariaDB. وللخطط التقديرية والمقيسة والمستوردة تسميات مختلفة، ولا تُعرض كلفة المخطِّط على أنها ميلي ثانية." } },
      { cv: [], text: { en: "An experiment first checks that both sides return the same rows, then compares the times, in a throwaway server with a fictional shop.", ar: "تتأكد التجربة أولاً أن الطرفين يعيدان الصفوف نفسها، ثم تقارن الأزمنة، في خادم مؤقت فيه متجر وهمي." } },
      { cv: [], text: { en: "No rows from your databases are stored, and passwords go to Windows Credential Manager only if you want that.", ar: "لا تُخزَّن أي صفوف من قواعدك، ولا تُحفظ كلمات المرور في Windows Credential Manager إلا إذا أردت." } },
    ],
  },
  {
    slug: "webaudit",
    categories: ["tools"],
    live: "https://mss.mohammedsamman.com/en/products/webaudit/",
    privateSource: true,
    name: { en: "MSS WebAudit", ar: "MSS WebAudit" },
    tagline: {
      en: "Opens your pages in a real browser at several sizes and shows every visual change before a release",
      ar: "يفتح صفحاتك في متصفح حقيقي بعدة مقاسات ويعرض كل تغيير في الشكل قبل النشر",
    },
    period: "2026",
    stack: ["C#", ".NET 10", "WPF", "Playwright", "Lighthouse", "axe-core", "SQLite", "xUnit"],
    metrics: [
      { value: "58", label: { en: "own checks", ar: "فحصاً خاصاً" }, note: { en: "On top of Lighthouse 13.9 and axe-core.", ar: "إضافة إلى Lighthouse 13.9 وaxe-core." } },
      { value: "~12 s", label: { en: "for 4 pages at 3 sizes", ar: "لأربع صفحات بثلاثة مقاسات" }, note: { en: "A small sample site on a Ryzen 7 5800H.", ar: "موقع تجريبي صغير على Ryzen 7 5800H." } },
    ],
    links: [
      { label: { en: "Download", ar: "تنزيل" }, href: "https://github.com/mohammedsalehsamman/MSS-WebAudit-Download/releases/latest" },
    ],
    images: [
      { src: "/work/webaudit/visual-diff.en.webp", srcAr: "/work/webaudit/visual-diff.ar.webp", frame: "plain", alt: { en: "Visual changes beside the approved page", ar: "التغييرات بجانب الصفحة المعتمدة" } },
      { src: "/work/webaudit/dashboard.en.webp", srcAr: "/work/webaudit/dashboard.ar.webp", frame: "plain", alt: { en: "Release gate: pass, fail or unknown", ar: "بوابة النشر: ناجح أو فاشل أو غير معروف" } },
      { src: "/work/webaudit/responsive.en.webp", srcAr: "/work/webaudit/responsive.ar.webp", frame: "plain", alt: { en: "Every screen size on one scale", ar: "كل المقاسات بمقياس واحد" } },
      { src: "/work/webaudit/findings.en.webp", srcAr: "/work/webaudit/findings.ar.webp", frame: "plain", alt: { en: "Findings that point at the element", ar: "ملاحظات تشير إلى العنصر نفسه" } },
    ],
    video: { src: "/work/webaudit/loop.mp4", poster: "/work/webaudit/loop-poster.webp", ratio: "1200/844", alt: { en: "WebAudit compares a page with its approved design", ar: "WebAudit يقارن صفحة بتصميمها المعتمد" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "You approve a design once. Later audits mark every change pixel by pixel, and you decide whether it was intended.", ar: "تعتمد التصميم مرة واحدة، ثم تحدد الفحوص التالية كل تغيير بكسلاً ببكسل، وأنت تقرّر إن كان مقصوداً." } },
      { cv: [], text: { en: "Collects script errors, failed files, speed, accessibility and SEO findings, each with its page, element and measured value.", ar: "يجمع أخطاء السكربتات والملفات الفاشلة وملاحظات السرعة وإمكانية الوصول وSEO، وكل منها مع صفحتها وعنصرها وقيمتها المقيسة." } },
      { cv: [], text: { en: "The release gate has three answers. What could not be checked is unknown, not a pass.", ar: "لبوابة النشر ثلاثة أجوبة. ما تعذّر فحصه يُكتب «غير معروف»، لا «ناجح»." } },
    ],
  },
  {
    slug: "repolens",
    categories: ["tools"],
    live: "https://mss.mohammedsamman.com/en/products/repolens/",
    privateSource: true,
    name: { en: "MSS RepoLens", ar: "MSS RepoLens" },
    tagline: {
      en: "Maps a repository and shows what a change could reach, with a source line behind every link",
      ar: "يرسم خريطة المستودع ويوضّح إلى أين قد يصل أي تغيير، ولكل رابط سطر في المصدر",
    },
    period: "2026",
    stack: ["C#", ".NET 10", "WPF", "Roslyn", "Tree-sitter", "MSAGL", "Git", "xUnit"],
    metrics: [
      { value: "17,683", label: { en: "exact links confirmed", ar: "رابطاً مؤكداً متطابقاً" }, note: { en: "Compared with the TypeScript compiler on hono 4.9.0 and swr 2.3.6. 10 links differ.", ar: "بالمقارنة مع مترجم TypeScript على hono 4.9.0 وswr 2.3.6. واختلفت 10 روابط." } },
      { value: "~16 s", label: { en: "for 12,001 files", ar: "لـ 12,001 ملف" }, note: { en: "Ryzen 7 5800H, 24 GB of memory.", ar: "Ryzen 7 5800H مع ذاكرة 24 GB." } },
    ],
    links: [
      { label: { en: "Download", ar: "تنزيل" }, href: "https://github.com/mohammedsalehsamman/MSS-RepoLens-Download/releases/latest" },
    ],
    images: [
      { src: "/work/repolens/map.en.webp", srcAr: "/work/repolens/map.ar.webp", frame: "plain", alt: { en: "Architecture map of a repository", ar: "خريطة بنية المستودع" } },
      { src: "/work/repolens/impact.en.webp", srcAr: "/work/repolens/impact.ar.webp", frame: "plain", alt: { en: "Impact lab: what a change could reach, and the path to it", ar: "مختبر الأثر: إلى أين قد يصل التغيير والطريق إليه" } },
      { src: "/work/repolens/explorer.en.webp", srcAr: "/work/repolens/explorer.ar.webp", frame: "plain", alt: { en: "Explorer with the source behind a link", ar: "المستكشف مع المصدر الذي يثبت الرابط" } },
      { src: "/work/repolens/compare.en.webp", srcAr: "/work/repolens/compare.ar.webp", frame: "plain", alt: { en: "The structure of two commits compared", ar: "مقارنة البنية بين إيداعين" } },
    ],
    video: { src: "/work/repolens/loop.mp4", poster: "/work/repolens/loop-poster.webp", ratio: "960/634", alt: { en: "RepoLens follows a change to its tests", ar: "RepoLens يتتبّع تغييراً حتى اختباراته" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "Labels each link exact, inferred, ambiguous, unresolved or external. Ambiguous ones are listed, not guessed.", ar: "يصنّف كل رابط: مؤكد أو مستنتج أو غير محسوم أو غير معروف أو خارجي. وما لم يُحسم يُعرض ولا يُخمَّن." } },
      { cv: [], text: { en: "The impact lab starts with the tests to run first and names what it cannot see.", ar: "يبدأ مختبر الأثر بالاختبارات التي يجب تشغيلها أولاً، ويذكر ما لا يستطيع رؤيته." } },
      { cv: [], text: { en: "Compares the structure of two commits without checking anything out. The repository is only read.", ar: "يقارن البنية بين إيداعين دون سحب أي ملفات. ويُقرأ المستودع فقط." } },
    ],
  },
  {
    slug: "mss-hub",
    categories: ["tools"],
    live: "https://mss.mohammedsamman.com",
    privateSource: true,
    name: { en: "MSS Hub", ar: "MSS Hub" },
    tagline: {
      en: "The product site of the suite: what each app does, where it works, and where it does not",
      ar: "موقع منتجات الحزمة: ما يفعله كل تطبيق، وأين يعمل، وأين لا يعمل",
    },
    period: "2026",
    stack: ["Next.js", "TypeScript", "Static export", "CSS", "Playwright", "Vitest"],
    metrics: [
      { value: "332", label: { en: "tests: 146 unit, 186 browser", ar: "اختباراً: 146 وحدات و186 متصفح" } },
      { value: "99–100", label: { en: "Lighthouse, home page", ar: "Lighthouse للصفحة الرئيسية" }, note: { en: "Lab measurement of the static build on my computer.", ar: "قياس مخبري للنسخة الثابتة على حاسوبي." } },
    ],
    images: [
      { src: "/work/mss-hub/home.en.webp", srcAr: "/work/mss-hub/home.ar.webp", frame: "browser", alt: { en: "MSS Hub home page", ar: "الصفحة الرئيسية لـ MSS Hub" } },
      { src: "/work/mss-hub/product.en.webp", srcAr: "/work/mss-hub/product.ar.webp", frame: "browser", alt: { en: "A product page", ar: "صفحة أحد المنتجات" } },
      { src: "/work/mss-hub/phone.en.webp", srcAr: "/work/mss-hub/phone.ar.webp", frame: "phone", alt: { en: "The home page on a phone", ar: "الصفحة الرئيسية على الجوال" } },
    ],
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "27 pages per language, written from one typed catalog, so an app's version, limits and downloads are stated once.", ar: "27 صفحة لكل لغة تُكتب من فهرس واحد مضبوط الأنواع، فيُذكر إصدار التطبيق وحدوده وتنزيلاته مرة واحدة." } },
      { cv: [], text: { en: "Each product page lists its limits and says exactly when the app uses the network and what it stores.", ar: "تذكر صفحة كل منتج حدوده، ومتى يستخدم الشبكة بالضبط، وماذا يخزّن." } },
    ],
  },
  // ---------- 3D and cinematic ----------
  {
    slug: "gt3rs",
    categories: ["3d"],
    live: "https://911.mohammedsamman.com",
    privateSource: true,
    notice: {
      en: "An independent creative project. Not affiliated with, or endorsed by, Porsche.",
      ar: "مشروع إبداعي مستقل، لا علاقة له بشركة Porsche ولم تعتمده.",
    },
    name: { en: "911 GT3 RS: The Limit", ar: "911 GT3 RS: The Limit" },
    tagline: {
      en: "A scroll-driven 3D film of one car in five chapters, modelled from photographs",
      ar: "فيلم ثلاثي الأبعاد يتحرك مع التمرير عن سيارة واحدة في خمسة فصول، مبنية من الصور",
    },
    period: "2026",
    role: { en: "Own project: modelling, direction and build", ar: "مشروع خاص: النمذجة والإخراج والتطوير" },
    stack: ["Next.js", "React Three Fiber", "three.js", "Blender (Python)", "GSAP", "TypeScript", "Playwright"],
    metrics: [
      { value: "118–144", label: { en: "frames per second", ar: "إطاراً في الثانية" }, note: { en: "1440×900 on an integrated Radeon GPU, in Chrome. No real phone has been measured.", ar: "بدقة 1440×900 على معالج Radeon مدمج في Chrome. ولم يُقَس هاتف حقيقي." } },
      { value: "0.61 s", label: { en: "largest content painted", ar: "ظهور المحتوى الأكبر (LCP)" }, note: { en: "Local production build on the same computer, not over the internet.", ar: "نسخة الإنتاج محلياً على الجهاز نفسه، لا عبر الإنترنت." } },
      { value: "788,250", label: { en: "triangles in 6.3 MB", ar: "مثلثاً في 6.3 MB" } },
    ],
    images: [
      { src: "/work/gt3rs/hero.webp", frame: "plain", alt: { en: "The opening: the car comes out of the dark", ar: "الافتتاحية: السيارة تخرج من العتمة" } },
      { src: "/work/gt3rs/anatomy.webp", frame: "plain", alt: { en: "The car taken apart, with every part open to inspection", ar: "السيارة مفككة، وكل قطعة قابلة للفحص" } },
      { src: "/work/gt3rs/air.webp", frame: "plain", alt: { en: "Air over the body, with Porsche's published downforce", ar: "الهواء فوق الهيكل، مع أرقام Porsche المنشورة للقوة الضاغطة" } },
      { src: "/work/gt3rs/wing.webp", frame: "plain", alt: { en: "The rear wing, closed or open for the straights", ar: "الجناح الخلفي، مغلقاً أو مفتوحاً على الخط المستقيم" } },
      { src: "/work/gt3rs/build.webp", frame: "plain", alt: { en: "Paint, wheels, graphics and calipers of your choice", ar: "اللون والجنوط والشريط والمكابح كما تختار" } },
      { src: "/work/gt3rs/track.webp", frame: "plain", alt: { en: "On the track at top speed", ar: "على الحلبة بالسرعة القصوى" } },
      { src: "/work/gt3rs/phone-hero.webp", frame: "phone", alt: { en: "The same film on a phone", ar: "الفيلم نفسه على الهاتف" } },
      { src: "/work/gt3rs/phone-anatomy.webp", frame: "phone", alt: { en: "The parts on a phone", ar: "القطع على الهاتف" } },
    ],
    video: { src: "/work/gt3rs/loop.mp4", poster: "/work/gt3rs/loop-poster.webp", ratio: "1280/800", alt: { en: "The 911 GT3 RS comes apart and back together", ar: "سيارة 911 GT3 RS تتفكك ثم تعود كما كانت" } },
    cvOrder: {},
    cvOneLine: {
      cv: ["ai", "backend"],
      text: {
        en: "3D scroll films — a 911 GT3 RS and a 2017 Camry modelled from photographs in Blender with Python, and a teardown of a Rado watch; Next.js, React Three Fiber, GSAP.",
        ar: "أفلام ثلاثية الأبعاد مع التمرير — سيارتا 911 GT3 RS وCamry 2017 مبنيتان من الصور في Blender بلغة Python، وتفكيك ساعة Rado؛ Next.js وReact Three Fiber وGSAP.",
      },
    },
    bullets: [
      { cv: [], text: { en: "The car is not a downloaded model. I solved the camera of six press photos, measured the body from them, and built it in Blender with Python scripts.", ar: "السيارة ليست نموذجاً منزّلاً. حسبت موضع الكاميرا في ست صور صحفية، وقست الهيكل منها، وبنيته في Blender بسكربتات Python." } },
      { cv: [], text: { en: "Five chapters: it wakes in the dark, comes apart, meets the air, takes your colours and drives a circuit at night.", ar: "خمسة فصول: تستيقظ في العتمة، ثم تتفكك، ثم تواجه الهواء، ثم تأخذ ألوانك، ثم تقود على حلبة ليلاً." } },
      { cv: [], text: { en: "38 browser checks cover four screen sizes, touch, reduced motion and the fallbacks without WebGL.", ar: "38 فحصاً في المتصفح تغطي أربعة مقاسات واللمس والحركة المخفّفة والبدائل عند غياب WebGL." } },
    ],
  },
  {
    slug: "camry",
    categories: ["3d"],
    live: "https://camry.mohammedsamman.com",
    privateSource: true,
    notice: {
      en: "A personal project. Not affiliated with Toyota.",
      ar: "مشروع شخصي، لا علاقة له بشركة Toyota.",
    },
    name: { en: "The Grey: Camry 2017", ar: "The Grey: كامري 2017" },
    tagline: {
      en: "A film in six chapters about one real car, rebuilt in 3D from its owner's photos",
      ar: "فيلم في ستة فصول عن سيارة حقيقية واحدة، أُعيد بناؤها ثلاثية الأبعاد من صور مالكها",
    },
    period: "2026",
    role: { en: "Own project: modelling, direction and build", ar: "مشروع خاص: النمذجة والإخراج والتطوير" },
    stack: ["Next.js", "React Three Fiber", "three.js", "Blender (Python)", "GSAP", "TypeScript", "Playwright"],
    metrics: [
      { value: "0.969", label: { en: "mean outline overlap", ar: "متوسط تطابق الحدود" }, note: { en: "Outline of the model against 16 photos of the car (1 would be identical).", ar: "حدود النموذج مقابل 16 صورة للسيارة (القيمة 1 تعني تطابقاً تاماً)." } },
      { value: "102–144", label: { en: "frames per second", ar: "إطاراً في الثانية" }, note: { en: "1440×900 on an integrated Radeon GPU, in Chrome.", ar: "بدقة 1440×900 على معالج Radeon مدمج في Chrome." } },
      { value: "471,478", label: { en: "triangles in 3.9 MB", ar: "مثلثاً في 3.9 MB" } },
    ],
    images: [
      { src: "/work/camry/hero.webp", frame: "plain", alt: { en: "The opening: one grey car, two countries", ar: "الافتتاحية: سيارة رمادية واحدة وبلدان" } },
      { src: "/work/camry/anatomy.webp", frame: "plain", alt: { en: "The car taken apart, part by part", ar: "السيارة مفككة قطعة قطعة" } },
      { src: "/work/camry/grey-sunset.webp", frame: "plain", alt: { en: "The same paint under cloud, sunset and street lamp", ar: "اللون نفسه تحت الغيم وعند الغروب وتحت ضوء الشارع" } },
      { src: "/work/camry/road.webp", frame: "plain", alt: { en: "On the road through the hills", ar: "على الطريق بين التلال" } },
      { src: "/work/camry/phone-hero.webp", frame: "phone", alt: { en: "The same film on a phone", ar: "الفيلم نفسه على الهاتف" } },
    ],
    video: { src: "/work/camry/loop.mp4", poster: "/work/camry/loop-poster.webp", ratio: "1280/800", alt: { en: "The Camry turning through the light of one day", ar: "سيارة Camry تدور مع ضوء يوم كامل" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "Measured the body from photographs and built it with Python scripts in Blender, then checked its outline against 16 photos.", ar: "قست الهيكل من الصور وبنيته بسكربتات Python في Blender، ثم فحصت حدوده مقابل 16 صورة." } },
      { cv: [], text: { en: "Six chapters: it wakes in the dark, comes apart, stands under three lights, shows its details, passes nine photos of its journey and drives a road at dusk.", ar: "ستة فصول: تستيقظ في العتمة، ثم تتفكك، ثم تقف تحت ثلاثة أضواء، ثم تظهر تفاصيلها، ثم تمرّ بتسع صور من رحلتها، ثم تقود عند الغروب." } },
      { cv: [], text: { en: "A static site without a server or third-party requests, with 48 browser checks.", ar: "موقع ثابت بلا خادم وبلا طلبات إلى أطراف أخرى، مع 48 فحصاً في المتصفح." } },
    ],
  },
  {
    slug: "spacecraft",
    categories: ["3d", "platforms"],
    name: { en: "SpaceCraft", ar: "سبيس كرافت" },
    tagline: {
      en: "3D room designer connected to a furniture store: arrange, price, order",
      ar: "مصمّم غرف ثلاثي الأبعاد مرتبط بمتجر أثاث: رتّب، شاهد السعر، اطلب",
    },
    privateSource: true,
    notice: {
      en: "The first version is complete but not deployed yet. Payment goes through a test gateway.",
      ar: "اكتملت النسخة الأولى لكنها لم تُنشر بعد. ويمرّ الدفع عبر بوابة تجريبية.",
    },
    period: "2026",
    role: { en: "Own product: design and full-stack build (MVP)", ar: "منتج خاص: التصميم والتطوير المتكامل (نسخة أولى)" },
    stack: ["Next.js 16", "React 19", "React Three Fiber", "three.js", "Prisma 7", "PostgreSQL", "Better Auth", "S3", "Playwright", "Docker"],
    metrics: [
      { value: "158 KB", label: { en: "of JavaScript on the store home", ar: "من JavaScript في صفحة المتجر" }, note: { en: "Compressed, on a first visit. A test fails the build above 170 KB, and three.js loads only in the editor.", ar: "مضغوطة عند أول زيارة. ويفشل البناء إذا تجاوزت 170 KB، ولا يُحمَّل three.js إلا في المحرّر." } },
      { value: "2", label: { en: "editors: desktop & touch", ar: "محرّران: سطح المكتب واللمس" } },
    ],
    images: [
      { src: "/work/spacecraft/editor.webp", frame: "browser", alt: { en: "3D editor: a furnished living room with a live price summary", ar: "المحرّر ثلاثي الأبعاد: غرفة معيشة مؤثّثة مع ملخص سعر مباشر" } },
      { src: "/work/spacecraft/store.webp", frame: "browser", alt: { en: "Store home in Arabic", ar: "الصفحة الرئيسية للمتجر" } },
      { src: "/work/spacecraft/product.webp", frame: "browser", alt: { en: "Product page with real dimensions and “try it in a room”", ar: "صفحة منتج بأبعاد حقيقية وزر «جرّبه في غرفة»" } },
      { src: "/work/spacecraft/editor-en.webp", frame: "browser", alt: { en: "The editor in English", ar: "المحرّر بالإنجليزية" } },
      { src: "/work/spacecraft/editor-mobile.webp", frame: "phone", alt: { en: "Touch editor on a phone", ar: "محرّر اللمس على الجوال" } },
    ],
    cvOrder: {},
    cvOneLine: {
      cv: ["ai", "backend"],
      text: {
        en: "SpaceCraft — 3D room designer connected to a furniture store: Next.js 16, React Three Fiber, Prisma, PostgreSQL; server-side pricing of saved designs, stock reservation, signed payment webhooks (test gateway).",
        ar: "سبيس كرافت — مصمّم غرف ثلاثي الأبعاد مرتبط بمتجر أثاث: Next.js 16 وReact Three Fiber وPrisma وPostgreSQL؛ تسعير التصاميم المحفوظة على الخادم وحجز للمخزون وwebhooks دفع موقّعة (بوابة تجريبية).",
      },
    },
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
    slug: "rado-watch",
    categories: ["3d"],
    live: "https://watch.mohammedsamman.com",
    privateSource: true,
    notice: {
      en: "An unofficial portfolio study. Not affiliated with, or endorsed by, Rado.",
      ar: "دراسة غير رسمية لمعرض الأعمال، لا علاقة لها بشركة Rado ولم تعتمدها.",
    },
    name: { en: "Anatomy of Time", ar: "Anatomy of Time" },
    tagline: {
      en: "A skeleton watch that comes apart into nine parts you can isolate and turn",
      ar: "ساعة هيكلية تتفكك إلى تسعة أجزاء يمكنك عزلها وتدويرها",
    },
    period: "2026",
    role: { en: "Own project: modelling and build", ar: "مشروع خاص: النمذجة والتطوير" },
    stack: ["React 19", "React Three Fiber", "three.js", "Blender (Python)", "Vite", "TypeScript"],
    metrics: [
      { value: "9", label: { en: "parts to explore", ar: "أجزاء للاستكشاف" } },
      { value: "268k", label: { en: "triangles in a 2.7 MB model", ar: "مثلث في نموذج حجمه 2.7 MB" } },
    ],
    images: [
      { src: "/work/rado-watch/hero.webp", frame: "plain", alt: { en: "The watch, modelled from scratch", ar: "الساعة، منمذجة من الصفر" } },
      { src: "/work/rado-watch/explore.webp", frame: "plain", alt: { en: "Nine components, separated with one slider", ar: "تسعة أجزاء تنفصل بشريط واحد" } },
      { src: "/work/rado-watch/calibre.webp", frame: "plain", alt: { en: "The movement on its own", ar: "الآلية وحدها" } },
      { src: "/work/rado-watch/silhouette.webp", frame: "plain", alt: { en: "Black ceramic and rose gold, close up", ar: "السيراميك الأسود والذهب الوردي عن قرب" } },
      { src: "/work/rado-watch/dusk.webp", frame: "plain", alt: { en: "The same watch in evening light", ar: "الساعة نفسها في ضوء المساء" } },
      { src: "/work/rado-watch/phone-hero.webp", frame: "phone", alt: { en: "On a phone", ar: "على الهاتف" } },
      { src: "/work/rado-watch/phone-explore.webp", frame: "phone", alt: { en: "The parts on a phone", ar: "الأجزاء على الهاتف" } },
    ],
    video: { src: "/work/rado-watch/loop.mp4", poster: "/work/rado-watch/loop-poster.webp", ratio: "1280/800", alt: { en: "The watch opens into its parts and closes again", ar: "الساعة تنفتح إلى أجزائها ثم تُغلق" } },
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "Built in Blender from code, in millimetres, over the front photograph. What cannot be seen from the front is an approximation, and the project says so.", ar: "مبنية في Blender بالشيفرة وبالمليمتر فوق الصورة الأمامية. وما لا يظهر من الأمام تقريبي، والمشروع يذكر ذلك." } },
      { cv: [], text: { en: "On arrival the watch comes apart and closes once. Then a slider, nine component buttons, drag and arrow keys are yours.", ar: "عند الوصول تتفكك الساعة وتُغلق مرة واحدة، ثم يصبح بين يديك شريط تحكم وتسعة أزرار للأجزاء والسحب ومفاتيح الأسهم." } },
      { cv: [], text: { en: "One canvas draws on demand: nothing is rendered while nothing moves. Without WebGL the page falls back to a picture and the texts.", ar: "لوحة رسم واحدة تعمل عند الحاجة فقط: لا يُرسم شيء ما دام لا شيء يتحرك. وبلا WebGL تعرض الصفحة صورة والنصوص." } },
    ],
  },
  {
    slug: "building-3d",
    categories: ["3d"],
    live: "https://building.mohammedsamman.com",
    name: { en: "Building Viewer 2310/4", ar: "عارض مبنى المحضر 2310/4" },
    tagline: {
      en: "A planned 9-storey building you can tour, open and measure, generated from one config file",
      ar: "مبنى مخطّط من 9 طوابق تستطيع التجوّل فيه وفتحه وقياسه، يُولَّد من ملف إعداد واحد",
    },
    period: "2026",
    stack: ["three.js", "JavaScript (ES modules)", "Vite", "polygon-clipping"],
    metrics: [
      { value: "529 m²", label: { en: "surveyed corner lot", ar: "مساحة العقار" } },
      { value: "30", label: { en: "studios across 5 floors", ar: "استوديو على 5 طوابق" } },
      { value: "15", label: { en: "parking stalls", ar: "موقف سيارات" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("building-3d-viewer") }],
    images: [
      { src: "/work/building-3d/hero.webp", frame: "plain", alt: { en: "The building on its corner lot", ar: "المبنى على عقاره عند الزاوية" } },
      { src: "/work/building-3d/studio.webp", frame: "plain", alt: { en: "Inside a studio, walking in first person", ar: "داخل استوديو، بالتجوّل من منظور الشخص" } },
      { src: "/work/building-3d/floors-apart.webp", frame: "plain", alt: { en: "All the floors separated", ar: "كل الطوابق منفصلة" } },
      { src: "/work/building-3d/section.webp", frame: "plain", alt: { en: "A cut through the rooms", ar: "مقطع عبر الغرف" } },
      { src: "/work/building-3d/units.webp", frame: "plain", alt: { en: "One unit with its area and facade", ar: "وحدة واحدة مع مساحتها وواجهتها" } },
      { src: "/work/building-3d/technical-en.webp", frame: "plain", alt: { en: "The technical view with surveyed dimensions", ar: "العرض الفني بالأبعاد المساحية" } },
      { src: "/work/building-3d/evening.webp", frame: "plain", alt: { en: "The same street at dusk", ar: "الشارع نفسه عند الغروب" } },
      { src: "/work/building-3d/phone-hero.webp", frame: "phone", alt: { en: "On a phone", ar: "على الهاتف" } },
      { src: "/work/building-3d/phone-studio.webp", frame: "phone", alt: { en: "Walking through a studio on a phone", ar: "التجوّل في استوديو على الهاتف" } },
    ],
    video: { src: "/work/building-3d/loop.mp4", poster: "/work/building-3d/loop-poster.webp", ratio: "1280/800", alt: { en: "The floors of the building separate and close", ar: "طوابق المبنى تنفصل ثم تعود" } },
    cvOrder: {},
    bullets: [
      {
        cv: [],
        text: {
          en: "Solved the lot polygon from surveyed edge lengths and generated every floor plan from a single config file: parking, 5 shops, 4 offices, 30 studios and a rooftop café.",
          ar: "حسبت مضلّع العقار من أطوال الأضلاع المساحية، وتتولّد كل مخططات الطوابق من ملف إعداد واحد: مواقف، و5 محلات، و4 مكاتب، و30 استوديو، ومقهى على السطح.",
        },
      },
      {
        cv: [],
        text: {
          en: "Two views of one model: a presentation view with materials, light, interiors and a guided tour, and a technical view with dimensions, sections and an area schedule that exports to CSV.",
          ar: "عرضان لنموذج واحد: عرض تقديمي بالمواد والإضاءة والفراغات الداخلية وجولة موجّهة، وعرض فني بالأبعاد والمقاطع وجدول مساحات يُصدَّر إلى CSV.",
        },
      },
      {
        cv: [],
        text: {
          en: "Walk through the lobby, a shop, an office, a studio and the café, or share a link that opens one exact view. Arabic and English.",
          ar: "تجوّل في المدخل ومحل ومكتب واستوديو والمقهى، أو شارك رابطاً يفتح منظراً محدداً. بالعربية والإنجليزية.",
        },
      },
    ],
  },
  // ---------- Client sites ----------
  {
    slug: "label",
    categories: ["clients"],
    live: "https://label-sy.vercel.app",
    client: true,
    name: { en: "LABEL", ar: "LABEL" },
    tagline: {
      en: "Scroll-story site for a Damascus streetwear brand, with an Arabic CMS",
      ar: "موقع قصصي بالتمرير لعلامة أزياء دمشقية، مع لوحة تحكم عربية",
    },
    period: "2026",
    role: { en: "Freelance: build, CMS, security & handover", ar: "عمل حر: تطوير ولوحة تحكم وأمان وتسليم" },
    stack: ["Next.js 15", "React 19", "Tailwind 4", "Supabase", "Framer Motion", "WebGL", "Web Audio", "k6"],
    metrics: [
      { value: "18/18", label: { en: "anonymous RLS checks passed", ar: "فحص RLS لزائر مجهول ناجح" } },
      { value: "0", label: { en: "production dependency vulnerabilities", ar: "ثغرة في اعتماديات الإنتاج" } },
    ],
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
    slug: "sada-almasar",
    categories: ["clients"],
    client: true,
    live: "https://www.sada-almasar.com",
    name: { en: "Sada Al-Masar", ar: "صدى المسار" },
    tagline: {
      en: "Bilingual construction company site with a custom CMS",
      ar: "موقع شركة مقاولات ثنائي اللغة مع نظام إدارة محتوى مخصّص",
    },
    period: "2026",
    role: { en: "Freelance: design, build, hosting & support", ar: "عمل حر: تصميم وتطوير واستضافة ودعم" },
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
    categories: ["clients"],
    client: true,
    live: "https://direct-ways.vercel.app",
    name: { en: "Direct Ways", ar: "Direct Ways" },
    tagline: {
      en: "UAE travel agency site: flights, hotels, Umrah, visas",
      ar: "موقع وكالة سفر إماراتية: طيران وفنادق وعمرة وتأشيرات",
    },
    period: "2026",
    role: { en: "Freelance: design & front-end", ar: "عمل حر: تصميم وتطوير واجهات" },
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
  // ---------- Apps, games and systems ----------
  {
    slug: "al-mawwar",
    categories: ["apps"],
    live: "https://almawwar.mohammedsamman.com",
    privateSource: true,
    name: { en: "AL MAWWAR", ar: "الموّر" },
    tagline: {
      en: "The Syrian card game online: with friends, against bots, and with a score ledger for the real table",
      ar: "لعبة الورق السورية أونلاين: مع الأصدقاء، أو ضد لاعبين آليين، ومعها دفتر حسابات للطاولة الحقيقية",
    },
    period: "2026",
    role: { en: "Own product: game, server and design", ar: "منتج خاص: اللعبة والخادم والتصميم" },
    stack: ["React", "TypeScript", "Supabase Realtime", "Deno Edge Functions", "PostgreSQL RLS", "Capacitor", "Playwright", "Vite"],
    metrics: [
      { value: "225", label: { en: "automated tests", ar: "اختباراً آلياً" }, note: { en: "109 unit, 64 server and 52 browser tests. One browser test plays with four accounts and checks that no hidden card reaches anyone.", ar: "109 اختبارات وحدات و64 للخادم و52 للمتصفح. وأحدها يلعب بأربعة حسابات ويتأكد أن لا ورقة مخفية تصل إلى أحد." } },
      { value: "4", label: { en: "bot levels", ar: "مستويات للاعب الآلي" } },
      { value: "13", label: { en: "database tables", ar: "جدولاً في قاعدة البيانات" } },
    ],
    images: [
      { src: "/work/al-mawwar/table.webp", frame: "browser", alt: { en: "A round in play: melds, the open pile and your hand", ar: "جولة أثناء اللعب: النزلات والأرض وأوراقك" } },
      { src: "/work/al-mawwar/home.webp", frame: "browser", alt: { en: "Home: quick game, bots, or a private table", ar: "الرئيسية: لعبة سريعة أو لاعبون آليون أو طاولة خاصة" } },
      { src: "/work/al-mawwar/private-table.webp", frame: "browser", alt: { en: "A private table with a code for friends", ar: "طاولة خاصة برمز للأصدقاء" } },
      { src: "/work/al-mawwar/levels.webp", frame: "browser", alt: { en: "Four bot levels", ar: "أربعة مستويات للاعب الآلي" } },
      { src: "/work/al-mawwar/table-phone.webp", frame: "phone", alt: { en: "The table on a phone", ar: "الطاولة على الهاتف" } },
      { src: "/work/al-mawwar/ledger.webp", frame: "phone", alt: { en: "The score ledger for real tables", ar: "دفتر الحسابات للطاولة الحقيقية" } },
      { src: "/work/al-mawwar/ledger-round.webp", frame: "phone", alt: { en: "Writing down a round", ar: "تسجيل جولة" } },
      { src: "/work/al-mawwar/ledger-result.webp", frame: "phone", alt: { en: "A finished match", ar: "مباراة منتهية" } },
    ],
    video: { src: "/work/al-mawwar/loop.mp4", poster: "/work/al-mawwar/loop-poster.webp", ratio: "1280/800", alt: { en: "A hand of Al Mawwar being played", ar: "يد من الموّر أثناء اللعب" } },
    cvOrder: {},
    cvOneLine: {
      cv: ["ai", "backend"],
      text: {
        en: "AL MAWWAR — online card game for web and Android: a Deno Edge Function validates every move, hidden cards never leave the server, bots at four levels, offline score ledger; 225 tests.",
        ar: "الموّر — لعبة ورق أونلاين للويب وأندرويد: دالة Deno Edge تتحقق من كل حركة، والأوراق المخفية لا تغادر الخادم، ولاعب آلي بأربعة مستويات، ودفتر حسابات يعمل دون اتصال؛ 225 اختباراً.",
      },
    },
    bullets: [],
  },
  {
    slug: "mss-vpn",
    categories: ["apps"],
    privateSource: true,
    notice: {
      en: "A private service for family and friends. It is not offered to the public.",
      ar: "خدمة خاصة للعائلة والأصدقاء، وليست متاحة للعموم.",
    },
    name: { en: "MSS VPN", ar: "MSS VPN" },
    tagline: {
      en: "A private WireGuard VPN with its own Android and Windows apps, kill switch and ad shield",
      ar: "شبكة VPN خاصة مبنية على WireGuard، مع تطبيقين لأندرويد وويندوز وقفل أمان ودرع للإعلانات",
    },
    period: "2026",
    role: { en: "Own product: apps, Windows service and server", ar: "منتج خاص: التطبيقان وخدمة ويندوز والخادم" },
    stack: ["Flutter", "Dart", "C#", ".NET 10", "WireGuard", "Windows Filtering Platform", "Python", "Linux"],
    metrics: [
      { value: "2", label: { en: "platforms: Android, Windows", ar: "منصّتان: أندرويد وويندوز" } },
      { value: "150", label: { en: "automated tests", ar: "اختباراً آلياً" }, note: { en: "71 in the app, 47 in the Windows service and 32 on the server side.", ar: "71 في التطبيق و47 في خدمة ويندوز و32 في جهة الخادم." } },
    ],
    images: [
      { src: "/work/mss-vpn/desktop.en.webp", srcAr: "/work/mss-vpn/desktop.ar.webp", frame: "plain", alt: { en: "The Windows app, connected (example data)", ar: "تطبيق ويندوز أثناء الاتصال (بيانات للمثال)" } },
      { src: "/work/mss-vpn/phone.en.webp", srcAr: "/work/mss-vpn/phone.ar.webp", frame: "phone", alt: { en: "The dial: a world clock that shows where you appear", ar: "القرص: ساعة عالمية تُظهر من أين تبدو متصلاً" } },
      { src: "/work/mss-vpn/servers.en.webp", srcAr: "/work/mss-vpn/servers.ar.webp", frame: "phone", alt: { en: "Servers with their response time (examples)", ar: "السيرفرات مع زمن استجابتها (أمثلة)" } },
      { src: "/work/mss-vpn/shield.en.webp", srcAr: "/work/mss-vpn/shield.ar.webp", frame: "phone", alt: { en: "MSS Shield: counts only, never site names", ar: "درع MSS: أعداد فقط، بدون أسماء المواقع" } },
    ],
    cvOrder: {},
    cvOneLine: {
      cv: ["backend"],
      text: {
        en: "MSS VPN — private WireGuard VPN: Flutter apps for Android and Windows, a .NET 10 Windows service with kill switch and split tunnelling, and a Linux server with backups; 150 tests.",
        ar: "MSS VPN — شبكة خاصة على WireGuard: تطبيقا Flutter لأندرويد وويندوز، وخدمة ويندوز بـ .NET 10 مع قفل أمان وتقسيم للاتصال، وخادم Linux مع نسخ احتياطي؛ 150 اختباراً.",
      },
    },
    bullets: [
      { cv: [], text: { en: "One Flutter app for Android and Windows, in Arabic and English. New devices join by scanning a code from a device that is already an admin.", ar: "تطبيق Flutter واحد لأندرويد وويندوز بالعربية والإنجليزية. وتنضم الأجهزة الجديدة بمسح رمز من جهاز مدير." } },
      { cv: [], text: { en: "On Windows a .NET 10 service owns the tunnel and the kill switch, so the app itself needs no admin rights after setup.", ar: "على ويندوز تتولى خدمة .NET 10 النفق وقفل الأمان، فلا يحتاج التطبيق نفسه إلى صلاحيات المسؤول بعد التثبيت." } },
      { cv: [], text: { en: "The server is set up by scripts: firewall, ad and tracker shield, forwarded ports, backup and restore.", ar: "يُجهَّز الخادم بسكربتات: الجدار الناري، ودرع الإعلانات والتتبّع، وتمرير المنافذ، والنسخ الاحتياطي والاستعادة." } },
    ],
  },
  {
    slug: "aspu-it-bot",
    live: "https://t.me/MSS_ASPUIT_bot",
    categories: ["apps"],
    privateSource: true,
    name: { en: "ASPU IT Bot", ar: "بوت ASPU IT" },
    tagline: {
      en: "A Telegram bot that runs a department's lectures, timetable, exams and announcements",
      ar: "بوت تيليغرام يدير محاضرات القسم وبرنامجه وامتحاناته وإعلاناته",
    },
    period: "2026",
    stack: ["Python", "aiogram 3", "SQLAlchemy (async)", "APScheduler", "Google Drive API", "Docker", "pytest"],
    metrics: [
      { value: "277", label: { en: "automated tests", ar: "اختباراً آلياً" }, note: { en: "Test functions in the repository.", ar: "عدد دوال الاختبار في المستودع." } },
    ],
    images: [
      { src: "/work/aspu-it-bot/latest.webp", frame: "plain", alt: { en: "Latest uploads: lectures synced from Google Drive, with paging", ar: "آخر الإضافات: محاضرات متزامنة من Google Drive مقسّمة على صفحات" } },
      { src: "/work/aspu-it-bot/subjects.webp", frame: "plain", alt: { en: "Pick a year, choose your subjects, check upcoming exams", ar: "اختيار السنة الدراسية والمواد ومتابعة الامتحانات القادمة" } },
      { src: "/work/aspu-it-bot/admin.webp", frame: "plain", alt: { en: "Admin panel: join requests, contributions, exams, broadcast, Drive sync, backup", ar: "لوحة الإدارة: طلبات الانضمام والمساهمات والامتحانات والإذاعة ومزامنة Drive والنسخ الاحتياطي" } },
    ],
    cvOrder: {},
    cvOneLine: {
      cv: ["ai", "backend"],
      text: {
        en: "ASPU IT Bot — async Telegram bot (aiogram 3, SQLAlchemy) for IT students: lectures synced from Google Drive, timetable, exam reminders, staff roles, PDF security checks and daily backups; 277 tests.",
        ar: "بوت ASPU IT — بوت تيليغرام غير متزامن (aiogram 3 وSQLAlchemy) لطلاب المعلوماتية: محاضرات متزامنة من Google Drive، والبرنامج، وتذكير بالامتحانات، وأدوار للكادر، وفحص أمني لملفات PDF، ونسخ احتياطي يومي؛ 277 اختباراً.",
      },
    },
    bullets: [
      {
        cv: [],
        text: {
          en: "Students register with their university number, follow their subjects, and get lectures synced from Google Drive inside Telegram, with a search that ignores hamza and diacritics.",
          ar: "يسجّل الطالب برقمه الجامعي ويتابع موادّه، وتصله المحاضرات المتزامنة من Google Drive داخل تيليغرام، مع بحث يتجاهل الهمزات والتشكيل.",
        },
      },
      {
        cv: [],
        text: {
          en: "Timetable with rooms and cancellations, the academic calendar, exam reminders the evening before, and course groups.",
          ar: "برنامج الدوام بالقاعات والإلغاءات، والتقويم الأكاديمي، وتذكير بالامتحان في المساء السابق، ومجموعات المواد.",
        },
      },
      {
        cv: [],
        text: {
          en: "Roles for admins and teachers, assignments, files contributed by students after a PDF security check, and daily backups.",
          ar: "أدوار للإدارة والمدرّسين، ووظائف، وملفات يساهم بها الطلاب بعد فحص أمني لملف PDF، ونسخ احتياطي يومي.",
        },
      },
    ],
  },
  {
    slug: "samman-os",
    categories: ["apps", "3d"],
    live: "https://os.mohammedsamman.com",
    name: { en: "Samman OS", ar: "Samman OS" },
    tagline: {
      en: "This portfolio as a retro computer on a desk, with its own small operating system",
      ar: "هذا المعرض نفسه على هيئة حاسوب قديم فوق مكتب، بنظام تشغيل صغير خاص به",
    },
    period: "2026",
    role: { en: "Own project: 3D scene, desktop and apps", ar: "مشروع خاص: المشهد ثلاثي الأبعاد وسطح المكتب والتطبيقات" },
    stack: ["React 19", "TypeScript", "Vite", "React Three Fiber", "zustand", "Vercel Functions"],
    metrics: [
      { value: "9", label: { en: "apps on the desktop", ar: "تطبيقات على سطح المكتب" }, note: { en: "About, Experience, Projects, Skills, Contact, Mail, Resume, Terminal and Solitaire.", ar: "نبذة، الخبرة، المشاريع، المهارات، التواصل، البريد، السيرة، الطرفية وسوليتير." } },
      { value: "2", label: { en: "languages, with real RTL", ar: "لغتان مع دعم RTL كامل" } },
    ],
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("computer-portfolio") }],
    images: [
      { src: "/work/samman-os/room.en.webp", srcAr: "/work/samman-os/room.ar.webp", frame: "plain", alt: { en: "The room: a desk, a lamp and a computer you can sit at", ar: "الغرفة: مكتب ومصباح وحاسوب تستطيع الجلوس أمامه" } },
      { src: "/work/samman-os/seated.en.webp", srcAr: "/work/samman-os/seated.ar.webp", frame: "plain", alt: { en: "Sitting at the screen", ar: "الجلوس أمام الشاشة" } },
      { src: "/work/samman-os/projects.en.webp", srcAr: "/work/samman-os/projects.ar.webp", frame: "plain", alt: { en: "The projects as files in folders", ar: "المشاريع كملفات في مجلدات" } },
      { src: "/work/samman-os/project.en.webp", srcAr: "/work/samman-os/project.ar.webp", frame: "plain", alt: { en: "A project in its own window", ar: "مشروع في نافذته" } },
      { src: "/work/samman-os/phone.webp", frame: "phone", alt: { en: "On a phone the system fills the screen", ar: "على الهاتف يملأ النظام الشاشة" } },
    ],
    cvOrder: {},
    bullets: [
      { cv: [], text: { en: "A 3D desk in React Three Fiber whose screen runs real windows: drag, resize, minimise, a start menu, a terminal and a game of solitaire.", ar: "مكتب ثلاثي الأبعاد بـ React Three Fiber وشاشته تشغّل نوافذ حقيقية: سحب وتغيير حجم وتصغير، وقائمة ابدأ، وطرفية، ولعبة سوليتير." } },
      { cv: [], text: { en: "Reads the same content files as the main portfolio, so a project is written once and appears in both.", ar: "يقرأ ملفات المحتوى نفسها التي يقرأها المعرض الرئيسي، فيُكتب المشروع مرة واحدة ويظهر في الاثنين." } },
      { cv: [], text: { en: "A plain HTML version in both languages is generated at build time for search engines and for anyone in a hurry.", ar: "تُولَّد عند البناء نسخة HTML بسيطة باللغتين لمحرّكات البحث ولمن هو على عجلة." } },
    ],
  },
  {
    slug: "telecom-churn",
    categories: ["apps"],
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
    links: [{ label: { en: "GitHub", ar: "GitHub" }, href: gh("telecom-churn-prediction") }],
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
    slug: "dscc-dis",
    categories: ["apps"],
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
];
