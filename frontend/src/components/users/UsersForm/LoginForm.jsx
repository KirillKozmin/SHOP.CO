import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import UsersApi from "../UsersApi";
import { AuthContext } from "../../../app/context/AuthContext";
import {
  setAccessToken,
  setRefreshToken,
  setStorageUser,
} from "../../../lib/userStorage";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError("");

    if (email.trim() === "" || password.trim() === "") {
      setError("Заполните все поля");
      return;
    }

    setIsLoading(true);

    try {
      const data = await UsersApi.login(email, password);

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
          placeholder="Password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      {error ? <p className="auth-form__error">{error}</p> : null}

      <button className="auth-form__button" type="submit" disabled={isLoading}>
        {isLoading ? "Signing in..." : "Log In"}
      </button>
    </form>
  );
}

export default LoginForm;
