export type ServiceFAQKey =
  | "general"
  | "exams"
  | "lasik"
  | "cataract"
  | "glaucoma"
  | "dryEye"
  | "pediatric"
  | "retina"
  | "contactLens";

export interface ServiceConcern {
  title: string;
  body: string;
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  body: string;
}

export interface ServiceBenefit {
  label: string;
  body: string;
}

export interface ServiceExpectation {
  heading: string;
  body: string;
}

export interface ServiceMeta {
  duration: string;
  recovery: string;
  comfort: string;
  results: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Diagnostic" | "Surgical" | "Therapeutic" | "Specialty";
  lede: string;
  hero: {
    eyebrow: string;
    heading: string;
    headingItalic?: string;
    sub: string;
  };
  intro: {
    heading: string;
    body: string[];
  };
  meta: ServiceMeta;
  concerns: ServiceConcern[];
  process: ServiceProcessStep[];
  benefits: ServiceBenefit[];
  expectations: ServiceExpectation[];
  faqsKey: ServiceFAQKey;
  related: string[];
}
