import { getAccessToken } from "../../lib/userStorage";

async function request(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const detail = data.detail;
    const message = typeof detail === "string"
      ? detail
      : Array.isArray(detail) && detail[0]?.msg
        ? detail[0].msg
        : "Не удалось выполнить запрос";
    throw new Error(message);
  }

  return response.json();
}

class UsersApi {
  static register(name, email, password) {
    return request(import.meta.env.VITE_BASE_URL + "auth/register", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });
  }

  static login(email, password) {
    return request(import.meta.env.VITE_BASE_URL + "auth/login", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
  }

  static me() {
    return request(import.meta.env.VITE_BASE_URL + "auth/me", {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`,
      },
    });
  }
}

export default UsersApi;