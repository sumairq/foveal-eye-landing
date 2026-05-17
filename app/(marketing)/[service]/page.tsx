import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getService,
  generateServiceStaticParams,
} from "@/content/services";
import { ServicePage } from "@/components/service/ServicePage";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/schema/JsonLd";
import {
  medicalProcedureSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "@/lib/schema";
import { getFAQs } from "@/content/faqs";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return generateServiceStaticParams();
}

export async function generateMetadata(
  { params }: { params: Promise<{ service: string }> }
): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.lede,
    path: `/${service.slug}`,
  });
}

export default async function ServiceRoute(
  { params }: { params: Promise<{ service: string }> }
) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const faqs = getFAQs(service.faqsKey);

  return (
    <>
      <ServicePage service={service} />
      <JsonLd
        data={[
          medicalProcedureSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/${service.slug}` },
          ]),
          faqPageSchema(faqs),
        ]}
      />
    </>
  );
}
