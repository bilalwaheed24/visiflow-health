import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { LegalModalsProvider } from "@/components/shared/legal-modals-provider";
import {
  buildMedicalBusinessSchema,
  buildServiceSchemas,
  buildFaqSchema,
} from "@/lib/schema";
import { site } from "@/config/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Medical Billing & Revenue Cycle Management Services | Visiflow.health",
  description:
    "HIPAA-compliant medical billing, coding, credentialing, and revenue cycle management for US practices. Cut denials, lower AR days, and get paid faster. Free practice audit.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Medical Billing & Revenue Cycle Management Services | Visiflow.health",
    description:
      "HIPAA-compliant medical billing, coding, credentialing, and revenue cycle management for US practices. Cut denials, lower AR days, and get paid faster.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Visiflow.health — HIPAA-compliant medical billing and revenue cycle management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Billing & Revenue Cycle Management Services | Visiflow.health",
    description:
      "HIPAA-compliant medical billing, coding, credentialing, and revenue cycle management for US practices.",
    images: ["/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#159C5C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const jsonLd = [
    buildMedicalBusinessSchema(),
    ...buildServiceSchemas(),
    buildFaqSchema(),
  ];

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {jsonLd.map((block, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
          />
        ))}
      </head>
      <body className="min-h-full flex flex-col">
        <LegalModalsProvider>{children}</LegalModalsProvider>
        <Toaster />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
