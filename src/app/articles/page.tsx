// СТРАНИЦА "СТАТЬИ"
// Блог и статьи (пока заглушка для будущего контента)

export default function ArticlesPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-500 mb-6">
            Статьи и блог
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Здесь будут публиковаться статьи о Таро, рунах, магических практиках 
            и духовном развитии.
          </p>
        </div>

        {/* Временная заглушка */}
        <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-12 text-center">
          <div className="text-6xl mb-6">📚</div>
          <h2 className="text-2xl font-bold text-amber-400 mb-4">
            Раздел в разработке
          </h2>
          <p className="text-gray-300 mb-8 max-w-md mx-auto">
            Скоро здесь появятся интересные статьи о мире Таро и эзотерики. 
            Следите за обновлениями!
          </p>
          
          {/* Темы будущих статей */}
          <div className="bg-gray-900/30 rounded-lg p-6 max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-amber-500 mb-4">
              Планируемые темы:
            </h3>
            <ul className="space-y-3 text-left">
              <li className="text-gray-300 flex items-start gap-3">
                <span className="text-amber-600 mt-1">•</span>
                <span>Как правильно формулировать вопросы для Таро</span>
              </li>
              <li className="text-gray-300 flex items-start gap-3">
                <span className="text-amber-600 mt-1">•</span>
                <span>Значение Старших Арканов</span>
              </li>
              <li className="text-gray-300 flex items-start gap-3">
                <span className="text-amber-600 mt-1">•</span>
                <span>Руны для начинающих</span>
              </li>
              <li className="text-gray-300 flex items-start gap-3">
                <span className="text-amber-600 mt-1">•</span>
                <span>Лунные фазы и магические практики</span>
              </li>
              <li className="text-gray-300 flex items-start gap-3">
                <span className="text-amber-600 mt-1">•</span>
                <span>Защита энергетики в повседневной жизни</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Подсказка для разработчика */}
        <div className="mt-12 bg-blue-900/20 border border-blue-700/30 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-3">
            💡 Для разработчика:
          </h3>
          <p className="text-gray-300 text-sm">
            В будущем здесь можно реализовать блог с использованием:
          </p>
          <ul className="mt-3 space-y-2 text-gray-400 text-sm">
            <li>• MDX для написания статей с React компонентами</li>
            <li>• Contentlayer или Sanity CMS для управления контентом</li>
            <li>• Теги и категории для организации статей</li>
            <li>• Поиск по статьям</li>
            <li>• Комментарии (через API или стороннее решение)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
