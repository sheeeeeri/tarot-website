# 🔮 Таро & Магия - Сайт таро-услуг

Современный fullstack веб-сайт для таро-услуг, построенный на Next.js и TypeScript.

## 🚀 Технологии

### Frontend
- **Next.js 16** - React фреймворк с App Router
- **TypeScript** - типизация для надежности кода
- **Tailwind CSS 4** - современная utility-first стилизация
- **React 19** - последняя версия React

### Backend (планируется)
- **FastAPI** - современный Python фреймворк
- **PostgreSQL** - база данных
- **SQLAlchemy** - ORM для работы с БД

### Deployment (планируется)
- **Vercel** - для frontend
- **Railway** - для backend

## 📁 Структура проекта

```
tarot-website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Главный layout с навигацией
│   │   ├── page.tsx            # Главная страница
│   │   ├── rasklady/           # Страница раскладов
│   │   ├── ritualy/            # Страница ритуалов
│   │   ├── runy/               # Страница рун
│   │   ├── articles/           # Блог (в разработке)
│   │   ├── contacts/           # Форма контактов
│   │   └── globals.css         # Глобальные стили
│   ├── components/             # React компоненты
│   │   ├── Header.tsx          # Навигация
│   │   └── Footer.tsx          # Футер
│   └── constants/              # Константы
│       └── navigation.ts       # Навигационные маршруты
├── public/                     # Статические файлы
├── package.json
└── tsconfig.json
```

## 🛠️ Установка и запуск

### Предварительные требования
- Node.js 18+ (рекомендуется 20+)
- npm или yarn

### Установка зависимостей

```bash
npm install
```

### Запуск в режиме разработки

```bash
npm run dev
```

Сайт будет доступен по адресу: http://localhost:3000

### Production build

```bash
npm run build
npm start
```

## 📄 Страницы сайта

1. **Главная** (`/`) - О практике, hero-секция, карточки услуг
2. **Расклады таро** (`/rasklady`) - Описание услуг раскладов с ценами
3. **Ритуалы** (`/ritualy`) - Информация о магических ритуалах
4. **Рунические ставы** (`/runy`) - Услуги по рунам
5. **Статьи** (`/articles`) - Блог (заглушка для будущего)
6. **Контакты** (`/contacts`) - Форма обратной связи

## 🎨 Дизайн

Сайт использует **мистическую темную тему**:
- Темный градиентный фон (#0f0f23 → #1a1a2e)
- Золотые акценты (#d4af37) для CTA и активных элементов
- Шрифты:
  - **Cinzel** - для заголовков (элегантный serif)
  - **Inter** - для основного текста (современный sans-serif)
- Адаптивный дизайн для всех устройств

## 🔧 Ключевые концепции для изучения

### 1. App Router (Next.js 13+)
- Каждая папка в `app/` с файлом `page.tsx` становится маршрутом
- `layout.tsx` - обертка для всех страниц
- Файловая система = система роутинга

### 2. Server vs Client Components
- По умолчанию все компоненты - серверные
- `"use client"` - для интерактивных компонентов (useState, onClick и т.д.)
- Пример: Header.tsx использует "use client" для мобильного меню

### 3. TypeScript
- Типы для props компонентов
- Interface для структур данных (NavItem)
- Type safety для надежного кода

### 4. Tailwind CSS
- Utility-first подход (классы вместо CSS)
- Адаптивность через префиксы (sm:, md:, lg:)
- Кастомные цвета через CSS переменные

## 📝 Что дальше?

### Ближайшие задачи:
1. ✅ Структура проекта
2. ✅ Навигация и все страницы
3. ✅ Базовый дизайн
4. ⏳ Добавить реальный контент (тексты, цены)
5. ⏳ Оптимизация изображений
6. ⏳ SEO оптимизация (metadata для каждой страницы)
7. ⏳ Анимации и улучшения UX

### Будущие фичи:
- Интеграция с FastAPI бэкендом
- Система управления контентом для блога
- Онлайн-запись на консультации
- Личный кабинет клиента
- Интеграция платежных систем
- Админ-панель

## 📚 Полезные ресурсы для изучения

### Next.js
- [Официальная документация](https://nextjs.org/docs)
- [Next.js Learn](https://nextjs.org/learn) - интерактивный курс

### React
- [React документация](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript с React](https://react.dev/learn/typescript)

### Tailwind CSS
- [Tailwind документация](https://tailwindcss.com/docs)
- [Tailwind UI компоненты](https://tailwindui.com/)

## 🤝 Разработка

Проект создан для изучения modern web development практик:
- **Clean Code** - читаемый и поддерживаемый код
- **Component Architecture** - переиспользуемые компоненты
- **Type Safety** - TypeScript для надежности
- **Responsive Design** - работает на всех устройствах
- **Performance** - оптимизация и best practices

## 📄 Лицензия

Private project - все права защищены.

---

Создано с 💜 для магической практики
