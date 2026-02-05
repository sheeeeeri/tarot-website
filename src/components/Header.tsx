"use client";

// КОМПОНЕНТ НАВИГАЦИИ (Header)
// "use client" - это директива Next.js, которая говорит что компонент интерактивный
// Нужна для useState, onClick и других клиентских функций

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/constants/navigation";

export default function Header() {
  const pathname = usePathname(); // хук Next.js для получения текущего пути
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-amber-900/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ЛОГОТИП / НАЗВАНИЕ */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 group"
          >
            <span className="text-2xl" role="img" aria-label="tarot">🔮</span>
            <span className="text-xl font-bold text-amber-500 group-hover:text-amber-400 transition-colors">
              Таро & Магия
            </span>
          </Link>

          {/* ДЕСКТОПНАЯ НАВИГАЦИЯ */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-amber-900/30 text-amber-400"
                      : "text-gray-300 hover:bg-gray-800 hover:text-amber-400"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* МОБИЛЬНОЕ МЕНЮ - КНОПКА */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-amber-400 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* МОБИЛЬНОЕ МЕНЮ - ВЫПАДАЮЩЕЕ */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-amber-900/20">
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "bg-amber-900/30 text-amber-400"
                        : "text-gray-300 hover:bg-gray-800 hover:text-amber-400"
                    }`}
                  >
                    <div className="font-semibold">{item.label}</div>
                    {item.description && (
                      <div className="text-xs text-gray-500 mt-1">
                        {item.description}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
