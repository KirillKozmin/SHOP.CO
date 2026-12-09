import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import UsersApi from "../UsersApi";
import { AuthContext } from "../../../app/context/AuthContext";
import {
  setAccessToken,
  setRefreshToken,
  setStorageUser,
} from "../../../lib/userStorage";

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError("");

    if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
      setError("Заполните все поля");
      return;
    }

    if (password.length < 6) {
      setError("Пароль должен быть не короче 6 символов");
      return;
    }

    if (password !== repeatPassword) {
      setError("Пароли не совпадают");
      return;
    }

    setIsLoading(true);

    try {
      const data = await UsersApi.register(name, email, password);

      setStorageUser(data.user);
      setAccessToken(data.accessToken);
      setRefreshToken(data.refreshToken);
      setUser(data.user);

      navigate("/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={onSubmitHandler}>
      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="name">Name</label>
        <input
          className="auth-form__input"
          type="text"
          id="name"
          placeholder="Your name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="email">Email</label>
        <input
          className="auth-form__input"
          type="email"
          id="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="password">Password</label>
        <input
          className="auth-form__input"
          type="password"
          id="password"
          placeholder="Minimum 6 characters"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="repeatPassword">Repeat password</label>
        <input
          className="auth-form__input"
          type="password"
          id="repeatPassword"
          placeholder="Repeat password"
          autoComplete="new-password"
          value={repeatPassword}
          onChange={(event) => setRepeatPassword(event.target.value)}
        />
      </div>

      {error ? <p className="auth-form__error">{error}</p> : null}

      <button className="auth-form__button" type="submit" disabled={isLoading}>
        {isLoading ? "Signing up..." : "Sign Up"}
      </button>
    </form>
  );
}

export default RegistrationForm;
