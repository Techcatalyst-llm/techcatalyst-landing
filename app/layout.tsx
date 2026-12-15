import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-jbmono",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://techcatalyst.ru'),
  title: "TechCatalyst — зарубежное ПО, ИИ, Guard и корпоративный VPN",
  description: "Поставка зарубежного ПО, корпоративный ИИ и интеграция, безопасное рабочее место разработчика TechCatalyst Guard и управляемая VPN-инфраструктура.",
  keywords: "TechCatalyst, поставка зарубежного ПО, интеграция ИИ, корпоративный ИИ, безопасное рабочее место разработчика, TechCatalyst Guard, корпоративный VPN",
  openGraph: {
    title: "TechCatalyst — зарубежное ПО, ИИ, Guard и корпоративный VPN",
    description: "Единая продуктовая линейка для корпоративного доступа, внедрения и безопасности.",
    type: "website",
    url: "https://techcatalyst.ru",
    locale: "ru_RU",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TechCatalyst — корпоративные технологические решения",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechCatalyst — зарубежное ПО, ИИ, Guard и корпоративный VPN",
    description: "Корпоративные технологии, поставка и интеграция под ключ",
    images: ["/opengraph-image"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
