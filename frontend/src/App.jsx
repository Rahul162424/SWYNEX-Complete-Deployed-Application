import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Footer from "./components/Footer";

import "./App.css";

function Home({ searchTerm }) {
  return (
    <>
      <Hero />
      <Categories />
      <Products searchTerm={searchTerm} />
    </>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <BrowserRouter>
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <Routes>
        <Route
          path="/"
          element={<Home searchTerm={searchTerm} />}
        />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;