import { Routes, Route } from "react-router-dom";

import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import HotSeller from "./pages/HotSeller";
import Footer from "./components/Footer";
import Login from "./pages/login";
import Product from "./pages/Product";
import Shiamnu from "./pages/Shiamnu";
import { ToastContainer } from "react-toastify";
import Cart from "./pages/Cart";
import SizeChart from "./pages/SizeChart";
import PlaceOrder from "./pages/PlaceOrder";
import { AnimatePresence } from "framer-motion";
import Orders from "./pages/Orders";
import ProductCategory from "./pages/ProductCategory";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <div className="  ">
      <Navbar />
      <div className="mt-20 sm:mt-32 bg-zinc-50">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Shiamnu" element={<Shiamnu />} />
            <Route path="/hotseller" element={<HotSeller />} />
            <Route path="/login" element={<Login />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/size-chart" element={<SizeChart />} />
            <Route path="/place-order" element={<PlaceOrder />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/collection" element={<Collection />} />
            <Route
              path="/category/:categoryName"
              element={<ProductCategory />}
            />
          </Routes>
        </AnimatePresence>
      </div>
      <hr className="mb-5 border-t border-gray-200" />
      <div className="">
        <Footer />
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
