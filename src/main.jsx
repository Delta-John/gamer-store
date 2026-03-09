import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

import "./styles/global.css";
import "./styles/header.css";
import "./styles/products.css";
import "./styles/retro.css";
import "./styles/product-detail.css";
import "./styles/Profile.css";
import "./styles/AuthOverlay.css";
import "./index.css";





ReactDOM.createRoot(document.getElementById("root")).render(
      <AuthProvider>
    <React.StrictMode>
    <BrowserRouter>
    <CartProvider>
    <App />
    </CartProvider>
    </BrowserRouter>
    </React.StrictMode>
      </AuthProvider>

);

