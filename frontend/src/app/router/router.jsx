import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../layout/Layout";
import { HomePage } from "../../pages/home/HomePage";
import { CategoryPage } from "../../pages/category/CategoryPage";
import { ProductPage } from "../../pages/product/ProductPage";
import { CartPage } from "../../pages/cart/CartPage";
import { RegistrationPage } from "../../pages/auth/RegistrationPage";
import { LoginPage } from "../../pages/auth/LoginPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "category",
        element: <CategoryPage />,
      },
      {
        path: "cat",
        element: <CategoryPage />,
      },
      {
        path: "product",
        element: <ProductPage />,
      },
      {
        path: "product/:id",
        element: <ProductPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
      {
        path: "registration",
        element: <RegistrationPage />,
      },
      {
        path: "reg",
        element: <RegistrationPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "auth",
        element: <LoginPage />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

export default router;