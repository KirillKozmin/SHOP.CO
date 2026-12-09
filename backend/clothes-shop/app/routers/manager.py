"""Личный список карточек, редактирование и отправка на модерацию."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, update
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import require_manager
from ..models import Product, ProductStatus, User, pack_list
from ..schemas import ManagedProductOut, ProductIn

router = APIRouter(prefix="/manager/products", tags=["Карточки менеджера"])
EDITABLE_STATUSES = (ProductStatus.DRAFT, ProductStatus.REJECTED)


def product_fields(data: ProductIn) -> dict[str, object]:
    fields = data.model_dump()
    fields["alt"] = data.alt or data.name
    fields["colors"] = pack_list(data.colors)
    fields["sizes"] = pack_list(data.sizes)
    return fields


def get_own_product(db: Session, manager: User, product_id: int) -> Product:
    product = db.scalar(select(Product).where(Product.id == product_id, Product.manager_id == manager.id))
    if product is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Карточка не найдена")
    return product


def change_own_product(
    db: Session, manager: User, product_id: int, changes: dict[str, object], conflict_detail: str
) -> ManagedProductOut:
    result = db.execute(
        update(Product)
        .where(
            Product.id == product_id,
            Product.manager_id == manager.id,
            Product.status.in_(EDITABLE_STATUSES),
        )
        .values(**changes)
    )
    product = get_own_product(db, manager, product_id)
    if result.rowcount == 0:
        raise HTTPException(status.HTTP_409_CONFLICT, conflict_detail)
    response = ManagedProductOut.model_validate(product)
    db.commit()
    return response


@router.get("", response_model=list[ManagedProductOut])
def list_products(manager: User = Depends(require_manager), db: Session = Depends(get_db)):
    return db.scalars(select(Product).where(Product.manager_id == manager.id).order_by(Product.id.desc())).all()


@router.post("", response_model=ManagedProductOut, status_code=status.HTTP_201_CREATED)
def create_product(data: ProductIn, manager: User = Depends(require_manager), db: Session = Depends(get_db)):
    product = Product(**product_fields(data), manager_id=manager.id, status=ProductStatus.DRAFT, rating=0)
    db.add(product)
    db.flush()
    response = ManagedProductOut.model_validate(product)
    db.commit()
    return response


@router.get("/{product_id}", response_model=ManagedProductOut)
def get_product(product_id: int, manager: User = Depends(require_manager), db: Session = Depends(get_db)):
    return get_own_product(db, manager, product_id)


@router.put("/{product_id}", response_model=ManagedProductOut)
def update_product(
    product_id: int, data: ProductIn, manager: User = Depends(require_manager), db: Session = Depends(get_db)
):
    return change_own_product(
        db, manager, product_id, product_fields(data), "Редактировать можно черновики и отклонённые карточки"
    )


@router.post("/{product_id}/submit", response_model=ManagedProductOut)
def submit_product(product_id: int, manager: User = Depends(require_manager), db: Session = Depends(get_db)):
    return change_own_product(
        db,
        manager,
        product_id,
        {"status": ProductStatus.PENDING, "rejection_reason": None},
        "Отправить на модерацию можно черновики и отклонённые карточки",
    )
