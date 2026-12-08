# SHOP.CO

Учебный интернет-магазин одежды: **статический фронтенд** на HTML, SCSS и JavaScript + **REST API** на FastAPI и SQLite.

Проект повторяет макет SHOP.CO: главная страница, каталог, страница товара, корзина и регистрация. Фронтенд уже загружает каталог и карточку товара с бэкенда, а авторизация и корзина пока реализованы только на уровне API.

> **Статус:** в разработке. Каталог и страница товара работают с API; корзина, авторизация и фильтры на фронтенде — в планах.

### Что понадобится

| Инструмент | Зачем |
|------------|-------|
| **Python 3.10+** | бэкенд на FastAPI (проверено на 3.15) |
| **Node.js + Sass** | только если правите `.scss` (необязательно) |


## Структура репозитория

```
SHOP.CO/
├── frontend/
│   ├── pages/
│   │   └── home · category · product · cart · registration
│   ├── js/
│   │   ├── productsAPI.js     запросы к API (здесь задан API_URL)
│   │   ├── products.js        рендер каталога, товара и блока «You might also like»
│   │   └── btn.js             выбор цвета/размера и счётчик количества
│   ├── style/                 SCSS-исходники и собранные CSS + source maps
│   │   └── home/  category/  product/  cart/  auth/
│   └── img/                   SVG-ассеты макета (логотип, иконки, фото товаров)
│
├── backend/
│   └── classmates-backend/
│       ├── README.md          краткое описание бэкендов
│       └── clothes-shop/
│           ├── app/           main.py · models.py · schemas.py · seed.py ·
│           │                  security.py · deps.py · config.py · routers/
│           ├── static/images/ 1.png … 9.png — картинки первых товаров
│           ├── requirements.txt
│           ├── run.bat        запуск на Windows
│           ├── run.sh         запуск на macOS / Linux
│           ├── IMAGES.md      таблица «товар → картинка»
│           └── shop.db        SQLite, создаётся при первом запуске
│
├── .vscode/settings.json      порт Live Server (5501)
└── README.md
```

## Страницы

| Страница | Что на ней | Источник данных |
|----------|------------|-----------------|
| [home.html](frontend/pages/home.html) | баннер, бренды, «New Arrivals», стили одежды, отзывы, подписка | статический HTML |
| [category.html](frontend/pages/category.html) | фильтры, сетка товаров (9 на страницу), пагинация, хлебные крошки | `GET /products` |
| [product.html](frontend/pages/product.html) | фото, рейтинг, цена и скидка, описание, цвета, размеры, количество, «Add to Cart», похожие товары | `GET /products/{id}`, `GET /products` |
| [cart.html](frontend/pages/cart.html) | таблица товаров, промокод, итоги заказа | статический HTML (`cart.js` ещё нет) |
| [registration.html](frontend/pages/registration.html) | шапка и логотип | — |