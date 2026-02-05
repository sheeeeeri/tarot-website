// ГЛАВНАЯ СТРАНИЦА (Home Page)
// В Next.js каждый page.tsx в папке app/ становится маршрутом

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* HERO СЕКЦИЯ - первый экран */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Декоративный фон */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Иконка */}
          <div className="mb-8 text-7xl animate-pulse">🔮</div>
          
          {/* Заголовок */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-amber-500 mb-6">
            Добро пожаловать в мир Таро
          </h1>
          
          {/* Подзаголовок */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Профессиональные таро-расклады, магические ритуалы и рунические практики
          </p>
          
          {/* CTA кнопки */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/rasklady"
              className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-amber-900/50"
            >
              Посмотреть расклады
            </Link>
            <Link
              href="/contacts"
              className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-semibold transition-all border border-amber-900/30"
            >
              Связаться со мной
            </Link>
          </div>
        </div>
      </section>

      {/* СЕКЦИЯ "О ПРАКТИКЕ" */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-500 mb-8 text-center">
            О моей практике
          </h2>
          
          <div className="prose prose-invert prose-lg mx-auto">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Приветствую вас! Меня зовут [Имя вашей жены], и я практикующий таролог с [X] летним опытом. 
              Таро для меня - это не просто карты, а инструмент глубокого понимания жизненных ситуаций 
              и путь к самопознанию.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              В моей практике я использую классические методы работы с картами Таро, дополняя их 
              знаниями рунических практик и магических ритуалов. Каждый расклад - это индивидуальный 
              подход и внимательная работа с вашим запросом.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              Я гарантирую конфиденциальность, профессионализм и честные ответы на ваши вопросы.
            </p>
          </div>
        </div>
      </section>

      {/* СЕКЦИЯ УСЛУГ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-500 mb-12 text-center">
            Мои услуги
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Карточка услуги 1 */}
            <Link href="/rasklady" className="group">
              <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8 hover:border-amber-600 transition-all hover:shadow-xl hover:shadow-amber-900/20 h-full">
                <div className="text-4xl mb-4">🃏</div>
                <h3 className="text-2xl font-bold text-amber-400 mb-4 group-hover:text-amber-300">
                  Расклады Таро
                </h3>
                <p className="text-gray-400">
                  Глубокие расклады на любовь, карьеру, финансы, личностный рост. 
                  Получите ясность и направление.
                </p>
              </div>
            </Link>

            {/* Карточка услуги 2 */}
            <Link href="/ritualy" className="group">
              <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8 hover:border-amber-600 transition-all hover:shadow-xl hover:shadow-amber-900/20 h-full">
                <div className="text-4xl mb-4">🕯️</div>
                <h3 className="text-2xl font-bold text-amber-400 mb-4 group-hover:text-amber-300">
                  Ритуалы
                </h3>
                <p className="text-gray-400">
                  Магические ритуалы для привлечения желаемого, защиты и очищения. 
                  Проверенные практики.
                </p>
              </div>
            </Link>

            {/* Карточка услуги 3 */}
            <Link href="/runy" className="group">
              <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8 hover:border-amber-600 transition-all hover:shadow-xl hover:shadow-amber-900/20 h-full">
                <div className="text-4xl mb-4">ᚱ</div>
                <h3 className="text-2xl font-bold text-amber-400 mb-4 group-hover:text-amber-300">
                  Рунические ставы
                </h3>
                <p className="text-gray-400">
                  Древняя сила рун для решения сложных жизненных задач. 
                  Индивидуальный подбор формул.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
