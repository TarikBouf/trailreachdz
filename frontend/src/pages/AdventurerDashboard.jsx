import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
const API = "http://localhost:5000/api";
const statusColor = { pending:"#f59e0b", accepted:"#16a34a", declined:"#dc2626", completed:"#6b7280" };

export default function AdventurerDashboard() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/bookings/my`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setBookings(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 style={{ fontSize:"24px", fontWeight:700, marginBottom:"24px" }}>My Trips</h1>
      {loading ? <p style={{ color:"#6b7280" }}>Loading...</p> : (
        <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
          {bookings.length === 0 && <p style={{ color:"#6b7280" }}>No trips booked yet. <a href="/listings" style={{ color:"#111" }}>Browse destinations →</a></p>}
          {bookings.map(b => (
            <div key={b._id} style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:"10px", padding:"16px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontWeight:600, fontSize:"15px" }}>{b.listingId?.title}</div>
                  <div style={{ fontSize:"13px", color:"#6b7280", marginTop:"4px" }}>
                    📅 {new Date(b.date).toLocaleDateString()} · 👥 {b.numberOfPeople} people · 💰 {b.totalPrice?.toLocaleString()} DZD
                  </div>
                  <div style={{ fontSize:"13px", color:"#6b7280", marginTop:"2px" }}>
                    📍 {b.listingId?.wilaya} · Departure: {b.listingId?.departurePoint}
                  </div>
                </div>
                <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"10px", background:"#f3f4f6", color:statusColor[b.status], fontWeight:500 }}>
                  {b.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}