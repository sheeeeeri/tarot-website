// КОМПОНЕНТ ФУТЕРА
// Простой футер с копирайтом и ссылками

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-amber-900/20 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Копирайт */}
          <div className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Таро & Магия. Все права защищены.
          </div>

          {/* Социальные ссылки / Доп. инфо */}
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <span className="text-amber-500">🔮 ✨ 🌙</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
