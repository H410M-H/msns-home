// src/app/layout.tsx

import "~/styles/globals.css";
import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";
import Script from "next/script";
import { Footer } from "~/components/blocks/nav/footer/footer";
import { Header } from "~/components/blocks/nav/Header";
import { FloatingWhatsApp } from "~/components/blocks/FloatingWhatsApp";
import { Toaster } from "~/components/ui/sonner";
import { MotionProvider } from "~/components/motion/MotionProvider";
import { GeoField } from "~/components/motion/GeoField";
import { MotionEnhancer } from "~/components/motion/MotionEnhancer";
import { SchoolSchema, LMSApplicationSchema } from "~/components/SEOSchema";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.msns.edu.pk"),
  title: {
    default: "M. S. Naz High School® | Premier School in Wazirabad & Ghakhar",
    template: "%s | M. S. Naz High School®",
  },
  icons: {
    icon: [
      {
        url: "/api/images/logos/Official_LOGO_grn_ic9ldd.png",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        sizes: "any",
      },
    ],
    shortcut: "/api/images/logos/Official_LOGO_grn_ic9ldd.png",
    apple: "/api/images/logos/Official_LOGO_grn_ic9ldd.png",
  },
  verification: {
    google: "UEssQjRtMsHt_ioT8H5RUA2Rnl0_9QEl0d8tL6JBi1E",
  },
  description:
    "M. S. Naz High School in Wazirabad & Ghakhar offers academic excellence with BISE Gujranwala matriculation, Oxford curriculum standards, modern science & AI labs.",
  keywords: [
    "M. S. Naz High School",
    "MSNS",
    "Best high school in Ghakhar Mandi",
    "Best high school in Wazirabad",
    "Top matric schools Gujranwala",
    "BISE Gujranwala affiliation code 112199",
    "Oxford curriculum school Punjab",
    "School with LMS Pakistan",
    "Matric science and computer science admission",
    "Smart school LMS Pakistan",
    "Class 9 and 10 textbooks PDF download",
    "Matric pairing schemes 2026",
  ],
  openGraph: {
    title: "M. S. Naz High School® | Premier School in Wazirabad & Ghakhar",
    description:
      "Discover academic excellence at M. S. Naz High School Wazirabad. Offering Oxford curriculum, BISE Gujranwala matric distinctions, modern science labs, and LMS.",
    url: "https://www.msns.edu.pk/",
    siteName: "M. S. Naz High School®",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/api/images/logos/Official_LOGO_grn_ic9ldd.png",
        width: 1200,
        height: 630,
        alt: "M. S. Naz High School® Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "M. S. Naz High School® | Premier School in Wazirabad & Ghakhar",
    description:
      "Discover academic excellence at M. S. Naz High School Wazirabad. Offering Oxford curriculum, BISE Gujranwala matric distinctions, modern science labs, and LMS.",
    images: ["/api/images/logos/Official_LOGO_grn_ic9ldd.png"],
  },
  appLinks: {
    web: {
      url: "https://lms.msns.edu.pk",
      should_fallback: true,
    },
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
  category: "Education",
  // No default canonical here: a layout-level canonical is inherited by every
  // page that doesn't set its own (including not-found) and points them all at
  // the home page. Each page sets its own canonical instead.
  alternates: {
    types: {
      "text/markdown": "https://www.msns.edu.pk/llms.txt",
    },
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <head>
        {/* Google Tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17684760807"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17684760807');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "we8pqjiu3j");
          `}
        </Script>
        <SchoolSchema />
        <LMSApplicationSchema />
        <link
          rel="alternate"
          type="text/markdown"
          href="/llms.txt"
          title="LLM Knowledge Base"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="Full LLM Knowledge Base"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <MotionProvider>
          <GeoField />
          <MotionEnhancer />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
        <FloatingWhatsApp />
        <Toaster />
      </body>
    </html>
  );
}
