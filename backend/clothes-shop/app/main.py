"""Точка входа. Запуск: uvicorn app.main:app --reload --port 8000"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles

from .config import STATIC_DIR
from .database import init_db
from .routers import admin, auth, cart, manager, products
from .security import get_jwt_key


@asynccontextmanager
async def lifespan(app: FastAPI):
    get_jwt_key()
    init_db()
    yield


app = FastAPI(
    title="SHOP.CO — бэкенд магазина одежды",
    description=(
        "Учебный бэкенд: каталог (пагинация + фильтры + сортировка), регистрация/вход, корзина, роли, модерация товаров и блокировка пользователей.\n\n"
        "**Как проверить корзину в Swagger:** выполните `POST /auth/register`, скопируйте `accessToken`, "
        "нажмите кнопку **Authorize** справа вверху и вставьте токен."
    ),
    lifespan=lifespan,
)

# CORS: разрешаем запросы с любого адреса, чтобы фронтенд (например, localhost:5173) мог ходить к бэку
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

STATIC_DIR.mkdir(exist_ok=True)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

app.include_router(auth.router)
app.include_router(products.router)
app.include_router(cart.router)
app.include_router(manager.router)
app.include_router(admin.router)


@app.get("/", include_in_schema=False)
def root():
    return RedirectResponse("/docs")
