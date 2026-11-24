import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import type { ReactNode } from "react";
import { Consentimento } from "@/components/consentimento";
import { getSiteUrl, SITE_DESCRIPTION, SITE_TITLE } from "@/data/site";
import "./globals.css";

const plusJakarta = localFont({
  src: "../assets/fonts/PlusJakartaSans.ttf",
  variable: "--font-plus",
  display: "swap",
  weight: "200 800",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_TITLE,
  authors: [{ name: "Vítor H. Cesar", url: "https://www.instagram.com/vitorhugo.cesar/" }],
  creator: "Vítor H. Cesar",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Vítor H. Cesar",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon-180.png", sizes: "180x180" }],
    other: [{ rel: "manifest", url: "/site.webmanifest" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#13213C",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={plusJakarta.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Script id="motion-class" strategy="beforeInteractive">
          {`try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("motion")}}catch(e){}`}
        </Script>
        <a className="skip" href="#conteudo">
          Ir para o conteúdo
        </a>
        <main id="conteudo">{children}</main>
        <Consentimento />
        <noscript>
          <style>{`.reveal,.hero h1 .w,.fade-in,.pop{opacity:1 !important;transform:none !important}.hero h1 .hl::before{transform:scaleX(1) !important}.fan .fan-page{opacity:1 !important;transform:rotate(var(--r)) translate(var(--tx), var(--ty)) !important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
