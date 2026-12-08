import { PRODUCT_IMAGES } from './constants'

function staticImageUrl(file) {
    return import.meta.env.VITE_BASE_URL + "static/images/" + file;
}

// Если image — числовой id, картинка лежит на бэкенде. Иначе берём SVG из public.
export function getProductImage(product) {
    return Number(product.image) <= 9
        ? staticImageUrl(`${product.image}.png`)
        : `/img/${PRODUCT_IMAGES[product.name] || "T-SHIRT WITH TAPE DETAILS.svg"}`;
}

// Оценка округляется до половины звезды (3, 3.5, 4, 4.5, 5).
export function getRatingImage(rating) {
    const value = Math.min(5, Math.max(3, Math.round(Number(rating) * 2) / 2));
    return `/img/estimation${value}.svg`;
}

export function formatRating(rating) {
    return Number(rating).toFixed(1);
}