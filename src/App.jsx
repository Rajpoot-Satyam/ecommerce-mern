import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";

import Login from "./components/Login";
import Register from "./components/Register";
import Products from "./components/Products";

import ShopContextProvider from "./store/ShopContext";

import men_banner from "./assets/men_banner.avif";
import women_banner from "./assets/women_banner.avif";
import kids_banner from "./assets/kids_banner.jpg";


import AdminDashboard from "./admin/AdminDashboard";

<Route path="/admin" element={<AdminDashboard />} />


function App() {
  return (
    <ShopContextProvider>
      <BrowserRouter>
        <Header />

        {/* Space for fixed header */}
        <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
          <Routes>
            {/* HOME */}
            <Route path="/" element={<Home />} />

            {/* CATEGORIES */}
            <Route
              path="/mens"
              element={<ShopCategory banner={men_banner} category="men" />}
            />
            <Route
              path="/womens"
              element={<ShopCategory banner={women_banner} category="women" />}
            />
            <Route
              path="/kids"
              element={<ShopCategory banner={kids_banner} category="kid" />}
            />

            {/* PRODUCT */}
            <Route path="/product/:productId" element={<Product />} />

            {/* CART */}
            <Route path="/cart" element={<Cart />} />

            {/* AUTH */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* API TEST PAGE */}
            <Route path="/products-api" element={<Products />} />
          </Routes>
        </div>

        <Footer />
      </BrowserRouter>
    </ShopContextProvider>
  );
}

export default App;