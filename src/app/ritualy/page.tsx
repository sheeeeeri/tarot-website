// СТРАНИЦА "РИТУАЛЫ"
// Информация о магических ритуалах

import Link from "next/link";

export default function RitualyPage() {
  const rituals = [
    {
      title: "Ритуалы на привлечение",
      description: "Любовь, деньги, успех, возможности",
      icon: "🌟",
      examples: [
        "Привлечение любви",
        "Денежные потоки",
        "Успех в делах",
        "Новые возможности",
      ],
    },
    {
      title: "Защитные ритуалы",
      description: "Защита от негатива, порчи, сглаза",
      icon: "🛡️",
      examples: [
        "Защита дома",
        "Личная защита",
        "Защита бизнеса",
        "Снятие негатива",
      ],
    },
    {
      title: "Ритуалы очищения",
      description: "Очищение пространства и энергетики",
      icon: "🕯️",
      examples: [
        "Очищение дома",
        "Энергетическая чистка",
        "Снятие блоков",
        "Обновление энергии",
      ],
    },
    {
      title: "Ритуалы на исполнение желаний",
      description: "Материализация целей и желаний",
      icon: "✨",
      examples: [
        "Исполнение желаний",
        "Достижение целей",
        "Решение проблем",
        "Новые начинания",
      ],
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-500 mb-6">
            Магические ритуалы
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ритуалы - это направленная работа с энергией для достижения конкретных целей. 
            Я использую проверенные практики и индивидуальный подход к каждому запросу.
          </p>
        </div>

        {/* Типы ритуалов */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {rituals.map((ritual, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8 hover:border-amber-600 transition-all hover:shadow-xl hover:shadow-amber-900/20"
            >
              <div className="text-5xl mb-4">{ritual.icon}</div>
              <h3 className="text-2xl font-bold text-amber-400 mb-3">
                {ritual.title}
              </h3>
              <p className="text-gray-300 mb-6">{ritual.description}</p>
              
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-amber-500 uppercase tracking-wide">
                  Примеры:
                </h4>
                <ul className="space-y-2">
                  {ritual.examples.map((example, idx) => (
                    <li key={idx} className="text-gray-400 flex items-center gap-2">
                      <span className="text-amber-600">•</span>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Важная информация */}
        <div className="bg-gradient-to-r from-amber-900/20 to-purple-900/20 border border-amber-900/30 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-amber-500 mb-6">
            Важно знать о ритуалах
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gray-900/50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-amber-400 mb-3">
                🎯 Индивидуальный подход
              </h3>
              <p className="text-gray-300">
                Каждый ритуал подбирается индивидуально, с учетом вашей ситуации, 
                энергетики и поставленных целей. Нет универсальных решений.
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-amber-400 mb-3">
                ⏰ Время проведения
              </h3>
              <p className="text-gray-300">
                Ритуалы проводятся с учетом лунных фаз и благоприятных дней. 
                Это важно для максимальной эффективности работы.
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-amber-400 mb-3">
                🔒 Конфиденциальность
              </h3>
              <p className="text-gray-300">
                Все ритуалы проводятся конфиденциально. Ваши запросы и личная 
                информация остаются в полной тайне.
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-amber-400 mb-3">
                ⚖️ Этика работы
              </h3>
              <p className="text-gray-300">
                Я не провожу ритуалы на причинение вреда, разрушение отношений 
                или манипуляции другими людьми. Только светлая магия.
              </p>
            </div>
          </div>
        </div>

        {/* Консультация */}
        <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-amber-400 mb-4">
            Нужна консультация?
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Перед проведением ритуала я всегда провожу предварительную консультацию, 
            чтобы точно понять вашу ситуацию и подобрать наиболее эффективный метод работы.
          </p>
          <Link
            href="/contacts"
            className="inline-block px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-amber-900/50"
          >
            Записаться на консультацию
          </Link>
        </div>
      </div>
    </div>
  );
}
