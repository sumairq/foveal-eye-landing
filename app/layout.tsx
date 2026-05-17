import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/schema/JsonLd";
import {
  medicalBusinessSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { clinic } from "@/content/clinic";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  title: clinic.name,
  description: clinic.description,
  path: "/",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={openSans.variable}>
      <body className="grain antialiased">
        {children}
        <JsonLd
          data={[
            medicalBusinessSchema(),
            organizationSchema(),
            websiteSchema(),
          ]}
        />
      </body>
    </html>
  );
}
