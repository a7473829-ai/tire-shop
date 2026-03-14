# 🏎️ TORQ Tyres — Интернет-магазин автомобильных шин

Современный e-commerce магазин на **Next.js 14 + TypeScript + Tailwind CSS**.

---

## 📁 Структура проекта

```
src/
├── app/
│   ├── page.tsx                  # Главная страница
│   ├── layout.tsx                # Root layout (Header, Footer, SEO)
│   ├── globals.css               # Глобальные стили
│   ├── not-found.tsx             # 404 страница
│   ├── catalog/
│   │   ├── page.tsx              # Страница каталога (сервер)
│   │   └── CatalogClient.tsx     # Каталог с фильтрами (клиент)
│   ├── product/[id]/
│   │   ├── page.tsx              # Карточка товара
│   │   └── OrderModal.tsx        # Модалка заказа
│   ├── about/page.tsx            # О компании
│   ├── delivery/page.tsx         # Доставка и оплата
│   ├── contacts/
│   │   ├── page.tsx              # Контакты
│   │   └── ContactForm.tsx       # Форма обратной связи
│   ├── admin/page.tsx            # Форма добавления товара
│   └── api/products/route.ts     # API: GET/POST товары
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── catalog/
│       ├── TireCard.tsx          # Карточка шины
│       ├── TireVisual.tsx        # SVG-иллюстрация шины
│       └── CatalogFilters.tsx    # Панель фильтров
├── data/
│   └── tires.json                # База данных (JSON-файл)
├── lib/
│   └── tires.ts                  # Утилиты для работы с данными
└── types/
    └── tire.ts                   # TypeScript типы
```

---

## 🚀 Локальный запуск

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev

# Открыть в браузере:
# http://localhost:3000
```

---

## ☁️ Деплой на Vercel — пошаговая инструкция

### Шаг 1: Создайте Git-репозиторий

```bash
git init
git add .
git commit -m "Initial commit: TORQ Tyres shop"
```

Создайте репозиторий на [github.com](https://github.com) и загрузите:

```bash
git remote add origin https://github.com/YOUR_USERNAME/tire-shop.git
git branch -M main
git push -u origin main
```

### Шаг 2: Подключите Vercel

1. Перейдите на [vercel.com](https://vercel.com) и войдите через GitHub
2. Нажмите **"Add New Project"**
3. Выберите ваш репозиторий `tire-shop`
4. Нажмите **"Deploy"** — настройки определятся автоматически

Vercel автоматически определит Next.js и применит правильную конфигурацию.

### Шаг 3: ⚠️ Важно для записи товаров (API /admin)

На Vercel файловая система **read-only** — это значит, что `POST /api/products` 
(запись в `tires.json`) работает **только в dev-режиме**.

**Варианты решения для продакшена:**

#### Вариант A: Vercel KV (Redis) — рекомендуется
```bash
npm install @vercel/kv
```
В `api/products/route.ts` заменить `fs.readFileSync/writeFileSync` на `kv.get/kv.set`.

#### Вариант B: MongoDB Atlas (бесплатно)
```bash
npm install mongoose
```
Добавить переменную окружения в Vercel:
```
MONGODB_URI=mongodb+srv://...
```

#### Вариант C: PlanetScale (MySQL) / Neon (PostgreSQL)
Аналогично — добавить connection string в env.

> **Для демо и просмотра** деплой работает полностью — все 8 товаров отображаются,  
> фильтры, карточки, страницы работают. Добавление новых через `/admin` — только локально.

### Шаг 4: Кастомный домен (опционально)

В дашборде Vercel: **Project → Settings → Domains → Add domain**

---

## 📄 Страницы

| Путь | Описание |
|------|----------|
| `/` | Главная с hero, хитами продаж, преимуществами |
| `/catalog` | Каталог с фильтрами (цена, бренд, размер, сезон) |
| `/product/[id]` | Карточка товара с формой заказа |
| `/about` | О компании, история, команда |
| `/delivery` | Доставка, оплата, гарантия |
| `/contacts` | Контакты, форма обратной связи |
| `/admin` | Добавление нового товара (без БД) |
| `/api/products` | REST API GET/POST |

---

## 🎨 Дизайн-система

- **Палитра:** Carbon Black + Ember Orange (`#f4511e`) + Cream
- **Шрифты:** Barlow Condensed (заголовки) + Barlow (текст) + DM Mono (моно)
- **Компоненты:** Tire Visual SVG, Filter Sidebar, Order Modal

---

## ✏️ Как добавить товар

### Вариант 1: Вручную в JSON
Откройте `src/data/tires.json` и добавьте объект по образцу существующих.

### Вариант 2: Через веб-форму (только локально)
Перейдите на [http://localhost:3000/admin](http://localhost:3000/admin) и заполните форму.

### Вариант 3: Через API
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "WinterContact TS 870",
    "brand": "Continental",
    "price": 9500,
    "width": 205,
    "profile": 55,
    "diameter": 16,
    "season": "winter",
    "description": "Надёжная зимняя шина"
  }'
```

---

## 🛠️ Технологии

- **Next.js 14** (App Router, SSG, Server Components)
- **TypeScript** — строгая типизация
- **Tailwind CSS** — утилитарные стили
- **Lucide React** — иконки
- **JSON** — хранение данных без БД

---

## 📦 Билд для продакшена

```bash
npm run build
npm start
```
