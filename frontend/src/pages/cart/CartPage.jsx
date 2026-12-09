import { useState } from 'react'
import { useToast } from '../../lib/useToast'
import Toast from '../../widgets/toast/Toast'
import './CartPage.scss'

export function CartPage() {
    const [promoCode, setPromoCode] = useState("");
    const { toast, showToast, closeToast } = useToast();

    const handleApplyPromo = () => {
        if (!promoCode.trim()) {
            showToast("Введите промокод");
            return;
        }

        showToast("Промокод применён");
    };

    const handleCheckout = () => {
        showToast("Оформление заказа пока недоступно");
    };

    return (
        <>
            <section className="product">
                <div className="product__header">
                    <div className="product__divider">
                        <hr className="product__divider-line" />
                        <div className="breadcrumbs">
                            <p className="breadcrumbs__item">Home</p>
                            <img src="/img/arrow to the right.svg" className="breadcrumbs__arrow" alt="" />
                            <a className="breadcrumbs__item breadcrumbs__item-сurrent">Casual</a>
                        </div>
                    </div>
                </div>
            </section>
            <section className="cart">
                <div className="cart__container">
                    <div className="cart__heading-container">
                        <h2 className="cart__heading">YOUR CART</h2>
                    </div>
                    <div className="cart__product-summary">
                        <div className="cart__product">
                        </div>
                        <div className="cart__summary">
                            <h3>Order Summary</h3>
                            <div className="cart__order-summary">
                                <div className="cart__subtotal">
                                    <p>Subtotal</p>
                                    <p>$565</p>
                                </div>
                                <div className="cart__discount">
                                    <p>Discount (-20%)</p>
                                    <p>-$113</p>
                                </div>
                                <div className="cart__delivery">
                                    <p>Delivery Fee</p>
                                    <p>$15</p>
                                </div>
                                <hr className="cart__line" />
                                <div className="cart__total">
                                    <p>Total</p>
                                    <p>$467</p>
                                </div>
                            </div>
                            <div className="cart__promo">
                                <img src="/img/discount.svg" alt="" />
                                <input
                                    type="text"
                                    className="cart__input"
                                    placeholder="Add promo code"
                                    value={promoCode}
                                    onChange={(event) => setPromoCode(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter") handleApplyPromo();
                                    }}
                                />
                                <button className="cart__apply" type="button" onClick={handleApplyPromo}>Apply</button>
                            </div>
                            <button className="cart__btn-order" type="button" onClick={handleCheckout}>Go to Checkout <img src="/img/arrow two white.svg" alt="" /></button>
                        </div>
                    </div>
                </div>
            </section>
            <Toast key={toast.key} message={toast.message} onClose={closeToast} />
        </>
    );
}