"use client";

// СТРАНИЦА "КОНТАКТЫ"
// Форма обратной связи (пока без бэкенда)

import { useState } from "react";

export default function ContactsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Здесь будет интеграция с FastAPI бэкендом
    // Пока просто имитируем отправку
    setTimeout(() => {
      console.log("Form data:", formData);
      setSubmitStatus("success");
      setIsSubmitting(false);
      
      // Очищаем форму
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });

      // Сбрасываем статус через 5 секунд
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-500 mb-6">
            Контакты
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Свяжитесь со мной для консультации или записи на сеанс. 
            Отвечу в течение 24 часов.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Форма */}
          <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-amber-400 mb-6">
              Форма обратной связи
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Имя */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Ваше имя *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-amber-900/30 rounded-lg text-gray-200 focus:outline-none focus:border-amber-600 transition-colors"
                  placeholder="Введите ваше имя"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-amber-900/30 rounded-lg text-gray-200 focus:outline-none focus:border-amber-600 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              {/* Телефон */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Телефон
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900 border border-amber-900/30 rounded-lg text-gray-200 focus:outline-none focus:border-amber-600 transition-colors"
                  placeholder="+7 (___) ___-__-__"
                />
              </div>

              {/* Выбор услуги */}
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                  Интересующая услуга
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900 border border-amber-900/30 rounded-lg text-gray-200 focus:outline-none focus:border-amber-600 transition-colors"
                >
                  <option value="">Выберите услугу</option>
                  <option value="rasklad">Расклад Таро</option>
                  <option value="ritual">Ритуал</option>
                  <option value="runy">Рунический став</option>
                  <option value="consultation">Консультация</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              {/* Сообщение */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Ваше сообщение *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-900 border border-amber-900/30 rounded-lg text-gray-200 focus:outline-none focus:border-amber-600 transition-colors resize-none"
                  placeholder="Опишите ваш запрос..."
                />
              </div>

              {/* Кнопка отправки */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-800 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-amber-900/50"
              >
                {isSubmitting ? "Отправка..." : "Отправить сообщение"}
              </button>

              {/* Статус отправки */}
              {submitStatus === "success" && (
                <div className="bg-green-900/30 border border-green-700/50 rounded-lg p-4 text-green-400 text-center">
                  ✓ Сообщение отправлено! Я свяжусь с вами в ближайшее время.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="bg-red-900/30 border border-red-700/50 rounded-lg p-4 text-red-400 text-center">
                  ✗ Ошибка отправки. Попробуйте позже или свяжитесь другим способом.
                </div>
              )}
            </form>
          </div>

          {/* Дополнительная информация */}
          <div className="space-y-6">
            {/* Время работы */}
            <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8">
              <h3 className="text-xl font-bold text-amber-400 mb-4">
                ⏰ Время работы
              </h3>
              <div className="space-y-3 text-gray-300">
                <p>Понедельник - Пятница: 10:00 - 20:00</p>
                <p>Суббота - Воскресенье: 12:00 - 18:00</p>
                <p className="text-sm text-gray-400 mt-4">
                  * Возможна запись на удобное для вас время по предварительной договоренности
                </p>
              </div>
            </div>

            {/* Способы связи */}
            <div className="bg-gray-900/50 border border-amber-900/30 rounded-lg p-8">
              <h3 className="text-xl font-bold text-amber-400 mb-4">
                📱 Другие способы связи
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-300">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="font-medium">tarot@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <span className="text-2xl">💬</span>
                  <div>
                    <p className="text-sm text-gray-400">Telegram</p>
                    <p className="font-medium">@planettarot</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Важная информация */}
            <div className="bg-gradient-to-r from-amber-900/20 to-purple-900/20 border border-amber-900/30 rounded-lg p-8">
              <h3 className="text-xl font-bold text-amber-400 mb-4">
                ℹ️ Важно
              </h3>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Все консультации строго конфиденциальны</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Отвечаю на сообщения в течение 24 часов</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Оплата принимается после согласования деталей</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Возможна онлайн-консультация через видеосвязь</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Примечание для разработчика */}
        <div className="mt-12 bg-blue-900/20 border border-blue-700/30 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-3">
            💡 Для разработчика:
          </h3>
          <p className="text-gray-300 text-sm">
            В будущем форма будет отправлять данные на FastAPI бэкенд. 
            Нужно реализовать:
          </p>
          <ul className="mt-3 space-y-2 text-gray-400 text-sm">
            <li>• POST /api/contact endpoint на бэкенде</li>
            <li>• Валидацию данных через Pydantic</li>
            <li>• Отправку email через SMTP или email-сервис</li>
            <li>• Сохранение заявок в PostgreSQL</li>
            <li>• Защиту от спама (reCAPTCHA)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
