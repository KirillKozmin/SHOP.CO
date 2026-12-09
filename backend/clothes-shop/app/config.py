"""Настройки приложения. Для учебного стенда хватает значений по умолчанию."""

import os
from pathlib import Path

# Корень проекта (папка clothes-shop)
BASE_DIR = Path(__file__).resolve().parent.parent

# Файл базы данных SQLite — создаётся сам при первом запуске.
# Хотите чистую базу — удалите shop.db и перезапустите сервер.
DATABASE_URL = f"sqlite:///{BASE_DIR / 'shop.db'}"

SECRET_KEY = os.getenv("SECRET_KEY")
JWT_KEY_FILE = BASE_DIR / ".jwt-key"
JWT_ALGORITHM = "HS256"
JWT_AUDIENCE = "classmates-clothes-shop"
ACCESS_TOKEN_EXPIRE_HOURS = 24

STATIC_DIR = BASE_DIR / "static"
