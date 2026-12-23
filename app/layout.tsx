import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Footer from "@/Components/footer";
import { DisplayVersion } from "@/Components/displayVersion";
import {
  BRAND_HANDLE,
  BRAND_NAME,
  SAME_AS_URLS,
  SITE_URL,
} from "@/constants/site";

const bricolage = Bricolage_Grotesque({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const geistSans = Geist({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: `${BRAND_NAME} (${BRAND_HANDLE}) — Digital Creator & Technical Product Manager`,
  description:
    "Amin Zare (aminzare) is a digital creator, technical product manager, and frontend developer building AI-powered web products, e-commerce platforms, and creative communities.",
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  // og:image & twitter:image come from app/opengraph-image.tsx + app/twitter-image.tsx
  openGraph: {
    title: `${BRAND_NAME} (${BRAND_HANDLE}) — Digital Creator & Technical Product Manager`,
    description:
      "Amin Zare (aminzare) is a digital creator, technical product manager, and frontend developer building AI-powered web products, e-commerce platforms, and creative communities.",
    url: SITE_URL,
    siteName: `${BRAND_NAME} (${BRAND_HANDLE})`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} (${BRAND_HANDLE})`,
    description:
      "Amin Zare (aminzare) — Digital Creator, Technical Product Manager & Frontend Developer.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: `${BRAND_NAME} (${BRAND_HANDLE})`,
      alternateName: BRAND_HANDLE,
      url: SITE_URL,
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: `${BRAND_NAME} (${BRAND_HANDLE})`,
      url: SITE_URL,
      logo: `${SITE_URL}/assets/avatar.webp`,
      sameAs: [...SAME_AS_URLS],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: BRAND_NAME,
      alternateName: [BRAND_HANDLE, "cwpslxck", "aminzarex", "aminzare2005"],
      url: SITE_URL,
      image: `${SITE_URL}/assets/avatar.webp`,
      jobTitle: "Technical Product Manager & Digital Creator",
      worksFor: {
        "@type": "Organization",
        name: "HQ4",
      },
      sameAs: [...SAME_AS_URLS],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Estedad:wght@300;400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema),
          }}
        />
      </head>
      <body className="antialiased w-full bg-paper text-ink">
        <main className="mx-auto w-full max-w-3xl px-5 pt-10 pb-36 md:px-6 md:pt-16">
          {children}
        </main>
        <Footer version={<DisplayVersion />} />
        <Analytics />
      </body>
    </html>
  );
}
