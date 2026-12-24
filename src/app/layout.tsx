import type { Metadata, Viewport } from "next";
import { author, origin, portrait } from "@/lib/seo";
import { currentRole } from "@/lib/profile";
import JsonLd from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist } from "next/font/google";
import AppLayout from "@/components/AppLayout";
import Script from "next/script";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const profiles = [
  "https://github.com/ktalebian",
  "https://linkedin.com/in/koushatalebian",
  "https://www.researchgate.net/profile/Kousha-Talebian",
  "https://openalex.org/A5057429819",
  "https://www.twilio.com/en-us/blog/authors/author.ktalebian",
];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#f3f4f6",
};

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{ name: author }],
  creator: author,
  publisher: author,
  manifest: "/manifest.json",
  appleWebApp: { capable: true, title: author, statusBarStyle: "default" },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        {profiles.map((href) => <link key={href} rel="me" href={href} />)}
        <JsonLd
          data={{
            "@type": "WebSite",
            "@id": `${origin}/#website`,
            url: `${origin}/`,
            name: author,
            publisher: {
              "@type": "Person",
              "@id": `${origin}/#person`,
              name: author,
              url: `${origin}/`,
              image: portrait,
              jobTitle: currentRole.position,
              worksFor: {
                "@type": "Organization",
                name: currentRole.company,
                url: currentRole.companyUrl,
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Vancouver",
                addressRegion: "BC",
                addressCountry: "CA",
              },
              alumniOf: {
                "@type": "EducationalOrganization",
                name: "University of British Columbia",
              },
              sameAs: profiles,
            },
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} antialiased bg-linear-to-b from-gray-100 to-gray-300`}
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QWPHKX22ST"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QWPHKX22ST');
          `}
        </Script>

        <AppLayout>
          {children}
          <Analytics />
          <SpeedInsights />
        </AppLayout>
      </body>
    </html>
  );
}
