import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Listings from "./pages/Listings";
import ListingDetail from "./pages/ListingDetail";
import DriverDashboard from "./pages/DriverDashboard";
import AdventurerDashboard from "./pages/AdventurerDashboard";
import DestinationRequests from "./pages/DestinationRequests";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ maxWidth: "960px", margin: "0 auto", padding: "24px 16px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/listings/:id" element={<ListingDetail />} />
          <Route path="/driver-dashboard" element={<DriverDashboard />} />
          <Route path="/my-bookings" element={<AdventurerDashboard />} />
          <Route path="/requests" element={<DestinationRequests />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}