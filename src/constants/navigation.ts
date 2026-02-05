// КОНСТАНТЫ НАВИГАЦИИ
// Здесь мы храним все маршруты сайта в одном месте.
// Это облегчает поддержку - если нужно изменить URL, меняем только здесь.

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Главная",
    href: "/",
    description: "О практике таро",
  },
  {
    label: "Расклады таро",
    href: "/rasklady",
    description: "Услуги таро-раскладов",
  },
  {
    label: "Ритуалы",
    href: "/ritualy",
    description: "Магические ритуалы",
  },
  {
    label: "Рунические ставы",
    href: "/runy",
    description: "Рунические практики",
  },
  {
    label: "Статьи",
    href: "/articles",
    description: "Блог и статьи",
  },
  {
    label: "Контакты",
    href: "/contacts",
    description: "Связаться со мной",
  },
];
