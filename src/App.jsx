import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import AuthOverlay from "./components/AuthOverlay";
import PrivateRoute from "./components/PrivateRoute";
import { useAuth } from "./context/AuthContext";


import Home from "./pages/Home";
import Games from "./pages/Games";
import Consoles from "./pages/Consoles";
import Profile from "./pages/Profile";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";


export default function App() {
  const navigate = useNavigate();
  const { isLogged } = useAuth();
  const [showAuth, setShowAuth] = useState(false);


  function handleProfileClick() {
    if (isLogged) {
      navigate("/perfil");
    } else {
      setShowAuth(true);
    }
  }

  return (
    <div className="app">
      <Header onProfileClick={handleProfileClick} />

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/consoles" element={<Consoles />} />
          <Route path="/produto/:id" element={<ProductDetail />} />
          <Route path="/carrinho" element={<Cart />} />

          <Route
            path="/perfil"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>

      <Footer />

      {showAuth && (
        <AuthOverlay onClose={() => setShowAuth(false)} />
      )}
    </div>
  );
}