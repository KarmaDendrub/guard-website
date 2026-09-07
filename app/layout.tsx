import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { PhoneClickTracker } from "@/components/analytics/phone-click-tracker";
import "./globals.css";

const sans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const heading = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-heading",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://guard.ua"),
  title: {
    default: "Корпорація «ГУАРД» — надійна охорона в Дніпрі",
    template: "%s | Корпорація «ГУАРД»",
  },
  description:
    "Охоронна Корпорація «ГУАРД» (Дніпро): пультова та фізична охорона, сигналізація AJAX, відеоспостереження, 70 мобільних груп, реагування 24/7.",
  keywords: [
    "охорона Дніпро",
    "пультова охорона",
    "сигналізація AJAX",
    "відеоспостереження",
    "мобільні групи",
    "ГУАРД",
  ],
  openGraph: {
    title: "Корпорація «ГУАРД» — надійна охорона в Дніпрі",
    description: "70 мобільних груп • 24/7 • Весь спектр послуг безпеки",
    type: "website",
    locale: "uk_UA",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1A35",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KF6Z2DRC');`}
        </Script>
        {/* End Google Tag Manager */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-958841623" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-ZM3S4J87N0');
          gtag('config', 'AW-958841623');`}
        </Script>
      </head>
      <body className={`${sans.variable} ${heading.variable} font-sans antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KF6Z2DRC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <PhoneClickTracker />
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
