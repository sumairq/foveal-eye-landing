import type { Service } from "@/content/services/_types";
import { ServiceHero } from "./ServiceHero";
import { ServiceIntro } from "./ServiceIntro";
import { ServiceConcerns } from "./ServiceConcerns";
import { ServiceProcess } from "./ServiceProcess";
import { ServiceBenefits } from "./ServiceBenefits";
import { ServiceExpectations } from "./ServiceExpectations";
import { ServiceFAQs } from "./ServiceFAQs";
import { RelatedServices } from "./RelatedServices";
import { CtaBand } from "@/components/home/CtaBand";

export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <ServiceHero service={service} />
      <ServiceIntro service={service} />
      <ServiceConcerns service={service} />
      <ServiceProcess service={service} />
      <ServiceBenefits service={service} />
      <ServiceExpectations service={service} />
      <ServiceFAQs service={service} />
      <RelatedServices service={service} />
      <CtaBand />
    </>
  );
}
