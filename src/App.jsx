import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";

const App = () => {
  return (
    <div><BrowserRouter>
      <Routes>   <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
