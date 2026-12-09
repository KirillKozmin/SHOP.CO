// Соответствие названий товаров и локальных SVG-картинок.
export const PRODUCT_IMAGES = {
    "Polo with Contrast Trims": "Polo with Contrast Trims.svg",
    "T-shirt with Tape Details": "T-SHIRT WITH TAPE DETAILS.svg",
    "One Life Graphic T-shirt": "T-SHIRT WITH TAPE DETAILS.svg",
    "Faded Skinny Jeans": "FADED SKINNY JEANS.svg",
    "Classic Oxford Shirt": "CHECKERED SHIRT.svg",
    "Slim Fit Dress Shirt": "VERTICAL STRIPED SHIRT.svg",
    "Relaxed Hoodie": "T-SHIRT WITH TAPE DETAILS.svg",
    "Zip-Up Hoodie": "T-SHIRT WITH TAPE DETAILS.svg",
    "Oversized Graphic Hoodie": "T-SHIRT WITH TAPE DETAILS.svg",
    "Athletic Training Shorts": "LOOSE FIT BERMUDA SHORTS.svg",
    "Cargo Shorts": "LOOSE FIT BERMUDA SHORTS.svg",
    "Denim Shorts": "LOOSE FIT BERMUDA SHORTS.svg",
    "Straight Leg Jeans": "SKINNY FIT JEANS.svg",
    "Gym Performance T-shirt": "COURAGE GRAPHIC T-SHIRT.svg",
    "Party Sequin Shirt": "CHECKERED SHIRT.svg",
};

// Картинка на случай, если нужной SVG нет.
export const FALLBACK_IMAGE = "/img/T-SHIRT WITH TAPE DETAILS.svg";

// Цвета из API приходят названиями, а кнопке нужен обычный CSS-цвет.
export const COLOR_VALUES = {
    green: "#00c12b",
    red: "#f50606",
    yellow: "#f5dd06",
    orange: "#f57906",
    cyan: "#06caf5",
    blue: "#063af5",
    purple: "#7d06f5",
    pink: "#f506a4",
    white: "#ffffff",
    black: "#000000",
};

// Варианты карточки товара и классы из старой вёрстки.
export const PRODUCT_CARD_VARIANTS = {
    catalog: {
        card: "catalog__product",
        title: "catalog__product-title",
        rating: "catalog__product-rating",
        price: "catalog__product-price",
        oldPrice: "catalog__product-old-price",
        discount: "catalog__product-discount",
    },
    related: {
        card: "product-card__item",
        title: "product-card__title",
        rating: "product-card__rating",
        price: "product-card__prices",
        oldPrice: "product-card__price product-card__price-old",
        discount: "product-card__discount",
    },
};
