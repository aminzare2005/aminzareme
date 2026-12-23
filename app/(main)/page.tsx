import type { Metadata } from "next";
import Hero from "@/Components/sections/hero";
import Work from "@/Components/sections/work";
import Projects from "@/Components/sections/projects";
import Timeline from "@/Components/sections/timeline";
import FAQ, { FAQ_ITEMS } from "@/Components/sections/faq";
import Connect from "@/Components/sections/connect";
import { BRAND_HANDLE, BRAND_NAME, SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: `${BRAND_NAME} (${BRAND_HANDLE}) — Digital Creator & Technical Product Manager`,
      description:
        "Official portfolio and product engineering hub of Amin Zare (aminzare), Co-Founder of HQ4 and builder of Selka, Vlonefarsi, and Webha.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageSchema),
        }}
      />
      <Hero />
      <Work />
      <Projects />
      <Timeline />
      <FAQ />
      <Connect />
    </>
  );
}
