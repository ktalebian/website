import type { Metadata, Viewport } from "next";
import { author, origin, portrait } from "@/lib/seo";
import { currentRole } from "@/lib/profile";
import JsonLd from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppLayout } from "@/components";
import Script from "next/script";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
        <link rel="me" href="https://github.com/ktalebian" />
        <link rel="me" href="https://linkedin.com/in/koushatalebian" />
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
              sameAs: [
                "https://github.com/ktalebian",
                "https://linkedin.com/in/koushatalebian",
              ],
            },
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-linear-to-b from-gray-100 to-gray-300`}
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
