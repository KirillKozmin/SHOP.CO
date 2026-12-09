"""Хеширование паролей и JWT-токены."""

import hashlib
import hmac
import os
from datetime import datetime, timedelta, timezone
from functools import lru_cache
from pathlib import Path
from secrets import token_hex
from tempfile import NamedTemporaryFile

import jwt

from .config import ACCESS_TOKEN_EXPIRE_HOURS, JWT_ALGORITHM, JWT_AUDIENCE, JWT_KEY_FILE, SECRET_KEY


@lru_cache(maxsize=1)
def get_jwt_key() -> str:
    if SECRET_KEY is not None:
        if len(SECRET_KEY.encode()) < 32 or SECRET_KEY == "dev-secret-key-change-me-in-production-0123456789":
            raise RuntimeError("Укажите новый случайный SECRET_KEY длиной от 32 байт")
        return SECRET_KEY

    try:
        return JWT_KEY_FILE.read_text().strip()
    except FileNotFoundError:
        pass

    # Публикуем только записанный ключ. При одновременном запуске первый файл остаётся общим.
    with NamedTemporaryFile(mode="w", dir=JWT_KEY_FILE.parent, prefix=".jwt-key-", delete=False) as file:
        temporary_key = Path(file.name)
        file.write(token_hex(32))
    try:
        os.link(temporary_key, JWT_KEY_FILE)
    except FileExistsError:
        pass
    finally:
        temporary_key.unlink()
    return JWT_KEY_FILE.read_text().strip()


def hash_password(password: str) -> str:
    """Пароль никогда не хранят как есть — только хеш с солью (scrypt из стандартной библиотеки)."""
    salt = os.urandom(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return f"{salt.hex()}${digest.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    salt_hex, digest_hex = stored_hash.split("$")
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt_hex), n=2**14, r=8, p=1)
    return hmac.compare_digest(digest.hex(), digest_hex)


def create_access_token(user_id: int) -> str:
    """Создаёт JWT: внутри id пользователя (sub) и время жизни (exp)."""
    expires = datetime.now(timezone.utc) + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    return jwt.encode(
        {"sub": str(user_id), "exp": expires, "aud": JWT_AUDIENCE}, get_jwt_key(), algorithm=JWT_ALGORITHM
    )


def decode_access_token(token: str) -> int:
    """Возвращает id пользователя из токена. Бросает jwt.PyJWTError, если токен плохой или просрочен."""
    payload = jwt.decode(
        token,
        get_jwt_key(),
        algorithms=[JWT_ALGORITHM],
        audience=JWT_AUDIENCE,
        options={"require": ["sub", "exp"]},
    )
    return int(payload["sub"])
