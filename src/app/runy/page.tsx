// СТРАНИЦА "РУНИЧЕСКИЕ СТАВЫ"
// Услуги по рунической магии

import Link from "next/link";

export default function RunyPage() {
  const runicServices = [
    {
      title: "Диагностика рунами",
      description: "Анализ ситуации через руническое гадание",
      icon: "ᚱ",
      features: [
        "Текущая ситуация",
        "Причины проблем",
        "Пути решения",
        "Прогноз на будущее",
      ],
    },
    {
      title: "Рунические формулы",
      description: "Создание и активация рунескриптов",
      icon: "ᚠ",
      features: [
        "Формулы на удачу",
        "Защитные ставы",
        "Привлечение благ",
        "Целительские руны",
      ],
    },
    {
      title: "Рунические амулеты",
      description: "Изготовление персональных амулетов",
      icon: "ᚦ",
      features: [
        "Подбор рун",
        "Активация",
        "Инструкции по ношению",
        "Поддержка силы",
      ],
    },
    {
      title: "Обучение рунам",
      description: "Введение в рунические практики",
      icon: "ᚨ",
      features: [
        "Значения рун",
        "Методы гадания",
        "Создание формул",
        "Практические навыки",
      ],
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-16">
          <div className="text-6xl mb-6">ᚱᚢᚾᚨ</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-500 mb-6">
            Рунические ставы и практики
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Руны - древняя система символов, несущая в себе мощную энергию. 
            Я работаю со Старшим Футарком и скандинавскими рунами, создавая 
            индивидуальные формулы для решения различных задач.
          </p>
        </div>

        {/* Услуги */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {runicServices.map((service, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8 hover:border-amber-600 transition-all hover:shadow-xl hover:shadow-amber-900/20"
            >
              <div className="text-5xl mb-4 font-serif">{service.icon}</div>
              <h3 className="text-2xl font-bold text-amber-400 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-400 flex items-center gap-2">
                    <span className="text-amber-600">◈</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Что такое рунические ставы */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-amber-500 mb-8 text-center">
            Что такое рунические ставы?
          </h2>
          
          <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8">
            <p className="text-gray-300 text-lg mb-6">
              Рунический став - это комбинация нескольких рун, объединенных в единую формулу 
              для достижения конкретной цели. Каждая руна в ставе несет определенное значение, 
              и вместе они создают мощный энергетический поток.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-900/30 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-amber-400 mb-3">
                  Принцип работы
                </h3>
                <p className="text-gray-300">
                  Став работает на тонком плане, направляя энергию в нужное русло. 
                  После активации он начинает влиять на ситуацию в соответствии с 
                  заложенным намерением.
                </p>
              </div>

              <div className="bg-gray-900/30 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-amber-400 mb-3">
                  Применение
                </h3>
                <p className="text-gray-300">
                  Ставы можно наносить на фото, бумагу, предметы или собственное тело. 
                  Выбор носителя зависит от цели и специфики формулы.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Популярные направления работы */}
        <div className="bg-gradient-to-r from-amber-900/20 to-purple-900/20 border border-amber-900/30 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-amber-500 mb-6">
            Популярные направления
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-900/50 rounded-lg p-6">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="text-lg font-semibold text-amber-400 mb-2">
                Денежные ставы
              </h3>
              <p className="text-gray-300 text-sm">
                Привлечение финансов, открытие денежных каналов, устранение блоков
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <div className="text-3xl mb-3">❤️</div>
              <h3 className="text-lg font-semibold text-amber-400 mb-2">
                Любовные ставы
              </h3>
              <p className="text-gray-300 text-sm">
                Привлечение любви, гармония в отношениях, возврат чувств
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <div className="text-3xl mb-3">🛡️</div>
              <h3 className="text-lg font-semibold text-amber-400 mb-2">
                Защитные ставы
              </h3>
              <p className="text-gray-300 text-sm">
                Защита от негатива, порчи, энергетических атак
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <div className="text-3xl mb-3">⚕️</div>
              <h3 className="text-lg font-semibold text-amber-400 mb-2">
                Целительские ставы
              </h3>
              <p className="text-gray-300 text-sm">
                Поддержка здоровья, ускорение восстановления, снятие боли
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <div className="text-3xl mb-3">📈</div>
              <h3 className="text-lg font-semibold text-amber-400 mb-2">
                Ставы на успех
              </h3>
              <p className="text-gray-300 text-sm">
                Карьерный рост, успех в проектах, достижение целей
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <div className="text-3xl mb-3">🧘</div>
              <h3 className="text-lg font-semibold text-amber-400 mb-2">
                Ставы на гармонию
              </h3>
              <p className="text-gray-300 text-sm">
                Внутренний баланс, спокойствие, избавление от тревоги
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-300 mb-6 text-lg">
            Готовы начать работу с рунами?
          </p>
          <Link
            href="/contacts"
            className="inline-block px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-amber-900/50"
          >
            Заказать рунический став
          </Link>
        </div>
      </div>
    </div>
  );
}
