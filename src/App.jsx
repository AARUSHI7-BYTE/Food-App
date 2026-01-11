import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Auth/Login";
import Signup from "./Pages/Auth/Signup";
import ChefDashboard from "./Chef/ChefDashboard";
import "./Firebase/Firebaseconfig.jsx";
import AddFood from "./Chef/AddFood.jsx";
import Home from "./Pages/Auth/Home.jsx";
import CustomerDashboard from "./Chef/Customer.jsx"
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="min-h-screen">
        <Routes>

          {/* FIXED: path (small p) — not Path */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/chefdashboard" element={<ChefDashboard />} />
          <Route path="/addfood" element={<AddFood />} />
          <Route path="/customer" element={<CustomerDashboard />} />

        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;