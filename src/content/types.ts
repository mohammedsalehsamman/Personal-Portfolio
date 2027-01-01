export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

/** Which tailored CV a piece of content belongs to. */
export const cvVariants = ["ai", "backend"] as const;
export type CvVariant = (typeof cvVariants)[number];
export const isCvVariant = (v: string): v is CvVariant =>
  (cvVariants as readonly string[]).includes(v);

/** CV versions that are actually published (routes, PDFs, download links). */
export const publishedCvVariants = ["backend"] as const satisfies readonly CvVariant[];
export const isPublishedCv = (v: string): v is (typeof publishedCvVariants)[number] =>
  (publishedCvVariants as readonly string[]).includes(v);

export type L = { en: string; ar: string };

export type Bullet = {
  text: L;
  /** CV versions that include this bullet. */
  cv: CvVariant[];
};

/** `note` says how the number was measured. It is shown under the metrics of a work page. */
export type Metric = { value: string; label: L; note?: L };

/** `hrefAr` is for pages that exist once per language. */
export type Link = { label: L; href: string; hrefAr?: string };

export type Experience = {
  id: string;
  role: L;
  org: L;
  location?: L;
  period: L;
  bullets: Bullet[];
  links?: Link[];
  /** Order in each CV version (lower first). Omit to exclude. */
  cvOrder: Partial<Record<CvVariant, number>>;
};

/** `srcAr` is the same screen in Arabic, for apps that exist in both languages. */
/** `inset`: shown as a small card over the first picture in the home page chapter. */
export type ProjectImage = { src: string; srcAr?: string; alt: L; frame: "phone" | "browser" | "plain"; inset?: boolean };

/** A short silent loop. It plays only while it is on screen, and never with reduced motion. */
/** `ratio` is the width and height of the film, as CSS writes it: "1200/788". */
export type ProjectVideo = { src: string; poster: string; ratio: string; alt: L };

/** Groups of the work index. The first entry of `Project.categories` is the main one. */
export const categories = ["platforms", "tools", "3d", "clients", "apps"] as const;
export type Category = (typeof categories)[number];

export type CaseStudy = {
  problem: L;
  /** Architecture as an ordered flow of stages. */
  flow: { label: L; detail: L }[];
  decisions: { title: L; body: L }[];
};

export type Project = {
  slug: string;
  /** Graduation project gets its own CV section. */
  kind?: "graduation";
  /** One of the large chapters on the home page. */
  flagship?: boolean;
  categories: Category[];
  name: L;
  tagline: L;
  /** A shorter line for the CV, where the tagline would wrap. */
  cvTagline?: L;
  period: string;
  role?: L;
  stack: string[];
  bullets: Bullet[];
  metrics: Metric[];
  links?: Link[];
  /** Order in each CV version as a full entry (lower first). */
  cvOrder: Partial<Record<CvVariant, number>>;
  /** One-line entry under "Additional projects" in these versions. */
  cvOneLine?: { text: L; cv: CvVariant[] };
  /** Client work shown in the "client sites" chapter. */
  client?: boolean;
  live?: string;
  /** The code is not public, so the page says so instead of linking to a 404. */
  privateSource?: boolean;
  /** What a visitor should know before opening it: a concept, an invented company, a limited demo. */
  notice?: L;
  images?: ProjectImage[];
  video?: ProjectVideo;
};

export type SkillGroup = {
  title: L;
  items: string[];
  /** Slugs of the projects that prove this group best, strongest first. */
  proof: string[];
  cvOrder: Partial<Record<CvVariant, number>>;
};
