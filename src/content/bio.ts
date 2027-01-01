import type { L } from "./types";

/**
 * The page /[lang]/about. Written in the third person, in whole sentences that stand alone,
 * because search engines and AI assistants quote it as the answer to "who is …?".
 * Facts only, each one also shown elsewhere on the site.
 */
export const bio = {
  title: { en: "Who is Mohammed Samman?", ar: "من هو محمد سمان؟" },
  description: {
    en: "Mohammed Samman (Mohammed Saleh Samman) is an AI and backend engineer in Damascus, Syria, the developer of MSS Airlines and the MSS Developer Suite. Instagram: @mohammedsamman_",
    ar: "محمد سمان (محمد صالح سمّان) مهندس ذكاء اصطناعي وأنظمة خلفية في دمشق، سوريا، ومطوّر MSS Airlines وحزمة MSS للمطوّرين. حسابه على إنستغرام: \u200E@mohammedsamman_\u200E",
  },
  lead: {
    en: "Mohammed Saleh Samman, also known as Mohammed Samman, is an AI and backend engineer in Damascus, Syria. Recent work includes Belle Biens, a commerce platform for a client, MSS Airlines, a booking platform for an invented airline, and six free Windows apps for developers.",
    ar: "محمد صالح سمّان، ويُعرف باسم محمد سمان، مهندس ذكاء اصطناعي وأنظمة خلفية في دمشق، سوريا. من أعماله منصة التجارة Belle Biens لعميل، ومنصة الحجز MSS Airlines لشركة طيران متخيّلة، وستة تطبيقات ويندوز مجانية للمطوّرين.",
  },
  facts: {
    name: { en: "Full name", ar: "الاسم الكامل" },
    role: { en: "Work", ar: "العمل" },
    place: { en: "Based in", ar: "المكان" },
    study: { en: "Degree", ar: "الشهادة" },
  },
  built: {
    q: { en: "What has Mohammed Samman built?", ar: "ما أبرز أعمال محمد سمان؟" },
    projects: ["belle-biens", "mss-airlines", "mss-suite", "aspu-insight", "momentum-signal-system", "gt3rs", "al-mawwar"],
    all: { en: "All projects", ar: "كل المشاريع" },
  },
  answers: [
    {
      q: { en: "What does Mohammed Samman specialise in?", ar: "ما اختصاص محمد سمان؟" },
      a: {
        en: "Backend systems and the AI services that run on them: API design, data integrity, asynchronous processing and security. The usual tools are Python with Django, TypeScript with NestJS, C# with .NET, and PostgreSQL.",
        ar: "الأنظمة الخلفية وخدمات الذكاء الاصطناعي التي تعمل عليها: تصميم الواجهات البرمجية، وسلامة البيانات، والمعالجة غير المتزامنة، والأمان. وأدواته المعتادة Python مع Django، وTypeScript مع NestJS، وC# مع .NET، وPostgreSQL.",
      },
    },
    {
      q: { en: "Where did Mohammed Samman study?", ar: "أين درس محمد سمان؟" },
      a: {
        en: "Information Engineering, majoring in Artificial Intelligence, at Alsham Private University (ASPU) in Damascus, graduating in August 2026. The graduation project, ASPU Insight, is a research submission and peer review platform built by a team and adopted by the university. Mohammed built a large part of its backend and three of its AI services.",
        ar: "درس هندسة المعلوماتية باختصاص الذكاء الاصطناعي في جامعة الشام الخاصة (ASPU) في دمشق، وتخرّج في آب 2026. ومشروع تخرّجه ASPU Insight منصة لتقديم الأبحاث وتحكيمها بناها فريق واعتمدتها الجامعة، وبنى فيها محمد جزءاً كبيراً من النظام الخلفي وثلاثاً من خدمات الذكاء الاصطناعي.",
      },
    },
    {
      q: { en: "What does MSS stand for?", ar: "ماذا تعني MSS؟" },
      a: {
        en: "MSS are the initials of Mohammed Saleh Samman, and the name on the projects Mohammed releases independently, such as MSS Hub, MSS Airlines and MSS VPN.",
        ar: "MSS هي الأحرف الأولى من Mohammed Saleh Samman، وهي الاسم الذي يحمله ما ينشره محمد من مشاريع خاصة، مثل MSS Hub وMSS Airlines وMSS VPN.",
      },
    },
  ],
  accounts: {
    q: { en: "What is Mohammed Samman's Instagram account?", ar: "ما حساب محمد سمان على إنستغرام؟" },
    a: {
      en: "On Instagram it is @mohammedsamman_, and on GitHub mohammedsalehsamman. The official website is mohammedsamman.com.",
      ar: "حسابه على إنستغرام (Instagram) هو @mohammedsamman_، وعلى GitHub هو mohammedsalehsamman. وموقعه الرسمي mohammedsamman.com.",
    },
  },
  contact: {
    q: { en: "How can I reach Mohammed Samman?", ar: "كيف أتواصل مع محمد سمان؟" },
    a: {
      en: "By email, for AI and backend roles or for a system that needs to be built.",
      ar: "عبر البريد الإلكتروني، لوظائف الذكاء الاصطناعي والأنظمة الخلفية أو لبناء نظام تحتاجه.",
    },
  },
} satisfies Record<string, L | object>;
