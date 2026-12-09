import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../../app/context/AuthContext'
import { clearUserStorage } from '../../lib/userStorage'
import { useToast } from '../../lib/useToast'
import Toast from '../toast/Toast'
import './Header.scss'

export function Header() {
    const { user, setUser } = useContext(AuthContext);
    const { toast, showToast, closeToast } = useToast();

    const logOut = (event) => {
        event.preventDefault();

        if (confirm("Выйти из аккаунта?")) {
            setUser(null);
            clearUserStorage();
            showToast("Вы вышли из аккаунта");
        }
    };

    return (
        <>
            <header className="header">
                <div className="header__container">
                    <p className="header__start">Sign up and get 20% off to your first order.<Link to="/registration" className="header__sign-up">Sign Up Now</Link></p>
                    <Link className="header__cross" to="/">x</Link>
                </div>
            </header>
            <section className="navigation">
                <div className="navigation__container">
                    <Link to="/"><img src="/img/SHOP.CO.svg" alt="SHOP.CO" /></Link>
                    <nav>
                        <ul>
                            <li><a href="#0">Shop<img className="navigation__check-mark" src="/img/downward arrow.svg" alt="" /></a></li>
                            <li><a href="#0">On Sale</a></li>
                            <li><a href="#0">New Arrivals</a></li>
                            <li><a href="#0">Brands</a></li>
                        </ul>
                    </nav>
                    <div className="navigation__search-wrapper">
                        <img className="navigation__search-icon" src="/img/magnifier.svg" alt="" />
                        <input className="navigation__search" type="text" placeholder="Search for products..." />
                    </div>
                    <div className="navigation__main-icons">
                        <Link to="/cart"><img src="/img/basket.svg" alt="корзина" /></Link>
                        {user ? (
                            <a href="#" onClick={logOut} title="Выйти">
                                <img src="/img/profile.svg" alt="профиль" />
                            </a>
                        ) : (
                            <Link
                                to="/login"
                                onClick={() => showToast("Войдите, чтобы открыть профиль")}
                            >
                                <img src="/img/profile.svg" alt="профиль" />
                            </Link>
                        )}
                    </div>
                </div>
            </section>
            <Toast key={toast.key} message={toast.message} onClose={closeToast} />
        </>
    )
}