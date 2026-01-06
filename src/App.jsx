import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Caterers from "./pages/Caterers";
import CatererMenu from "./pages/CatererMenu";
import Booking from "./pages/Booking";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";

// UI only – backend will be added later
// import Login from "./pages/Login";
// import Register from "./pages/Register";

export default function App() {
  return (
    <BrowserRouter>
      {/* Utility */}
      <ScrollToTop />

      {/* Top Navigation */}
      <Navbar />

      {/* Page Content */}
      {/* <main className="pt-20 min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50"> */}
      <main className="pt-20 min-h-screen overflow-x-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50">

        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Customer flow */}
          <Route path="/caterers" element={<Caterers />} />
          <Route path="/menu" element={<CatererMenu />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />

          {/* Auth (UI later) */}
          {/* <Route path="/login" element={<Login />} /> */}
          {/* <Route path="/register" element={<Register />} /> */}
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
}
