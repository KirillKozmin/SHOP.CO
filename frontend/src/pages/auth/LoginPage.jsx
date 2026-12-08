import { Link } from "react-router-dom";
import LoginForm from "../../components/users/UsersForm/LoginForm";
import "./AuthPage.scss";

export function LoginPage() {
  return (
    <section className="auth">
      <div className="auth__card">
        <h1 className="auth__title">LOG IN</h1>
        <p className="auth__subtitle">
          Welcome back! Log in to continue shopping.
        </p>

        <LoginForm />

        <p className="auth__hint">
          Don&apos;t have an account? <Link to="/registration">Sign Up</Link>
        </p>
      </div>
    </section>
  );
}
