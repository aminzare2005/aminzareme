import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Footer from "@/Components/footer";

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
  title: "Amin Zare (@cwpslxck)",
  description: "Digital Creator & Technical Product Manager",
  authors: [{ name: "Amin Zare" }],
  creator: "Amin Zare",
  publisher: "Amin Zare",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  metadataBase: new URL("https://aminzare.me"),
  alternates: {
    canonical: "/",
  },
  // og:image & twitter:image come from app/opengraph-image.tsx + app/twitter-image.tsx
  openGraph: {
    title: "Amin Zare (@cwpslxck)",
    description: "Digital Creator & Technical Product Manager",
    url: "https://aminzare.me",
    siteName: "Amin Zare Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "aminzare.me",
    description: "Digital Creator & Technical Product Manager",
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

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Amin Zare Portfolio",
      url: "https://aminzare.me",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      name: "Amin Zare",
      url: "https://aminzare.me",
      image: "https://aminzare.me/assets/avatar.webp",
      jobTitle: "Technical Product Manager",
      sameAs: [
        "https://github.com/aminzare2005",
        "https://linkedin.com/in/aminzare2005",
        "https://x.com/aminzarex",
        "https://instagram.com/aminzarex",
        "https://youtube.com/@aminzarex",
      ],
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
            __html: JSON.stringify(personSchema),
          }}
        />
      </head>
      <body className="antialiased w-full bg-paper text-ink">
        <main className="mx-auto w-full max-w-3xl px-5 pt-10 pb-36 md:px-6 md:pt-16">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
