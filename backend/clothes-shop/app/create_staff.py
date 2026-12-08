"""Создание служебного аккаунта из консоли."""

import argparse
from getpass import getpass

from pydantic import ValidationError
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from .database import SessionLocal, init_db
from .models import Role, User
from .schemas import RegisterIn
from .security import hash_password


def main() -> None:
    parser = argparse.ArgumentParser(description="Создать аккаунт менеджера или администратора")
    parser.add_argument("role", choices=(Role.MANAGER.value, Role.ADMIN.value))
    parser.add_argument("email")
    parser.add_argument("name")
    args = parser.parse_args()

    password = getpass("Пароль (6–72 символа): ")
    if password != getpass("Повторите пароль: "):
        parser.error("Пароли не совпадают")

    try:
        data = RegisterIn(email=args.email, name=args.name.strip(), password=password)
    except ValidationError as error:
        messages = [f"{issue['loc'][0]}: {issue['msg']}" for issue in error.errors(include_input=False)]
        parser.error("\n".join(messages))

    init_db()
    email = data.email.lower()
    with SessionLocal() as db:
        db.add(User(email=email, name=data.name, password_hash=hash_password(data.password), role=args.role))
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            if db.scalar(select(User.id).where(User.email == email)) is not None:
                parser.error("Пользователь с таким email уже существует")
            raise

    print(f"Создан аккаунт {args.role}: {email}")


if __name__ == "__main__":
    main()
