import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Header from "./components/Header.jsx";
import TopBar from "./components/TopBar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Women from "./pages/Women.jsx";
import Men from "./pages/Men.jsx";
import Clothing from "./pages/Clothing.jsx";
import Tops from "./pages/Tops.jsx";
import TShirts from "./pages/TShirts.jsx";
import About from "./pages/About.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Logout from "./pages/Logout.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-light font-sans text-dark">
          <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-4 sm:px-6 lg:px-8">
            <TopBar />
            <Header />
            <main className="flex-1 py-10">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/women" element={<Women />} />
                <Route path="/men" element={<Men />} />
                <Route path="/clothing" element={<Clothing />} />
                <Route path="/tops" element={<Tops />} />
                <Route path="/t-shirts" element={<TShirts />} />
                <Route
                  path="/about-us"
                  element={
                    <ProtectedRoute>
                      <About />
                    </ProtectedRoute>
                  }
                />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/logout" element={<Logout />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}
