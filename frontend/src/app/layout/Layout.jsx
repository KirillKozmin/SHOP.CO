import { useContext, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../../widgets/header/Header";
import { Footer } from "../../widgets/footer/Footer";
import { AuthContext } from "../context/AuthContext";
import { getStorageUser } from "../../lib/userStorage";
import { ScrollToTop } from "../router/ScrollToTop";

export default function Layout() {
  const { setUser } = useContext(AuthContext);

  useEffect(() => {
    const storedUser = getStorageUser();
    if (storedUser) setUser(storedUser);
  }, [setUser]);

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}