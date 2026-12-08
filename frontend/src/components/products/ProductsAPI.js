// Собирает query-строку, пропуская пустые параметры.
function buildQuery(params) {
  const query = new URLSearchParams();

  for (const key in params) {
    if (params[key] !== "" && params[key] !== undefined && params[key] !== null) {
      query.set(key, params[key]);
    }
  }

  return query.toString();
}

async function request(url, errorMessage = "Не удалось загрузить данные") {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json();
}

class ProductsAPI {
  static getProducts(params = {}) {
    const search = buildQuery(params);
    const url = import.meta.env.VITE_BASE_URL + "products" + (search ? "?" + search : "");

    return request(url, "Не удалось загрузить товары");
  }

  static getProduct(id) {
    const url = import.meta.env.VITE_BASE_URL + "products/" + encodeURIComponent(id);

    return request(url, "Товар не найден");
  }
}

export default ProductsAPI;