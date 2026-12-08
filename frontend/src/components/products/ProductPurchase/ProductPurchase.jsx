import { useState } from 'react'
import { COLOR_VALUES } from '../constants'
import { useToast } from '../../../lib/useToast'
import Toast from '../../../widgets/toast/Toast'
import './ProductPurchase.scss'

// Выбор цвета, размера и количества + кнопка «Add to Cart».
// Компонент монтируется с key={product.id}, поэтому состояние сбрасывается на новом товаре.
export function ProductPurchase({ product }) {
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [selectedSize, setSelectedSize] = useState(
        product.sizes.includes("Large") ? "Large" : product.sizes[0]
    );
    const [quantity, setQuantity] = useState(1);
    const { toast, showToast, closeToast } = useToast();

    const handleAddToCart = () => {
        showToast("Товар добавлен в корзину");
    };

    return (
        <>
            <hr className="product__separator" />
            <p className="product__option-title">Select Colors</p>
            <div className="product__colors">
                {product.colors.map((color) => (
                    <button
                        key={color}
                        className={`product__color ${selectedColor === color ? "product__color-selected" : ""}`}
                        type="button"
                        style={{ backgroundColor: COLOR_VALUES[color] || "#cccccc" }}
                        data-color={color}
                        aria-label={color}
                        onClick={() => setSelectedColor(color)}
                    >
                        {selectedColor === color ? <img src="/img/Frame (4).svg" alt="✓" /> : null}
                    </button>
                ))}
            </div>
            <hr className="product__separator" />
            <p className="product__option-title">Choose Size</p>
            <div className="product__sizes">
                {product.sizes.map((size) => (
                    <button
                        key={size}
                        className={`product__size ${selectedSize === size ? "product__size-selected" : ""}`}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                    >
                        {size}
                    </button>
                ))}
            </div>
            <hr className="product__separator" />
            <div className="product__actions">
                <div className="product__quantity">
                    <button
                        className="product__quantity-button product__quantity-minus"
                        type="button"
                        aria-label="Уменьшить количество"
                        disabled={quantity === 1}
                        onClick={() => setQuantity((value) => value - 1)}
                    >
                        <img src="/img/minus.svg" alt="" />
                    </button>
                    <p className="product__quantity-value" aria-live="polite">{quantity}</p>
                    <button
                        className="product__quantity-button product__quantity-plus"
                        type="button"
                        aria-label="Увеличить количество"
                        onClick={() => setQuantity((value) => value + 1)}
                    >
                        <img src="/img/plus.svg" alt="" />
                    </button>
                </div>
                <button className="product__add-to-cart" type="button" onClick={handleAddToCart}>Add to Cart</button>
            </div>
            <Toast key={toast.key} message={toast.message} onClose={closeToast} />
        </>
    );
}