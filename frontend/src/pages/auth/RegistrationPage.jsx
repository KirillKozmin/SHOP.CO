import { Link } from "react-router-dom";
import RegistrationForm from "../../components/users/UsersForm/RegistrationForm";
import "./AuthPage.scss";

export function RegistrationPage() {
  return (
    <section className="auth">
      <div className="auth__card">
        <h1 className="auth__title">SIGN UP</h1>
        <p className="auth__subtitle">
          Create an account to save your cart and track your orders.
        </p>

        <RegistrationForm />

        <p className="auth__hint">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </section>
  );
}
