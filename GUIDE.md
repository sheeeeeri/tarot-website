# 📖 Руководство по проекту для начинающего Frontend разработчика

## 🎯 Что мы создали

Ты только что создал современный сайт с использованием **production-ready** практик, которые используют в крупных компаниях!

## 🏗️ Архитектура проекта - ОБЪЯСНЕНИЕ

### 1. Next.js App Router - Современная система роутинга

```
src/app/
  ├── page.tsx          → "/"             (главная страница)
  ├── rasklady/
  │   └── page.tsx      → "/rasklady"     (страница раскладов)
  ├── ritualy/
  │   └── page.tsx      → "/ritualy"      (страница ритуалов)
  └── contacts/
      └── page.tsx      → "/contacts"     (страница контактов)
```

**Как это работает:**
- Папка = URL маршрут
- Файл `page.tsx` в папке = страница этого маршрута
- Не нужно настраивать роутер вручную!

### 2. Layout Pattern - Переиспользование структуры

**src/app/layout.tsx** - это "обертка" для ВСЕХ страниц:

```
┌─────────────────────────────┐
│     Header (навигация)      │ ← Один раз в layout
├─────────────────────────────┤
│                             │
│     {children}              │ ← Здесь рендерятся разные страницы
│     (страница меняется)     │
│                             │
├─────────────────────────────┤
│     Footer                  │ ← Один раз в layout
└─────────────────────────────┘
```

**Зачем это нужно:**
- Header и Footer не перезагружаются при переходе между страницами
- DRY принцип (Don't Repeat Yourself) - пишем код один раз
- Единая структура для всего сайта

### 3. Component Architecture - Модульность

```
src/components/
  ├── Header.tsx      → Навигация (переиспользуемый компонент)
  └── Footer.tsx      → Футер (переиспользуемый компонент)
```

**Принцип:**
- Один компонент = одна ответственность
- Компоненты можно легко тестировать
- Легко вносить изменения (меняешь Header - он меняется везде)

### 4. Constants Pattern - Единый источник данных

**src/constants/navigation.ts**

```typescript
export const NAV_ITEMS = [
  { label: "Главная", href: "/" },
  { label: "Расклады", href: "/rasklady" },
  // ...
];
```

**Зачем:**
- Если нужно изменить URL или название - меняешь в ОДНОМ месте
- Легко добавлять новые страницы
- Избегаем магических строк в коде

### 5. TypeScript Alias - Чистые импорты

Вместо:
```typescript
import Header from "../../../components/Header"  // 😱 Путаница!
```

Используем:
```typescript
import Header from "@/components/Header"  // ✅ Чисто и понятно!
```

**Настройка в tsconfig.json:**
```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

## 🎨 CSS Architecture - Tailwind Utility-First

### Традиционный подход (старый способ):

```css
/* styles.css */
.button {
  padding: 1rem 2rem;
  background-color: #d4af37;
  border-radius: 0.5rem;
}
```

```jsx
<button className="button">Click</button>
```

### Tailwind подход (современный):

```jsx
<button className="px-8 py-4 bg-amber-600 rounded-lg">
  Click
</button>
```

**Преимущества Tailwind:**
- Не нужно придумывать названия классов
- Меньше файлов CSS
- Видишь стили прямо в компоненте
- Автоматически удаляет неиспользуемые стили (меньше финальный bundle)

**Адаптивный дизайн:**
```jsx
<div className="text-sm md:text-base lg:text-lg">
  {/* mobile: маленький, tablet: средний, desktop: большой */}
</div>
```

Префиксы:
- `sm:` - от 640px
- `md:` - от 768px
- `lg:` - от 1024px
- `xl:` - от 1280px

## ⚛️ React Patterns - Best Practices

### 1. Server vs Client Components

**Server Component (по умолчанию):**
```typescript
// src/app/page.tsx
export default function Home() {
  // Рендерится на сервере
  // Нет useState, useEffect, onClick
  return <div>Static content</div>
}
```

**Client Component:**
```typescript
"use client"  // 👈 Эта директива делает компонент клиентским

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)  // ✅ Работает!
  
  return <button onClick={() => setIsOpen(!isOpen)}>Menu</button>
}
```

**Когда использовать "use client":**
- Нужен useState, useEffect и другие хуки
- Обработчики событий (onClick, onChange)
- Взаимодействие с браузерными API (localStorage, window)

### 2. Props и TypeScript

**Типизация пропсов:**
```typescript
interface ButtonProps {
  text: string;          // обязательный
  onClick: () => void;   // обязательный
  variant?: "primary" | "secondary";  // опциональный
}

export default function Button({ text, onClick, variant = "primary" }: ButtonProps) {
  return <button onClick={onClick}>{text}</button>
}
```

**Зачем TypeScript:**
- Autocomplete в редакторе
- Ловит ошибки ДО запуска
- Документация прямо в коде
- Легче работать в команде

### 3. State Management

```typescript
// ❌ НЕ ПРАВИЛЬНО - мутация state
const [items, setItems] = useState([1, 2, 3])
items.push(4)  // ПЛОХО!

// ✅ ПРАВИЛЬНО - создаем новый массив
setItems([...items, 4])
```

## 🚀 Performance Best Practices

### 1. Next.js Automatic Optimizations

Next.js автоматически делает:
- **Code Splitting** - загружает только нужный код для страницы
- **Image Optimization** - оптимизирует картинки
- **Font Optimization** - оптимизирует шрифты
- **Prefetching** - предзагружает страницы при наведении на Link

### 2. Link Component

```typescript
// ❌ НЕ ПРАВИЛЬНО
<a href="/about">About</a>  // Полная перезагрузка страницы!

// ✅ ПРАВИЛЬНО
import Link from "next/link"
<Link href="/about">About</Link>  // Быстрый переход без перезагрузки!
```

### 3. Lazy Loading

Картинки автоматически ленятся:
```typescript
import Image from "next/image"

<Image 
  src="/photo.jpg" 
  alt="Photo"
  width={500}
  height={300}
  // loading="lazy" - автоматически!
/>
```

## 📦 Project Structure - Industry Standard

```
tarot-website/
├── src/
│   ├── app/              # Роуты и страницы (App Router)
│   ├── components/       # Переиспользуемые компоненты
│   ├── constants/        # Константы и конфигурация
│   ├── lib/             # Утилиты и хелперы (будущее)
│   └── types/           # TypeScript типы (будущее)
├── public/              # Статические файлы (картинки, иконки)
├── package.json         # Зависимости проекта
├── tsconfig.json        # Настройки TypeScript
└── tailwind.config.js   # Настройки Tailwind
```

**Почему эта структура:**
- **Separation of Concerns** - каждая папка имеет свою роль
- **Scalability** - легко добавлять новые фичи
- **Maintainability** - легко находить и изменять код
- **Team Collaboration** - все знают где что лежит

## 🎓 Концепции для изучения

### 1. **Declarative vs Imperative**

Императивный (как):
```javascript
const button = document.createElement('button')
button.textContent = 'Click me'
button.addEventListener('click', handleClick)
document.body.appendChild(button)
```

Декларативный (что) - React:
```jsx
<button onClick={handleClick}>Click me</button>
```

### 2. **Component Composition**

Строим сложные UI из простых компонентов:

```
Page (страница)
  └── Layout (макет)
      ├── Header (шапка)
      │   └── Navigation (навигация)
      │       └── NavLink (ссылка навигации)
      ├── Main (контент)
      │   └── Card (карточка)
      │       ├── CardImage (изображение)
      │       └── CardText (текст)
      └── Footer (подвал)
```

### 3. **Data Flow**

В React данные текут ВНИЗ (one-way data flow):

```
Parent Component (имеет данные)
    ↓ props
Child Component (получает данные)
```

## 🔧 Следующие шаги для обучения

### Уровень 1: Основы (сейчас здесь)
- ✅ Понимание структуры Next.js проекта
- ✅ Создание страниц и роутинг
- ✅ Работа с компонентами
- ⏳ Стилизация с Tailwind

### Уровень 2: Интерактивность
- useState для управления состоянием
- useEffect для побочных эффектов
- Обработка форм
- Валидация данных

### Уровень 3: Работа с данными
- Fetch API / Axios
- Работа с REST API
- Loading и Error states
- Кэширование данных

### Уровень 4: Продвинутое
- Server Actions (Next.js 14+)
- Middleware
- Аутентификация
- Тестирование (Jest, React Testing Library)

## 💡 Полезные привычки

1. **Пиши чистый код:**
   - Говорящие названия переменных
   - Маленькие функции (делают одну вещь)
   - Комментарии для сложной логики

2. **Используй DevTools:**
   - React DevTools (расширение для браузера)
   - Network tab для отладки запросов
   - Console для дебага

3. **Читай чужой код:**
   - Open source проекты на GitHub
   - Документация библиотек
   - Code reviews

4. **Практикуйся:**
   - Делай pet-projects
   - Участвуй в хакатонах
   - Решай задачи на Frontend Mentor

## 📚 Рекомендуемые ресурсы

### Документация (всегда актуально):
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Курсы:
- Next.js Official Learn Course (бесплатно)
- React Course от Scrimba
- TypeScript для начинающих

### YouTube каналы:
- Theo - t3.gg (modern web dev)
- Fireship (короткие, но ёмкие видео)
- Web Dev Simplified (для начинающих)

## 🎯 Задания для практики

### Задание 1: Добавь новую страницу
Создай страницу "О проекте" (`/about`):
1. Создай папку `src/app/about/`
2. Создай `page.tsx` в ней
3. Добавь маршрут в `constants/navigation.ts`

### Задание 2: Создай компонент Card
Создай переиспользуемый компонент карточки:
```typescript
// src/components/Card.tsx
interface CardProps {
  title: string;
  description: string;
  icon: string;
}

export default function Card({ title, description, icon }: CardProps) {
  // Твой код здесь
}
```

### Задание 3: Добавь темную/светлую тему
Изучи как работает dark mode в Tailwind и добавь переключатель темы.

---

## 🤝 Помни

- **Не бойся ошибок** - они часть обучения
- **Гугли всё** - даже опытные разработчики постоянно гуглят
- **Читай документацию** - там все ответы
- **Пиши код каждый день** - регулярность важнее количества
- **Делись знаниями** - обучая других, учишься сам

Удачи в обучении! 🚀
