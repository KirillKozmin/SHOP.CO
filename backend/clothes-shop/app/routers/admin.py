"""Очередь модерации и управление доступом пользователей."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, update
from sqlalchemy.orm import Session, aliased

from ..database import get_db
from ..deps import ensure_active_user, require_admin
from ..models import Product, ProductStatus, Role, User
from ..schemas import ManagedProductOut, ProductReviewIn, UserBlockIn, UserOut

router = APIRouter(prefix="/admin", dependencies=[Depends(require_admin)], tags=["Администрирование"])


def get_review_product(db: Session, product_id: int) -> Product:
    product = db.scalar(
        select(Product).where(
            Product.id == product_id, Product.manager_id.is_not(None), Product.status != ProductStatus.DRAFT
        )
    )
    if product is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Карточка не найдена")
    return product


@router.get("/products", response_model=list[ManagedProductOut])
def list_pending_products(db: Session = Depends(get_db)):
    return db.scalars(select(Product).where(Product.status == ProductStatus.PENDING).order_by(Product.id)).all()


@router.get("/products/{product_id}", response_model=ManagedProductOut)
def get_product(product_id: int, db: Session = Depends(get_db)):
    return get_review_product(db, product_id)


@router.post("/products/{product_id}/review", response_model=ManagedProductOut)
def review_product(product_id: int, data: ProductReviewIn, db: Session = Depends(get_db)):
    new_status = ProductStatus.PUBLISHED if data.decision == "approve" else ProductStatus.REJECTED
    result = db.execute(
        update(Product)
        .where(
            Product.id == product_id, Product.manager_id.is_not(None), Product.status == ProductStatus.PENDING
        )
        .values(status=new_status, rejection_reason=data.reason)
    )
    product = get_review_product(db, product_id)
    if result.rowcount == 0:
        raise HTTPException(status.HTTP_409_CONFLICT, "Решение доступно только для карточки на модерации")
    response = ManagedProductOut.model_validate(product)
    db.commit()
    return response


@router.get("/users", response_model=list[UserOut])
def list_users(db: Session = Depends(get_db)):
    return db.scalars(select(User).order_by(User.id)).all()


@router.patch("/users/{user_id}", response_model=UserOut)
def change_block(
    user_id: int, data: UserBlockIn, admin: User = Depends(require_admin), db: Session = Depends(get_db)
):
    if user_id == admin.id and data.is_blocked:
        raise HTTPException(status.HTTP_409_CONFLICT, "Нельзя заблокировать свой аккаунт")

    # Проверяем администратора и меняем статус в одном запросе: два администратора
    # не могут одновременно заблокировать друг друга.
    actor = aliased(User)
    actor_is_active = select(actor.id).where(
        actor.id == admin.id, actor.role == Role.ADMIN, actor.is_blocked.is_(False)
    ).exists()
    result = db.execute(
        update(User)
        .where(User.id == user_id, actor_is_active)
        .values(is_blocked=data.is_blocked)
        .execution_options(synchronize_session=False)
    )
    if result.rowcount == 0:
        db.refresh(admin)
        ensure_active_user(admin)
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Пользователь не найден")
    response = UserOut.model_validate(db.get(User, user_id, populate_existing=True))
    db.commit()
    return response
