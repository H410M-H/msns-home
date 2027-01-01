import { type Metadata } from "next";
import TermsClient from "./terms-client";

export const metadata: Metadata = {
  title: "Institutional Terms of Service & Code of Conduct",
  description:
    "Review institutional terms of service, campus enrollment policies, student code of conduct, and educational governance guidelines at M. S. Naz High School.",
  alternates: {
    canonical: "https://msns.edu.pk/terms-of-service",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Institutional Terms of Service & Code of Conduct",
    description:
      "Review institutional terms of service, campus enrollment policies, student code of conduct, and educational governance guidelines at M. S. Naz High School.",
    url: "https://msns.edu.pk/terms-of-service",
    siteName: "M. S. Naz High School®",
    type: "website",
    images: [
      {
        url: "/icon.jpg",
        width: 1200,
        height: 630,
        alt: "M.S. Naz High School® Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Institutional Terms of Service & Code of Conduct",
    description:
      "Review institutional terms of service, campus enrollment policies, student code of conduct, and educational governance guidelines at M. S. Naz High School.",
    images: ["/icon.jpg"],
  },
};

export default function Terms() {
  return <TermsClient />;
}
