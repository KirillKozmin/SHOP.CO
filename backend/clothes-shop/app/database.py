"""Подключение к базе данных (SQLite через SQLAlchemy)."""

from collections.abc import Iterator

from sqlalchemy import create_engine, inspect
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from .config import DATABASE_URL

# check_same_thread=False нужен SQLite, потому что FastAPI работает в нескольких потоках
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine, autoflush=False)


class Base(DeclarativeBase):
    """Базовый класс для всех таблиц."""


def init_db() -> None:
    """Создаёт таблицы, обновляет существующую базу и при первом запуске наполняет каталог."""
    from .seed import seed

    with engine.begin() as connection:
        connection.exec_driver_sql("BEGIN IMMEDIATE")
        Base.metadata.create_all(connection)
        for table, additions in (
            ("users", {
                "role": "VARCHAR(20) NOT NULL DEFAULT 'user'",
                "is_blocked": "BOOLEAN NOT NULL DEFAULT 0",
            }),
            ("products", {
                "manager_id": "INTEGER REFERENCES users (id)",
                "status": "VARCHAR(20) NOT NULL DEFAULT 'published'",
                "rejection_reason": "TEXT",
            }),
        ):
            existing = {column["name"] for column in inspect(connection).get_columns(table)}
            for name, definition in additions.items():
                if name not in existing:
                    connection.exec_driver_sql(f"ALTER TABLE {table} ADD COLUMN {name} {definition}")

        with Session(bind=connection) as db:
            seed(db)
            db.flush()


def get_db() -> Iterator[Session]:
    """Зависимость FastAPI: выдаёт сессию БД на время запроса и закрывает её."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
