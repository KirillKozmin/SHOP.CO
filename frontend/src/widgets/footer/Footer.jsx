import { useState } from 'react'
import { useToast } from '../../lib/useToast'
import Toast from '../toast/Toast'
import './Footer.scss'

export function Footer() {
    const [email, setEmail] = useState("");
    const { toast, showToast, closeToast } = useToast();

    const handleSubscribe = () => {
        const value = email.trim();

        if (!value) {
            showToast("Введите email");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(value)) {
            showToast("Введите корректный email");
            return;
        }

        showToast("Вы подписаны на рассылку");
        setEmail("");
    };

    return (
        <footer className="footer">
            <div className="footer__tablet">
                <h5>STAY UPTO DATE ABOUT <br />
                    OUR LATEST OFFERS</h5>
                <div className="footer__form">
                    <img className="footer__letter" src="/img/letter.svg" alt="" />
                    <input
                        className="footer__email"
                        type="text"
                        name="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") handleSubscribe();
                        }}
                    />
                    <button className="footer__Subscribe" type="button" onClick={handleSubscribe}>Subscribe to Newsletter</button>
                </div>
            </div>
            <div className="footer__container">
                <div className="footer__container-information">
                    <div className="footer__information">
                        <div className="footer__information-text">
                            <img src="/img/SHOP.CO.svg" alt="SHOP.CO" />
                            <p>We have clothes that suits your style and <br />
                                which you’re proud to wear. From <br />
                                women to men.</p>
                        </div>
                        <div className="footer__container-icons">
                            <img src="/img/twitter.svg" alt="twitter" />
                            <img src="/img/facebook.svg" alt="facebook" />
                            <img src="/img/instagram.svg" alt="instagram" />
                            <img src="/img/GitHub.svg" alt="GitHub" />
                        </div>
                    </div>
                    <div className="footer__information">
                        <h6>Company</h6>
                        <ul>
                            <li>About</li>
                            <li>Features</li>
                            <li>Works</li>
                            <li>Career</li>
                        </ul>
                    </div>
                    <div className="footer__information">
                        <h6>Help</h6>
                        <ul>
                            <li>Customer Support</li>
                            <li>Delivery Details</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>
                    <div className="footer__information">
                        <h6>FAQ</h6>
                        <ul>
                            <li>Account</li>
                            <li>Manage Deliveries</li>
                            <li>Orders</li>
                            <li>Payments</li>
                        </ul>
                    </div>
                    <div className="footer__information">
                        <h6>Resources</h6>
                        <ul>
                            <li>Free eBooks</li>
                            <li>Development Tutorial</li>
                            <li>How to - Blog</li>
                            <li>Youtube Playlist</li>
                        </ul>
                    </div>
                </div>
                <hr className="footer__line" />
                <div className="footer__end">
                    <p>Shop.co © 2000-2023, All Rights Reserved</p>
                    <div className="footer__payment">
                        <img src="/img/visa.svg" alt="visa" />
                        <img src="/img/Mastercard.svg" alt="Mastercard" />
                        <img src="/img/PayPal.svg" alt="PayPal" />
                        <img src="/img/aplPay.svg" alt="aplPay" />
                        <img src="/img/googlePay.svg" alt="googlePay" />
                    </div>
                </div>
            </div>
            <Toast key={toast.key} message={toast.message} onClose={closeToast} />
        </footer>
    )
}