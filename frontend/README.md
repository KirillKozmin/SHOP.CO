# SHOP.CO — фронтенд на React

Магазин одежды на React + Vite. Роутинг и структура папок сделаны по образцу проекта `2026-12-05_router`: `createBrowserRouter`, `RouterProvider`, общий `Layout` с `Outlet`, отдельные `app/context`, `app/providers`, `lib/userStorage` и страницы авторизации.

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.

## Настройки (.env)

Приложение использует только одну переменную окружения — адрес бэкенда:

```env
VITE_BACKEND_URL=http://localhost:8000
```

Скопируйте `.env.example` в `.env` и укажите свой адрес. Остальные настройки заданы в коде: пути API — в `components/products/ProductsAPI.js` и `components/products/helpers.js`, лимиты каталога — в `pages/CategoryPage.jsx`, похожие товары — в `widgets/RelatedProducts.jsx`, товар по умолчанию — в `pages/ProductPage.jsx`, title и favicon — в `index.html`.

Бэкенд запускается из папки `backend/clothes-shop`:

```bash
uvicorn app.main:app --reload --port 8000
```

## Шрифты

- **Satoshi** — основной шрифт: `public/fonts/Satoshi-Regular.woff2`, `Satoshi-Medium.woff2`, `Satoshi-Bold.woff2`, `Satoshi-Black.woff2`.
- **Integral CF** — для заголовков с `font-weight: 800` и выше: `public/fonts/IntegralCF-Heavy.woff2`.

`@font-face` подключён в `src/index.css`: `body` использует Satoshi, а все правила с `font-weight: 800` переключаются на `"Integral CF", "Satoshi", sans-serif`.

Файлы добавлены для учебного проекта. Satoshi распространяется по лицензии ITF Free Font License. Integral CF — коммерческий шрифт Connary Fagen; для коммерческого использования нужна отдельная лицензия.

## Команды

- `npm run dev` — dev-сервер с HMR;
- `npm run build` — production-сборка в `dist`;
- `npm run preview` — предпросмотр собранного приложения;
- `npm run lint` — ESLint.

## Маршруты

| Путь | Страница |
| --- | --- |
| `/` | Главная |
| `/category` (`/cat`) | Каталог |
| `/product/:id` | Карточка товара, `id` по умолчанию — `12` |
| `/cart` | Корзина |
| `/registration` (`/reg`) | Регистрация |
| `/login` (`/auth`) | Вход |

## Структура

```text
src/
├── app/
│   ├── context/AuthContext.js       # контекст пользователя
│   ├── layout/Layout.jsx            # header + <main> + footer, Outlet
│   ├── providers/AuthProvider.jsx   # провайдер авторизации
│   └── router/
│       ├── router.jsx               # createBrowserRouter и маршруты
│       └── ScrollToTop.jsx
├── components/
│   ├── catalog/
│   │   ├── CatalogFilters/
│   │   └── CatalogPagination/
│   ├── products/
│   │   ├── ProductCard/
│   │   ├── ProductPurchase/
│   │   ├── ProductsAPI.js
│   │   ├── constants.js
│   │   └── helpers.js
│   └── users/
│       ├── UsersApi.js
│       └── UsersForm/
│           ├── LoginForm.jsx
│           └── RegistrationForm.jsx
├── lib/
│   └── userStorage.js               # user и accessToken в localStorage
├── pages/
│   ├── HomePage.jsx
│   ├── CategoryPage.jsx
│   ├── ProductPage.jsx
│   ├── CartPage.jsx
│   ├── RegistrationPage.jsx
│   └── LoginPage.jsx
├── widgets/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── RelatedProducts.jsx
│   └── Toast.jsx                    # всплывающее уведомление
├── index.css                        # шрифты и глобальные стили
└── main.jsx                         # AuthProvider + RouterProvider
```

Из примера перенесена именно архитектура роутинга и авторизации. Домен Avito (`ads`, `categories`) не копировался, потому что у SHOP.CO другой бэкенд и другие сущности: вместо него в `components` лежат товары, каталог и пользователи.

## Авторизация

- регистрация и вход работают через `/auth/register` и `/auth/login`;
- после входа `accessToken` и пользователь сохраняются в `localStorage`;
- после перезагрузки `Layout` восстанавливает пользователя из `userStorage`;
- в шапке появляется `LogOut`, а иконка профиля ведёт на `/login`, пока пользователь не вошёл.

## Что перенесено

- главная страница: hero, бренды, New Arrivals, Top Selling, стили одежды, отзывы;
- каталог: загрузка товаров с API, пагинация, выбор цвета и размера;
- карточка товара: данные с API, выбор цвета/размера, количество, отзывы, похожие товары;
- кнопка «Add to Cart» показывает toast с названием добавленного товара;
- корзина — статичная, как в исходной вёрстке;
- регистрация и вход — формы, контекст и `localStorage`;
- header/footer подключены через `app/layout/Layout.jsx`.
