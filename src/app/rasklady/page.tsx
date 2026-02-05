// СТРАНИЦА "РАСКЛАДЫ ТАРО"
// Описание услуг таро-раскладов

import Link from "next/link";

export default function RaskladyPage() {
  const rasklady = [
    {
      title: "Общий расклад",
      description: "Анализ текущей ситуации и ближайших перспектив",
      price: "1000 ₽",
      duration: "30-40 минут",
      icon: "🔮",
    },
    {
      title: "Расклад на любовь",
      description: "Отношения, чувства партнера, перспективы развития",
      price: "1500 ₽",
      duration: "45-60 минут",
      icon: "💕",
    },
    {
      title: "Карьера и финансы",
      description: "Профессиональные перспективы, денежные потоки",
      price: "1500 ₽",
      duration: "45-60 минут",
      icon: "💼",
    },
    {
      title: "Глубокий расклад",
      description: "Комплексный анализ жизненной ситуации",
      price: "2500 ₽",
      duration: "90 минут",
      icon: "✨",
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-500 mb-6">
            Расклады Таро
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Таро помогает увидеть ситуацию с разных сторон, понять скрытые мотивы 
            и найти оптимальное решение. Каждый расклад - это глубокая работа с вашим запросом.
          </p>
        </div>

        {/* Сетка раскладов */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {rasklady.map((rasklad, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8 hover:border-amber-600 transition-all hover:shadow-xl hover:shadow-amber-900/20"
            >
              <div className="text-5xl mb-4">{rasklad.icon}</div>
              <h3 className="text-2xl font-bold text-amber-400 mb-3">
                {rasklad.title}
              </h3>
              <p className="text-gray-300 mb-4">{rasklad.description}</p>
              <div className="flex justify-between items-center pt-4 border-t border-amber-900/20">
                <span className="text-amber-500 font-bold text-xl">
                  {rasklad.price}
                </span>
                <span className="text-gray-400 text-sm">{rasklad.duration}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Как это работает */}
        <div className="bg-gray-900/30 border border-amber-900/20 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-amber-500 mb-6">
            Как проходит сессия
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <span className="text-2xl">1️⃣</span>
              <div>
                <h4 className="text-lg font-semibold text-amber-400 mb-2">
                  Формулировка запроса
                </h4>
                <p className="text-gray-300">
                  Вы описываете ситуацию и формулируете вопрос. Чем точнее запрос, 
                  тем конкретнее будет ответ карт.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">2️⃣</span>
              <div>
                <h4 className="text-lg font-semibold text-amber-400 mb-2">
                  Проведение расклада
                </h4>
                <p className="text-gray-300">
                  Я раскладываю карты и анализирую их значения в контексте вашего вопроса.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">3️⃣</span>
              <div>
                <h4 className="text-lg font-semibold text-amber-400 mb-2">
                  Интерпретация и рекомендации
                </h4>
                <p className="text-gray-300">
                  Подробное объяснение значений карт, ответы на вопросы и практические советы.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">4️⃣</span>
              <div>
                <h4 className="text-lg font-semibold text-amber-400 mb-2">
                  Фото расклада
                </h4>
                <p className="text-gray-300">
                  Вы получаете фотографию расклада и краткое резюме в текстовом виде.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/contacts"
            className="inline-block px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-amber-900/50"
          >
            Заказать расклад
          </Link>
        </div>
      </div>
    </div>
  );
}
