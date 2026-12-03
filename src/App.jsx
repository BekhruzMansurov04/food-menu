import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Restaurants from "./pages/Restaurants";
import AboutOurService from "./pages/AboutOurService";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FoodHistory from "./pages/FoodHistory";
import Footer from "./components/Footer";
import "./components/Footer.css";
import "./pages/Restaurants.css";


function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Restaurants />} />
        <Route path="restaurants" element={<Restaurants />} />
        <Route path="food-history" element={<FoodHistory />} />
        <Route path="about" element={<AboutOurService />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="footer" element={<Footer />} />
        <Route path="*" element={<Restaurants />} />
      </Route>
    </Routes>
  );
}

export default App;