import type { CaseStudy } from "./types";

/** Long-form content for /[lang]/work/[slug]. Facts verified against each repo. */
export const caseStudies: Record<string, CaseStudy> = {
  "belle-biens": {
    problem: {
      en: "A Damascus shop selling flowers, cakes and coffee wanted customers to design bouquets visually and order for delivery or pickup — in a market where push notifications are unreliable, Google Maps is unavailable and payment is cash on delivery or Sham Cash.",
      ar: "أراد متجر في دمشق يبيع الورد والكيك والقهوة أن يصمّم زبائنه باقاتهم بصرياً ويطلبوها للتوصيل أو الاستلام — في سوق لا يمكن فيه الاعتماد على الإشعارات الفورية، ولا تتوفر فيه خرائط Google، والدفع نقدي عند الاستلام أو عبر شام كاش.",
    },
    flow: [
      { label: { en: "Flutter app", ar: "تطبيق Flutter" }, detail: { en: "Bouquet designer with instant estimates, RTL-first, 31 screens", ar: "مصمّم باقات مع تقدير فوري للسعر، يدعم RTL أولاً، 31 شاشة" } },
      { label: { en: "OpenAPI contract", ar: "عقد OpenAPI" }, detail: { en: "Generates the Dart client and dashboard types; CI fails on drift", ar: "يولّد عميل Dart وأنواع لوحة التحكم؛ ويفشل CI عند أي اختلاف" } },
      { label: { en: "NestJS API", ar: "واجهة NestJS" }, detail: { en: "14 modules, 125 operations, pricing authority, 2FA", ar: "14 وحدة، 125 عملية، مرجع التسعير، تحقق ثنائي" } },
      { label: { en: "PostgreSQL + Prisma", ar: "PostgreSQL مع Prisma" }, detail: { en: "36 tables; stock and delivery slots locked inside order transactions", ar: "36 جدولاً؛ المخزون ومواعيد التوصيل تُقفل داخل معاملة الطلب" } },
      { label: { en: "Next.js dashboard", ar: "لوحة Next.js" }, detail: { en: "Token-holding server layer, live order stream over SSE", ar: "طبقة خادم تحتفظ بالرموز، وبث مباشر للطلبات عبر SSE" } },
    ],
    decisions: [
      {
        title: { en: "The server owns every price", ar: "الخادم يملك كل سعر" },
        body: {
          en: "The app shows an instant estimate using the same rules, then the server's quote replaces it 400 ms after the last change. The client never sends a price, so there is no price in the request to tamper with, and estimates still feel instant.",
          ar: "يعرض التطبيق تقديراً فورياً بالقواعد نفسها، ثم يستبدله عرض الخادم بعد 400ms من آخر تعديل. لا يرسل التطبيق أي سعر، فلا يوجد في الطلب سعر يمكن التلاعب به، ويبقى الإحساس فورياً.",
        },
      },
      {
        title: { en: "One layout algorithm, two languages", ar: "خوارزمية تنسيق واحدة بلغتين" },
        body: {
          en: "The bouquet layout is a whole-number algorithm implemented in both TypeScript and Dart, and both must pass the same JSON test vectors — so the preview a customer sees is exactly what staff assemble.",
          ar: "تنسيق الباقة خوارزمية بأعداد صحيحة منفّذة بـ TypeScript وDart معاً، ويجب أن يجتاز التنفيذان متجهات اختبار JSON نفسها — فما يراه الزبون في المعاينة هو تماماً ما يجهّزه الموظفون.",
        },
      },
      {
        title: { en: "Built for local conditions", ar: "مبني لظروف السوق المحلي" },
        body: {
          en: "Maps without Google, bundled fonts, order tracking that polls every minute instead of trusting push, Arabic search normalisation, and a choice between Arabic and Western digits.",
          ar: "خرائط بدون Google، وخطوط مضمّنة في التطبيق، وتتبّع للطلب يتحقق كل دقيقة بدل الاعتماد على الإشعارات، وتطبيع للبحث العربي، وخيار بين الأرقام العربية والغربية.",
        },
      },
    ],
  },
  "mss-airlines": {
    problem: {
      en: "Airline booking looks simple until two people want the last seat in the same second, a payment answers twice, or a passenger changes a trip that is already ticketed. I invented an airline to build that hard part properly, and gave it a website worth flying on.",
      ar: "يبدو حجز الطيران بسيطاً إلى أن يطلب شخصان المقعد الأخير في الثانية نفسها، أو يصل ردّ الدفع مرتين، أو يغيّر مسافر رحلة صدرت تذكرتها. اخترعت شركة طيران لأبني هذا الجزء الصعب كما يجب، وأعطيتها موقعاً يستحق السفر.",
    },
    flow: [
      { label: { en: "Website", ar: "الموقع" }, detail: { en: "Next.js 16 in Arabic and English: departure film, 3D cabin, globe and the sale", ar: "Next.js 16 بالعربية والإنجليزية: فيلم الإقلاع والمقصورة ثلاثية الأبعاد والكرة الأرضية والبيع" } },
      { label: { en: "The door", ar: "البوابة" }, detail: { en: "Caddy and django-ninja: the only code that knows HTTP", ar: "Caddy وdjango-ninja: الشيفرة الوحيدة التي تعرف HTTP" } },
      { label: { en: "Offers and orders", ar: "العروض والطلبات" }, detail: { en: "Fares, one offer per trip, and the way from a held seat to a ticket", ar: "الأسعار، وعرض واحد لكل رحلة، والطريق من المقعد المحجوز إلى التذكرة" } },
      { label: { en: "PostgreSQL 17", ar: "PostgreSQL 17" }, detail: { en: "Seats, money and history change inside transactions", ar: "المقاعد والمال والسجل تتغيّر داخل معاملات" } },
      { label: { en: "Workers", ar: "عمّال الخلفية" }, detail: { en: "Celery on Valkey for mails, receipts, timers and expired holds", ar: "Celery مع Valkey للبريد والإيصالات والمؤقتات والحجوزات المنتهية" } },
      { label: { en: "Simulated payment", ar: "دفع محاكى" }, detail: { en: "A demo provider with its own page and messages; no field asks for a card", ar: "مزوّد تجريبي بصفحته ورسائله؛ ولا حقل يطلب بطاقة" } },
    ],
    decisions: [
      {
        title: { en: "The last seat is sold once", ar: "المقعد الأخير يُباع مرة واحدة" },
        body: {
          en: "Inventory is counted in the database, not in the page. In the test, 200 buyers ask for the last seat at the same moment: one gets an order, 199 get a clear answer, and the books still add up.",
          ar: "يُحسب المخزون في قاعدة البيانات لا في الصفحة. في الاختبار يطلب 200 مشترٍ المقعد الأخير في اللحظة نفسها: واحد يحصل على طلب، و199 على جواب واضح، وتبقى الحسابات مضبوطة.",
        },
      },
      {
        title: { en: "One seat file for everything", ar: "ملف مقاعد واحد لكل شيء" },
        body: {
          en: "484 seats are described once. Blender builds the cabin from that file, and the 3D view, the 2D map, the server and the tests read it too, so the seat you click is the seat that is sold.",
          ar: "وُصفت 484 مقعداً مرة واحدة. يبني Blender المقصورة من هذا الملف، ويقرؤه العرض ثلاثي الأبعاد والمخطط المسطّح والخادم والاختبارات، فالمقعد الذي تنقره هو الذي يُباع.",
        },
      },
      {
        title: { en: "3D is optional", ar: "البعد الثالث اختياري" },
        body: {
          en: "The whole sale works by keyboard, by touch and without WebGL, in both languages. 395 browser tests on nine kinds of screen keep it that way.",
          ar: "يعمل البيع كاملاً بلوحة المفاتيح وباللمس وبلا WebGL وباللغتين. ويحافظ على ذلك 395 اختبار متصفح على تسعة أنواع من الشاشات.",
        },
      },
    ],
  },
  "mss-suite": {
    problem: {
      en: "Small things eat a developer's day: a sentence typed in the wrong layout, a project that will not start, a slow request, an index nobody dares to add, a page that broke on phones. The tools for them are often cloud services, in English only, or ask you to trust a score.",
      ar: "تأكل الأشياء الصغيرة يوم المطوّر: جملة كُتبت بلغة خاطئة، ومشروع لا يعمل، وطلب بطيء، وفهرس لا يجرؤ أحد على إضافته، وصفحة تعطّلت على الهاتف. وأدواتها غالباً خدمات سحابية، أو بالإنجليزية فقط، أو تطلب منك أن تثق بدرجة.",
    },
    flow: [
      { label: { en: "KeyFlow", ar: "KeyFlow" }, detail: { en: "Write: fixes the wrong keyboard layout in place", ar: "اكتب: يصحّح لغة لوحة المفاتيح في مكانها" } },
      { label: { en: "DevDock", ar: "DevDock" }, detail: { en: "Launch: explains why a project will not start, then starts it", ar: "شغّل: يوضّح لماذا لا يعمل المشروع ثم يشغّله" } },
      { label: { en: "TraceLab", ar: "TraceLab" }, detail: { en: "Follow: shows the step that made a request slow", ar: "تتبّع: يبيّن الخطوة التي أبطأت الطلب" } },
      { label: { en: "DataLens", ar: "DataLens" }, detail: { en: "Prove: measures an index in a lab before the real database", ar: "أثبت: يقيس الفهرس في مختبر قبل قاعدة البيانات الحقيقية" } },
      { label: { en: "WebAudit", ar: "WebAudit" }, detail: { en: "Check: compares every page with the design you approved", ar: "افحص: يقارن كل صفحة بالتصميم الذي اعتمدته" } },
      { label: { en: "RepoLens", ar: "RepoLens" }, detail: { en: "Understand: shows what a change could reach", ar: "افهم: يوضّح إلى أين قد يصل التغيير" } },
    ],
    decisions: [
      {
        title: { en: "Your computer is the server", ar: "جهازك هو الخادم" },
        body: {
          en: "No account and no cloud. Data stays in local files, passwords go to Windows Credential Manager, and every product page says exactly when its app uses the network.",
          ar: "لا حساب ولا سحابة. تبقى البيانات في ملفات محلية، وكلمات المرور في Windows Credential Manager، وتذكر صفحة كل منتج متى يستخدم الشبكة بالضبط.",
        },
      },
      {
        title: { en: "Evidence before advice", ar: "الدليل قبل النصيحة" },
        body: {
          en: "A finding opens the file, span, plan or screenshot it is based on. Fixed rules decide, not a language model, and what could not be checked is called unknown.",
          ar: "تفتح كل نتيجة الملف أو المقطع أو الخطة أو اللقطة التي بُنيت عليها. والقرار لقواعد ثابتة لا لنموذج لغوي، وما تعذّر فحصه يُسمّى «غير معروف».",
        },
      },
      {
        title: { en: "Nothing runs without a yes", ar: "لا شيء يعمل دون موافقة" },
        body: {
          en: "DevDock shows a command before it runs, and the approval belongs to that exact command. Repairs are previewed, backed up and reversible. DataLens creates an index only in its lab, after you confirm.",
          ar: "يعرض DevDock الأمر قبل تشغيله، والموافقة مرتبطة بالأمر نفسه. وتُعايَن الإصلاحات وتُنسخ احتياطياً ويمكن التراجع عنها. ولا ينشئ DataLens فهرساً إلا في مختبره وبعد موافقتك.",
        },
      },
    ],
  },
  "aspu-insight": {
    problem: {
      en: "A university research office receives papers in Arabic and English, checks them, and passes them through editors, committees and reviewers. Done by mail and by hand, this is slow and hard to follow. I worked on the backend and on three of the AI services.",
      ar: "يستقبل مكتب البحث العلمي في الجامعة أبحاثاً بالعربية والإنجليزية، ويفحصها، ويمرّرها عبر المحرّرين واللجان والمحكّمين. وحين يجري ذلك بالبريد واليد يصبح بطيئاً وصعب المتابعة. عملت على النظام الخلفي وعلى ثلاث من خدمات الذكاء الاصطناعي.",
    },
    flow: [
      { label: { en: "Accounts", ar: "الحسابات" }, detail: { en: "Registration, OTP, email verification and roles (my work)", ar: "التسجيل ورمز التحقق وتأكيد البريد والأدوار (من عملي)" } },
      { label: { en: "Submission", ar: "التقديم" }, detail: { en: "PDF and DOCX papers through a DRF API", ar: "أبحاث PDF وDOCX عبر واجهة DRF" } },
      { label: { en: "AI checks", ar: "فحوص الذكاء الاصطناعي" }, detail: { en: "IEEE checker, claim-to-evidence and metadata quality (my work); plagiarism and reviewer recommendation (teammate)", ar: "مدقّق IEEE والادعاءات والأدلة وجودة البيانات الوصفية (من عملي)؛ وكشف الانتحال وتوصية المحكّمين (عمل الفريق)" } },
      { label: { en: "Review workflow", ar: "مسار التحكيم" }, detail: { en: "Editor and assistant editor (my work) with committees and reviewers", ar: "المحرّر والمحرّر المساعد (من عملي) مع اللجان والمحكّمين" } },
      { label: { en: "Notifications", ar: "الإشعارات" }, detail: { en: "In the app, by email, WebSocket and push, with preferences (my work)", ar: "داخل التطبيق وبالبريد وWebSocket وPush مع تفضيلات (من عملي)" } },
    ],
    decisions: [
      {
        title: { en: "An IEEE checker that reads the paper", ar: "مدقّق IEEE يقرأ البحث نفسه" },
        body: {
          en: "It parses PDF and DOCX files, matches every citation in the text to its reference, checks sections and format, and looks up DOIs in Crossref. The reviewer gets a list of what to fix.",
          ar: "يحلّل ملفات PDF وDOCX، ويطابق كل استشهاد في النص مع مرجعه، ويفحص الأقسام والتنسيق، ويبحث عن معرّفات DOI في Crossref. ويحصل المحكّم على قائمة بما يجب إصلاحه.",
        },
      },
      {
        title: { en: "Claims linked to their evidence", ar: "ادعاءات مربوطة بأدلتها" },
        body: {
          en: "Existing models do the work: zero-shot classification separates claims from evidence, and sentence embeddings link each claim to the sentences that support it, in Arabic and English. I did not train a model for it.",
          ar: "تقوم بالعمل نماذج جاهزة: يفصل التصنيف دون تدريب مسبق (Zero-shot) الادعاءات عن الأدلة، وتربط التضمينات الدلالية كل ادعاء بالجمل التي تدعمه، بالعربية والإنجليزية. ولم أدرّب نموذجاً لهذا الغرض.",
        },
      },
      {
        title: { en: "A score you can explain", ar: "درجة يمكن شرحها" },
        body: {
          en: "Metadata quality is the sum of 10 weighted dimensions such as keywords, the structure of the abstract and author information. The author sees which one is missing instead of a single unexplained number.",
          ar: "جودة البيانات الوصفية مجموع 10 أبعاد موزونة مثل الكلمات المفتاحية وبنية الملخّص ومعلومات الباحث. ويرى الباحث ما ينقصه بدل رقم واحد بلا تفسير.",
        },
      },
    ],
  },
  "momentum-signal-system": {
    problem: {
      en: "Trading signals that look excellent in a backtest often fail live because of look-ahead leakage and unrealistic fills. The goal: a platform that runs strategies on real MetaTrader 5 accounts only after they survive an honest test.",
      ar: "إشارات التداول التي تبدو ممتازة في الاختبار الرجعي تفشل غالباً في السوق الحقيقي بسبب تسرّب بيانات المستقبل وافتراضات تنفيذ غير واقعية. الهدف: منصة لا تشغّل الاستراتيجيات على حسابات MetaTrader 5 حقيقية إلا بعد أن تجتاز اختباراً صادقاً.",
    },
    flow: [
      { label: { en: "Market data", ar: "بيانات السوق" }, detail: { en: "MT5 bars and CSVs aligned to the broker clock, DST-aware", ar: "شموع MT5 وملفات CSV مضبوطة على توقيت الوسيط مع التوقيت الصيفي" } },
      { label: { en: "Features", ar: "الميزات" }, detail: { en: "25 ATR-normalised, multi-timeframe features", ar: "25 ميزة مطبّعة بـ ATR ومتعددة الأطر الزمنية" } },
      { label: { en: "Setups + ML gate", ar: "الإشارات وبوابة التعلّم الآلي" }, detail: { en: "Rule-based setups filtered by an XGBoost meta-label model", ar: "إشارات قائمة على قواعد يرشّحها نموذج Meta-Label بـ XGBoost" } },
      { label: { en: "Risk manager", ar: "مدير المخاطر" }, detail: { en: "Same code in the backtester and live", ar: "الشيفرة نفسها في الاختبار الرجعي والتشغيل الحي" } },
      { label: { en: "Execution nodes", ar: "عُقد التنفيذ" }, detail: { en: "Celery workers per Windows MT5 terminal, Redis locks", ar: "عامل Celery لكل منصة MT5 على Windows مع أقفال Redis" } },
      { label: { en: "Dashboards", ar: "لوحات التحكم" }, detail: { en: "React user and admin apps, live trades over WebSockets", ar: "تطبيقا React للمستخدم والإدارة مع بث مباشر للصفقات" } },
    ],
    decisions: [
      {
        title: { en: "Meta-labeling, not price prediction", ar: "Meta-Labeling بدل التنبؤ بالسعر" },
        body: {
          en: "The model doesn't guess where price goes; it decides whether a rule-based setup is worth taking. It is trained with purged expanding walk-forward validation and an embargo, calibrated with isotonic regression, and its threshold is chosen on validation data only.",
          ar: "لا يخمّن النموذج اتجاه السعر، بل يقرّر إن كانت الإشارة تستحق الدخول. يُدرَّب بتحقق Walk-Forward توسّعي مع Purging وEmbargo، ويُعاير بـ Isotonic، ويُختار عتبته على بيانات التحقق فقط.",
        },
      },
      {
        title: { en: "A backtester with pessimistic rules", ar: "اختبار رجعي بقواعد متشائمة" },
        body: {
          en: "Fills happen at bid/ask on one-minute bars, the stop is assumed hit first when a bar touches both levels, spread follows an hour-of-week model, and slippage, commission and Monte Carlo drawdown are included. Look-ahead tests repeat every decision of 9 strategies with the future removed.",
          ar: "التنفيذ على Bid/Ask بشموع الدقيقة، ويُفترض ضرب وقف الخسارة أولاً عند لمس المستويين، والسبريد يتبع نموذجاً حسب ساعة الأسبوع، مع احتساب الانزلاق والعمولة والسحب بـ Monte Carlo. وتعيد اختبارات التسرّب كل قرار في 9 استراتيجيات بعد حذف المستقبل.",
        },
      },
      {
        title: { en: "Gates before real money", ar: "بوابات قبل المال الحقيقي" },
        body: {
          en: "Every model passes readiness stages and stays demo-only until out-of-sample results remain positive after costs. Model files are SHA-256-pinned and refused if their feature list differs from the live code. New strategy ideas are written down before they are measured.",
          ar: "يمرّ كل نموذج بمراحل جاهزية ويبقى على الحساب التجريبي حتى تبقى نتائجه خارج العينة إيجابية بعد التكاليف. ملفات النماذج مثبّتة ببصمة SHA-256 وتُرفض إذا اختلفت قائمة ميزاتها عن الشيفرة الحية. وتُكتب أفكار الاستراتيجيات الجديدة قبل قياسها.",
        },
      },
    ],
  },
  "telecom-churn": {
    problem: {
      en: "Telecom operators lose revenue when customers leave. The goal: flag at-risk customers early and explain what drives them away.",
      ar: "تخسر شركات الاتصالات إيراداتها حين يغادر العملاء. الهدف: رصد العملاء المعرّضين للمغادرة مبكراً وتفسير أسباب ذلك.",
    },
    flow: [
      { label: { en: "Data", ar: "البيانات" }, detail: { en: "7,043 customers, 26.5% churn rate", ar: "7,043 عميلاً بنسبة تسرّب 26.5%" } },
      { label: { en: "Preparation", ar: "التجهيز" }, detail: { en: "Cleaning, encoding, feature engineering, EDA", ar: "تنظيف وترميز وهندسة ميزات وتحليل استكشافي" } },
      { label: { en: "20 experiments", ar: "20 تجربة" }, detail: { en: "10 models, each with and without SMOTE", ar: "10 نماذج، كل منها مع SMOTE وبدونه" } },
      { label: { en: "Explain & segment", ar: "التفسير والتقسيم" }, detail: { en: "SHAP drivers and K-Means customer segments", ar: "عوامل SHAP وشرائح العملاء بـ K-Means" } },
    ],
    decisions: [
      {
        title: { en: "Optimise for recall", ar: "الأولوية للـ Recall" },
        body: {
          en: "Missing a churner costs more than a false alarm, so SVM + SMOTE (recall 0.79, ROC-AUC 0.82) was chosen over the model with the highest ROC-AUC.",
          ar: "تفويت عميل سيغادر أغلى من إنذار خاطئ، لذا اختير SVM مع SMOTE (Recall 0.79، ROC-AUC 0.82) بدل النموذج صاحب أعلى ROC-AUC.",
        },
      },
      {
        title: { en: "Show the trade-off", ar: "عرض المفاضلة بوضوح" },
        body: {
          en: "Logistic Regression without SMOTE reaches the best ROC-AUC (0.85) but catches far fewer churners; both results are reported side by side.",
          ar: "يصل Logistic Regression بدون SMOTE إلى أفضل ROC-AUC (0.85) لكنه يلتقط عدداً أقل بكثير من المغادرين؛ وتُعرض النتيجتان جنباً إلى جنب.",
        },
      },
      {
        title: { en: "Make it actionable", ar: "نتائج قابلة للتنفيذ" },
        body: {
          en: "Month-to-month contracts churn at 42.7% and customers in their first year at 47.7%; a high-risk segment churns at 47% versus 12% for the lowest-risk one.",
          ar: "تبلغ نسبة التسرّب 42.7% في العقود الشهرية و47.7% لدى العملاء في سنتهم الأولى؛ وشريحة عالية الخطورة تبلغ 47% مقابل 12% للشريحة الأقل خطورة.",
        },
      },
    ],
  },
  "al-mawwar": {
    problem: {
      en: "AL MAWWAR is the card game Syrian families play, and its rules lived only at the table. I wanted it online with the real rules, fair for four players who do not sit together, and useful for those who do.",
      ar: "الموّر لعبة الورق التي تلعبها العائلات السورية، وكانت قواعدها تعيش على الطاولة فقط. أردت نقلها إلى الإنترنت بقواعدها الحقيقية، عادلة لأربعة لاعبين لا يجلسون معاً، ومفيدة لمن يجلسون معاً.",
    },
    flow: [
      { label: { en: "Web and Android", ar: "الويب وأندرويد" }, detail: { en: "One React code base; Capacitor wraps it for Android", ar: "شيفرة React واحدة؛ ويغلّفها Capacitor لأندرويد" } },
      { label: { en: "Rules engine", ar: "محرك القواعد" }, detail: { en: "The same TypeScript rules offline, in the bots and on the server", ar: "قواعد TypeScript نفسها دون اتصال وفي اللاعب الآلي وعلى الخادم" } },
      { label: { en: "Edge Function", ar: "دالة Edge" }, detail: { en: "Validates every move and sends each player only what they may see", ar: "تتحقق من كل حركة وترسل لكل لاعب ما يحق له رؤيته فقط" } },
      { label: { en: "Postgres + Realtime", ar: "Postgres مع Realtime" }, detail: { en: "13 tables with row-level security; changes reach the table live", ar: "13 جدولاً مع أمان على مستوى الصفوف؛ وتصل التغييرات إلى الطاولة مباشرة" } },
      { label: { en: "Score ledger", ar: "دفتر الحسابات" }, detail: { en: "Scores for a real table, stored on the device first and synced later", ar: "نقاط الطاولة الحقيقية، تُحفظ على الجهاز أولاً وتُزامَن لاحقاً" } },
    ],
    decisions: [
      {
        title: { en: "Hidden cards stay on the server", ar: "الأوراق المخفية تبقى على الخادم" },
        body: {
          en: "Players send a move, and the server checks it against the rules. A test plays with four accounts, reads everything each browser receives and fails if one hidden card is in it.",
          ar: "يرسل اللاعب حركة ويتحقق الخادم منها وفق القواعد. ويلعب أحد الاختبارات بأربعة حسابات، ويقرأ كل ما يصل إلى كل متصفح، ويفشل إذا وجد فيه ورقة مخفية واحدة.",
        },
      },
      {
        title: { en: "Always someone to play with", ar: "دائماً يوجد من تلعب معه" },
        body: {
          en: "Bots at four levels, a solo mode that works without a connection, quick match, and private tables with a six-character code. If nobody joins a quick match within 15 seconds, bots can take the empty seats.",
          ar: "لاعبون آليون بأربعة مستويات، ولعب فردي يعمل دون اتصال، ومباراة سريعة، وطاولات خاصة برمز من ستة أحرف. وإذا لم ينضم أحد إلى المباراة السريعة خلال 15 ثانية، تستطيع البوتات ملء المقاعد.",
        },
      },
      {
        title: { en: "The notebook moved in", ar: "الدفتر انتقل إلى الداخل" },
        body: {
          en: "My older score keeper was a separate app. It is now part of the game: scores by player or team, standings and history, for friends who still deal real cards.",
          ar: "كان تطبيق تسجيل النقاط القديم منفصلاً، وصار الآن جزءاً من اللعبة: نقاط لكل لاعب أو فريق، وترتيب وسجل، للأصدقاء الذين ما زالوا يوزّعون ورقاً حقيقياً.",
        },
      },
    ],
  },
};
