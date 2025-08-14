import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import { Box } from "./components/Box";
// import { Header } from "./components/Header";
// import { Footer } from "./components/Footer";
// import { Button } from "./components/ui/button";
// import { ProductCart } from "./components/ProductCart";
import HomePage from "./pages/HomePage";
import { Routes, Route, useLocation } from "react-router-dom";
import CartPage from "./pages/Cartpage";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import NotFoundPage from "./pages/NotFoundPage";
import LoginPage from "./pages/LoginPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import DashboardPage from "./pages/admin/DashboardPage";
import CreateProductPage from "./pages/admin/CreateProductPage";
import EditProductPage from "./pages/admin/EditProductPage";
//import './App.css'

function App() {
  const locaton = useLocation();
  return (
    <>
      {!location.pathname.startsWith("/admin") ? <Header /> : null}

      <Routes>
        <Route path="/" Component={HomePage} />
        <Route path="/cart" Component={CartPage} />
        <Route path="*" Component={NotFoundPage} />
        <Route path="/login" Component={LoginPage} />
        <Route path="/product/:productId" Component={ProductDetailPage} />
        <Route path="/admin">
          <Route path="products" Component={DashboardPage} />
          <Route path="products/create" Component={CreateProductPage} />
          <Route path="products/edit/:productId" Component={EditProductPage} />
        </Route>
      </Routes>

      {!location.pathname.startsWith("/admin") ? <Footer /> : null}
    </>
  );
}

export default App;
