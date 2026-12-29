export type Locale = "en" | "ar";
export const locales: Locale[] = ["en", "ar"];

export type Rating = { parameter: string; value: string };
export type Pin = { n: number; label: string; href: string; side: "left" | "right"; note?: string };

export type Section =
  | { kind: "prose"; heading: string; body: string[] }
  | { kind: "list"; heading: string; items: { title?: string; text: string }[] }
  | { kind: "table"; heading: string; columns: [string, string]; rows: [string, string][] };

export type CaseStudy = {
  slug: string;
  note: string; // "AN-01"
  title: string;
  oneLiner: string;
  role: string;
  period: string;
  keySpec: string; // shown in the applications table
  stack: string[];
  diagram: "myquery" | "offline" | "one-server" | "westminster" | "antreh";
  diagramCaption: string;
  sections: Section[];
  links?: { label: string; href: string }[];
  draft?: string; // shown as a notice when content is pending review
};

export type TimelineEntry = { period: string; title: string; detail: string };

export type Dictionary = {
  dir: "ltr" | "rtl";
  meta: { title: string; description: string };
  header: {
    part: string;
    descriptor: string;
    revision: string;
    nav: { work: string; log: string; arch: string; quick: string; full: string; langSwitch: string; langHref: string };
  };
  home: {
    headline: string;
    lede: string;
    featuresTitle: string;
    features: string[];
    ratingsTitle: string;
    ratingsColumns: [string, string];
    ratings: Rating[];
    primaryCta: string;
    cvCta: string;
    pinsTitle: string;
    pinsCaption: string;
    pins: Pin[];
    applicationsTitle: string;
    applicationsColumns: [string, string, string];
    vendogramRow: { name: string; spec: string; status: string; href: string };
    historyTitle: string;
    history: TimelineEntry[];
    sideProjectsTitle: string;
    sideProjects: { name: string; text: string; href?: string }[];
  };
  quick: {
    title: string;
    intro: string;
    bullets: string[];
    cvLabel: string;
    emailLabel: string;
    backLabel: string;
  };
  study: {
    back: string;
    roleLabel: string;
    periodLabel: string;
    stackLabel: string;
    figureLabel: string;
    next: string;
  };
  log: {
    title: string;
    intro: string;
    deploysTitle: string;
    commitsTitle: string;
    columns: { when: string; env: string; commit: string; state: string; message: string };
    live: string;
    unavailable: string;
    source: string;
  };
  arch: {
    title: string;
    intro: string;
    figureTitle: string;
    figureCaption: string;
    routesTitle: string;
    routeColumns: { path: string; kind: string; rendering: string };
    kinds: { page: string; handler: string; static: string; dynamic: string };
    depsTitle: string;
    rewritesTitle: string;
    generated: string;
  };
  footer: {
    contactTitle: string;
    copyEmail: string;
    copied: string;
    cvFormats: string;
    status: { deployed: string; from: string; servedBy: string; loading: string; local: string; source: string };
    rights: string;
  };
  cases: CaseStudy[];
};

export const contact = {
  email: "amrmohamed2766@gmail.com",
  github: "https://github.com/AmrMohamed27",
  linkedin: "https://www.linkedin.com/in/amrmohamed27",
  site: "https://amr-mohamed27.vercel.app",
};
