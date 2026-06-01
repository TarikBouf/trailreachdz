import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
const API = "http://localhost:5000/api";

const typeLabel = { beach_trail:"🏖️ Beach by Trail", beach_boat:"⛵ Beach by Boat", mountain:"🏔️ Mountain" };

export default function ListingDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const [listing, setListing] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [booking, setBooking] = useState({ date:"", numberOfPeople:1 });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/listings/${id}`),
      axios.get(`${API}/reviews/driver/${id}`)
    ]).then(([lRes]) => {
      setListing(lRes.data);
    }).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const totalPrice = listing ? listing.pricePerPerson * booking.numberOfPeople : 0;

  const handleBook = async () => {
    setError("");
    try {
      await axios.post(`${API}/bookings`, {
        listingId: id,
        date: booking.date,
        numberOfPeople: Number(booking.numberOfPeople)
      }, { headers: { Authorization: `Bearer ${token}` } });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return <p style={{ color:"#6b7280" }}>Loading...</p>;
  if (!listing) return <p>Listing not found.</p>;

  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:"32px", alignItems:"start" }}>
      <div>
        <div style={{ background:"#e5e7eb", height:"260px", borderRadius:"12px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"80px", marginBottom:"20px" }}>
          {listing.locationType === "mountain" ? "🏔️" : listing.locationType === "beach_boat" ? "⛵" : "🏖️"}
        </div>
        <span style={badge}>{typeLabel[listing.locationType]}</span>
        <h1 style={{ fontSize:"26px", fontWeight:700, margin:"10px 0 6px" }}>{listing.title}</h1>
        <p style={{ color:"#6b7280", fontSize:"14px", marginBottom:"16px" }}>📍 {listing.wilaya} · Departure: {listing.departurePoint}</p>
        <p style={{ color:"#374151", fontSize:"15px", lineHeight:1.7, marginBottom:"20px" }}>{listing.description}</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"12px", marginBottom:"24px" }}>
          {[["Duration", listing.duration],["Group size", `${listing.minPeople}–${listing.maxPeople} people`],["Price/person", `${listing.pricePerPerson?.toLocaleString()} DZD`]].map(([k,v]) => (
            <div key={k} style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:"8px", padding:"12px", textAlign:"center" }}>
              <div style={{ fontSize:"12px", color:"#6b7280" }}>{k}</div>
              <div style={{ fontWeight:600, fontSize:"14px", marginTop:"4px" }}>{v}</div>
            </div>
          ))}
        </div>
        {listing.driverId && (
          <div style={{ border:"1px solid #e5e7eb", borderRadius:"10px", padding:"16px" }}>
            <div style={{ fontWeight:600, marginBottom:"6px" }}>Your driver / captain</div>
            <div style={{ fontSize:"14px", color:"#374151" }}>{listing.driverId?.userId?.name}</div>
            <div style={{ fontSize:"13px", color:"#6b7280", marginTop:"4px" }}>
              Vehicle: {listing.driverId?.vehicleType?.toUpperCase()} · Capacity: {listing.driverId?.capacity} people
              {listing.driverId?.avgRating > 0 && <span> · ⭐ {listing.driverId.avgRating}</span>}
            </div>
          </div>
        )}
      </div>

      <div style={{ position:"sticky", top:"80px", background:"#fff", border:"1px solid #e5e7eb", borderRadius:"12px", padding:"20px" }}>
        {!user ? (
          <p style={{ fontSize:"14px", color:"#6b7280" }}><a href="/login" style={{ color:"#111" }}>Login</a> to book this trip.</p>
        ) : user.role !== "adventurer" ? (
          <p style={{ fontSize:"14px", color:"#6b7280" }}>Only adventurers can book trips.</p>
        ) : submitted ? (
          <div style={{ color:"#16a34a", fontWeight:500 }}>✅ Booking request sent! The driver will confirm shortly.</div>
        ) : (
          <>
            <h3 style={{ fontSize:"16px", fontWeight:600, marginBottom:"14px" }}>Book this trip</h3>
            {error && <div style={errBox}>{error}</div>}
            <label style={lbl}>Date</label>
            <input type="date" style={inp} value={booking.date} onChange={e => setBooking({...booking, date:e.target.value})} />
            <label style={lbl}>Number of people ({listing.minPeople}–{listing.maxPeople})</label>
            <input type="number" style={inp} min={listing.minPeople} max={listing.maxPeople} value={booking.numberOfPeople}
              onChange={e => setBooking({...booking, numberOfPeople:e.target.value})} />
            <div style={{ background:"#f9fafb", borderRadius:"8px", padding:"12px", marginBottom:"14px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:"13px", color:"#6b7280", marginBottom:"4px" }}>
                <span>{listing.pricePerPerson?.toLocaleString()} DZD × {booking.numberOfPeople} people</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontWeight:700, fontSize:"16px" }}>
                <span>Total</span><span>{totalPrice?.toLocaleString()} DZD</span>
              </div>
            </div>
            <button onClick={handleBook} style={submitBtn}>Send booking request</button>
          </>
        )}
      </div>
    </div>
  );
}

const badge = { fontSize:"12px", padding:"4px 10px", borderRadius:"10px", background:"#eff6ff", color:"#3b82f6" };
const lbl = { display:"block", fontSize:"13px", fontWeight:500, marginBottom:"5px", color:"#374151" };
const inp = { width:"100%", padding:"9px 12px", borderRadius:"6px", border:"1px solid #e5e7eb", fontSize:"14px", marginBottom:"12px", boxSizing:"border-box" };
const submitBtn = { width:"100%", padding:"10px", background:"#111", color:"#fff", border:"none", borderRadius:"8px", fontSize:"14px", cursor:"pointer", fontWeight:500 };
const errBox = { background:"#fef2f2", border:"1px solid #fca5a5", color:"#b91c1c", borderRadius:"6px", padding:"10px", marginBottom:"12px", fontSize:"13px" };