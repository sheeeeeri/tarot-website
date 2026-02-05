// ROOT LAYOUT - главный компонент-обертка для всего приложения
// В Next.js App Router layout оборачивает все страницы
// Здесь мы подключаем шрифты, метаданные, навигацию и футер

import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Cinzel - элегантный шрифт для заголовков (мистический вид)
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

// Inter - современный шрифт для основного текста
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// МЕТАДАННЫЕ - важно для SEO и соцсетей
export const metadata: Metadata = {
  title: "Таро & Магия - Профессиональные таро-расклады и ритуалы",
  description: "Профессиональные услуги таролога: расклады таро, магические ритуалы, рунические ставы. Индивидуальный подход и конфиденциальность.",
  keywords: "таро, расклады таро, ритуалы, руны, магия, таролог, гадание",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="antialiased flex flex-col min-h-screen">
        {/* Навигация всегда сверху */}
        <Header />
        
        {/* Основной контент с отступом под fixed header */}
        <main className="flex-1 pt-16">
          {children}
        </main>
        
        {/* Футер всегда снизу */}
        <Footer />
      </body>
    </html>
  );
}
