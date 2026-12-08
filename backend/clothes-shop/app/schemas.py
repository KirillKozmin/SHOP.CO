"""Схемы запросов и ответов (то, что видит фронтенд).

В JSON все поля в camelCase (accessToken, oldPrice), в Python-коде — snake_case.
Перевод между ними делает alias_generator=to_camel.
"""

import re
from typing import Literal

from pydantic import AnyHttpUrl, BaseModel, ConfigDict, EmailStr, Field, TypeAdapter, field_validator, model_validator
from pydantic.alias_generators import to_camel

from .constants import COLORS, SIZES
from .models import ProductStatus, Role, unpack_list


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, from_attributes=True)


# ---------- Авторизация ----------


class RegisterIn(CamelModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=72, description="Минимум 6 символов")
    name: str = Field(min_length=1, max_length=100)


class LoginIn(CamelModel):
    email: EmailStr
    password: str


class UserOut(CamelModel):
    id: int
    email: str
    name: str
    role: Role
    is_blocked: bool


class AuthOut(CamelModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ---------- Товары ----------


class ProductOut(CamelModel):
    id: int
    name: str
    image: str
    alt: str
    description: str
    category: str
    dress_style: str
    price: float
    old_price: float | None
    discount: int | None = Field(description="Скидка в %, null если скидки нет")
    rating: float
    reviews_count: int
    colors: list[str]
    sizes: list[str]

    @field_validator("colors", "sizes", mode="before")
    @classmethod
    def split_list(cls, value):
        # В БД список лежит строкой ',red,blue,', наружу отдаём настоящий массив
        return unpack_list(value) if isinstance(value, str) else value


class ProductPage(CamelModel):
    items: list[ProductOut]
    total: int = Field(description="Сколько товаров всего подошло под фильтры")
    page: int
    limit: int
    pages: int = Field(description="Сколько всего страниц")


# ---------- Управление карточками ----------

http_image = TypeAdapter(AnyHttpUrl)


class ProductIn(CamelModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True, allow_inf_nan=False)

    name: str = Field(min_length=1, max_length=200)
    image: str = Field(min_length=1, max_length=500, description="Номер локального PNG или полный URL http(s)")
    description: str = Field(min_length=1, max_length=5000)
    price: float = Field(strict=True, gt=0, le=1_000_000_000)
    category: Literal["T-shirts", "Shirts", "Shorts", "Hoodie", "Jeans"]
    dress_style: Literal["Casual", "Formal", "Party", "Gym"]
    alt: str | None = Field(default=None, min_length=1, max_length=200)
    old_price: float | None = Field(default=None, strict=True, gt=0, le=1_000_000_000)
    colors: list[str] = Field(min_length=1, max_length=len(COLORS))
    sizes: list[str] = Field(min_length=1, max_length=len(SIZES))

    @field_validator("colors", "sizes")
    @classmethod
    def validate_options(cls, values, info):
        allowed = COLORS if info.field_name == "colors" else SIZES
        if any(value not in allowed for value in values) or len(set(values)) != len(values):
            raise ValueError(f"Допустимые значения без повторов: {', '.join(allowed)}")
        return values

    @model_validator(mode="after")
    def validate_old_price(self):
        if self.old_price is not None and self.old_price <= self.price:
            raise ValueError("Цена до скидки должна быть выше текущей цены")
        return self


    @field_validator("image")
    @classmethod
    def validate_image(cls, value: str) -> str:
        if re.fullmatch(r"[1-9][0-9]*", value):
            return value
        url = str(http_image.validate_python(value))
        if len(url) > 500:
            raise ValueError("URL изображения должен быть длиной до 500 символов")
        return url


class ManagedProductOut(ProductOut):
    manager_id: int
    status: ProductStatus
    rejection_reason: str | None


class ProductReviewIn(CamelModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    decision: Literal["approve", "reject"]
    reason: str | None = Field(default=None, min_length=1, max_length=1000)

    @model_validator(mode="after")
    def validate_reason(self):
        if self.decision == "approve" and self.reason is not None:
            raise ValueError("Причину можно указать при отклонении карточки")
        return self


class UserBlockIn(CamelModel):
    model_config = ConfigDict(extra="forbid")

    is_blocked: bool = Field(strict=True)


# ---------- Корзина ----------


class CartItemCreate(CamelModel):
    product_id: int
    size: str
    color: str
    quantity: int = Field(default=1, ge=1, le=99)


class CartItemUpdate(CamelModel):
    quantity: int = Field(ge=1, le=99, description="Чтобы убрать товар — DELETE /cart/items/{id}")


class CartItemOut(CamelModel):
    id: int = Field(description="id строки корзины (не путать с productId)")
    product_id: int
    size: str
    color: str
    quantity: int
    line_total: float = Field(description="price * quantity")
    product: ProductOut


class CartOut(CamelModel):
    items: list[CartItemOut]
    items_count: int = Field(description="Сумма quantity по всем строкам (число в значке корзины)")
    subtotal: float = Field(description="Сумма по ценам до скидки")
    discount: float = Field(description="На сколько уменьшилась сумма из-за скидок на товары")
    delivery_fee: float
    total: float = Field(description="subtotal - discount + deliveryFee")
