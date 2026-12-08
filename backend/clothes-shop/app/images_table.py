"""Таблица «номер картинки → товар» в Markdown.

Запуск из папки clothes-shop:  python -m app.images_table > IMAGES.md
Нужна, чтобы понимать, какую картинку под каким номером положить в static/images/.
"""

from sqlalchemy import select

from .config import STATIC_DIR
from .database import SessionLocal, init_db
from .models import Product, ProductStatus


def main() -> None:
    init_db()
    with SessionLocal() as db:
        products = db.scalars(
            select(Product).where(Product.status == ProductStatus.PUBLISHED).order_by(Product.id)
        ).all()

    print("# Какая картинка к какому товару\n")
    print("В поле `image` указан номер файла в `static/images/` или внешний URL.\n")
    print("| image | Картинка | Название | Категория | Стиль |")
    print("|------:|----------|----------|-----------|-------|")
    for product in products:
        name = product.name.replace("|", "\\|")  # символ «|» в названии ломает колонки таблицы
        image = product.image.replace("|", r"\|")
        if product.image.isdecimal():
            filename = f"{product.image}.png"
            picture = f"✅ {filename}" if (STATIC_DIR / "images" / filename).is_file() else "—"
        else:
            picture = "Внешний URL"
        print(f"| {image} | {picture} | {name} | {product.category} | {product.dress_style} |")


if __name__ == "__main__":
    main()
