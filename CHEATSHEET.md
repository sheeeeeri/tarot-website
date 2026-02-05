# 🎯 Шпаргалка по Next.js проекту

## 📦 NPM команды

```bash
# Запуск dev сервера (горячая перезагрузка)
npm run dev

# Production build
npm run build

# Запуск production версии локально
npm start

# Проверка кода (ESLint)
npm run lint

# Установка новой зависимости
npm install <package-name>

# Установка dev зависимости
npm install -D <package-name>

# Удаление зависимости
npm uninstall <package-name>
```

## 🗂️ Создание новой страницы

### 1. Простая страница

```bash
# Создаем папку и файл
src/app/about/page.tsx
```

```typescript
// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>About</h1>
    </div>
  )
}
```

URL: `http://localhost:3000/about`

### 2. Вложенная страница

```bash
src/app/services/tarot/page.tsx
```

URL: `http://localhost:3000/services/tarot`

### 3. Динамический роут

```bash
src/app/articles/[slug]/page.tsx
```

```typescript
// src/app/articles/[slug]/page.tsx
interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  
  return <div>Article: {slug}</div>
}
```

URL: 
- `http://localhost:3000/articles/first-article`
- `http://localhost:3000/articles/second-article`

## 🎨 Создание компонента

### Простой компонент

```typescript
// src/components/Button.tsx
export default function Button() {
  return <button>Click me</button>
}
```

### Компонент с пропсами

```typescript
// src/components/Button.tsx
interface ButtonProps {
  text: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}

export default function Button({ 
  text, 
  onClick, 
  variant = 'primary' 
}: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={variant === 'primary' ? 'bg-amber-600' : 'bg-gray-600'}
    >
      {text}
    </button>
  )
}
```

### Использование компонента

```typescript
import Button from '@/components/Button'

export default function Page() {
  const handleClick = () => {
    console.log('Clicked!')
  }

  return (
    <div>
      <Button text="Submit" onClick={handleClick} variant="primary" />
    </div>
  )
}
```

## 🔄 Client vs Server компоненты

### Server Component (по умолчанию)

```typescript
// ✅ НЕ нужно "use client"
// Рендерится на сервере
export default function ServerComponent() {
  // Можно делать fetch прямо здесь
  const data = await fetch('https://api.example.com/data')
  
  return <div>{data}</div>
}
```

### Client Component

```typescript
"use client"  // 👈 Обязательно!

import { useState } from 'react'

export default function ClientComponent() {
  const [count, setCount] = useState(0)
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  )
}
```

**Когда нужен "use client":**
- ✅ useState, useEffect, useRef и другие хуки
- ✅ onClick, onChange и другие обработчики
- ✅ localStorage, window, document
- ✅ сторонние библиотеки, которые используют browser API

## 🎨 Tailwind CSS шпаргалка

### Основные утилиты

```typescript
// Отступы
<div className="p-4">         {/* padding: 1rem (все стороны) */}
<div className="px-4 py-2">   {/* padding-x: 1rem, padding-y: 0.5rem */}
<div className="m-4">         {/* margin: 1rem */}
<div className="mt-8">        {/* margin-top: 2rem */}

// Цвета
<div className="bg-amber-600">     {/* фон */}
<div className="text-gray-300">    {/* текст */}
<div className="border-amber-900"> {/* граница */}

// Размеры
<div className="w-full">      {/* width: 100% */}
<div className="h-screen">    {/* height: 100vh */}
<div className="max-w-4xl">   {/* max-width: 56rem */}

// Flexbox
<div className="flex">              {/* display: flex */}
<div className="flex items-center"> {/* align-items: center */}
<div className="flex justify-between"> {/* justify-content: space-between */}
<div className="flex-col">          {/* flex-direction: column */}

// Grid
<div className="grid grid-cols-3 gap-4"> {/* 3 колонки с отступом */}
<div className="grid md:grid-cols-2">    {/* 2 колонки на планшете+ */}

// Текст
<h1 className="text-4xl font-bold text-amber-500">
<p className="text-base leading-relaxed">

// Hover состояния
<div className="hover:bg-gray-800">
<button className="hover:scale-105 transition-transform">

// Адаптивность
<div className="text-sm md:text-base lg:text-lg">
  {/* mobile: small, tablet: base, desktop: large */}
</div>
```

### Важные паттерны

```typescript
// Центрирование по вертикали и горизонтали
<div className="flex items-center justify-center min-h-screen">
  <div>Centered content</div>
</div>

// Контейнер с ограничением ширины
<div className="container mx-auto max-w-6xl px-4">
  {/* Content */}
</div>

// Карточка
<div className="bg-gray-900 border border-amber-900/30 rounded-lg p-8 hover:border-amber-600 transition-all">
  {/* Card content */}
</div>

// Кнопка
<button className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105">
  Click me
</button>
```

## 🔗 Навигация

### Link компонент

```typescript
import Link from 'next/link'

// Простая ссылка
<Link href="/about">About</Link>

// Со стилями
<Link 
  href="/contacts" 
  className="text-amber-500 hover:text-amber-400"
>
  Contacts
</Link>

// Динамическая ссылка
<Link href={`/articles/${slug}`}>
  Read article
</Link>

// Внешняя ссылка (не используйте Link!)
<a 
  href="https://external.com" 
  target="_blank" 
  rel="noopener noreferrer"
>
  External Link
</a>
```

### usePathname хук

```typescript
"use client"

import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()  // "/about", "/contacts", и т.д.
  
  return (
    <nav>
      <Link 
        href="/about"
        className={pathname === '/about' ? 'active' : ''}
      >
        About
      </Link>
    </nav>
  )
}
```

### useRouter хук (программная навигация)

```typescript
"use client"

import { useRouter } from 'next/navigation'

export default function Component() {
  const router = useRouter()
  
  const handleClick = () => {
    router.push('/about')        // переход
    // router.back()              // назад
    // router.forward()           // вперед
    // router.refresh()           // обновить данные
  }
  
  return <button onClick={handleClick}>Go to About</button>
}
```

## 🖼️ Работа с изображениями

### Next.js Image компонент

```typescript
import Image from 'next/image'

// Локальное изображение
<Image 
  src="/images/photo.jpg" 
  alt="Description"
  width={500}
  height={300}
/>

// Внешнее изображение
<Image 
  src="https://example.com/image.jpg"
  alt="Description"
  width={500}
  height={300}
/>

// Заполнить родительский контейнер
<div className="relative w-full h-64">
  <Image 
    src="/photo.jpg"
    alt="Description"
    fill
    className="object-cover"
  />
</div>

// Priority (для важных изображений выше сгиба)
<Image 
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
/>
```

## 📝 Формы

### Controlled form (useState)

```typescript
"use client"

import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Submit:', formData)
    
    // Отправка на API
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <button type="submit">Submit</button>
    </form>
  )
}
```

## 🔧 Environment Variables

### Создание .env.local

```bash
# .env.local (не коммитится в Git!)

# Публичные переменные (доступны на клиенте)
NEXT_PUBLIC_API_URL=https://api.example.com

# Приватные переменные (только на сервере)
DATABASE_URL=postgresql://...
API_SECRET_KEY=secret123
```

### Использование

```typescript
// Клиентский компонент
const apiUrl = process.env.NEXT_PUBLIC_API_URL

// Серверный компонент
const dbUrl = process.env.DATABASE_URL
```

## 🎯 SEO и Metadata

### Статический metadata

```typescript
// src/app/about/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'О нас | Таро & Магия',
  description: 'Информация о нашей практике таро',
  keywords: 'таро, о нас, практика',
}

export default function AboutPage() {
  return <div>About</div>
}
```

### Динамический metadata

```typescript
// src/app/articles/[slug]/page.tsx
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  
  return {
    title: `${slug} | Таро блог`,
    description: `Статья о ${slug}`,
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  return <div>Article: {slug}</div>
}
```

## 🐛 Дебаг и отладка

### Console log

```typescript
// Простой лог
console.log('Value:', value)

// С меткой
console.log('🔍 Debug:', { formData, isLoading })

// Таблица
console.table(arrayOfObjects)

// Время выполнения
console.time('fetch')
await fetch(url)
console.timeEnd('fetch')
```

### React DevTools

1. Установи расширение "React Developer Tools"
2. Открой DevTools (F12)
3. Вкладка "Components" - дерево компонентов
4. Вкладка "Profiler" - производительность

## 🚨 Частые ошибки

### Ошибка: "Cannot find module '@/...'"

**Решение:** Проверь `tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Ошибка: "You're importing a component that needs useState..."

**Решение:** Добавь `"use client"` в начало файла

### Ошибка: "Hydration failed"

**Причина:** Разный HTML на сервере и клиенте

**Решение:** 
- Не используй `Math.random()` или `Date.now()` при рендере
- Не используй browser API (`window`, `localStorage`) без проверки
- Проверь вложенность тегов (например, `<p>` внутри `<p>`)

### Ошибка: "Unhandled Runtime Error"

**Решение:** Смотри консоль браузера (F12), там будет стек ошибки

## 📚 Полезные ссылки

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

**Совет:** Держи эту шпаргалку открытой во время разработки! 🚀
