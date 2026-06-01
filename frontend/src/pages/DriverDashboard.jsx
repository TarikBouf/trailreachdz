import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
const API = "http://localhost:5000/api";

const statusColor = { pending:"#f59e0b", accepted:"#16a34a", declined:"#dc2626", completed:"#6b7280" };

export default function DriverDashboard() {
  const { token } = useAuth();
  const [listings, setListings] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title:"", description:"", locationType:"beach_trail", wilaya:"Annaba", departurePoint:"", pricePerPerson:"", minPeople:1, maxPeople:6, duration:"Full day" });
  const headers = { Authorization: `Bearer ${token}` };

  const loadAll = async () => {
    try {
      const [lRes, bRes] = await Promise.all([
        axios.get(`${API}/listings`, { headers }),
        axios.get(`${API}/bookings/my`, { headers })
      ]);
      setListings(lRes.data);
      setBookings(bRes.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadAll(); }, []);

  const handleCreate = async () => {
    try {
      await axios.post(`${API}/listings`, { ...form, pricePerPerson: Number(form.pricePerPerson) }, { headers });
      setShowForm(false);
      setForm({ title:"", description:"", locationType:"beach_trail", wilaya:"Annaba", departurePoint:"", pricePerPerson:"", minPeople:1, maxPeople:6, duration:"Full day" });
      loadAll();
    } catch (err) { console.error(err); }
  };

  const handleBookingStatus = async (bookingId, status) => {
    try {
      await axios.put(`${API}/bookings/${bookingId}/status`, { status }, { headers });
      loadAll();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (listingId) => {
    try {
      await axios.delete(`${API}/listings/${listingId}`, { headers });
      loadAll();
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px" }}>
        <h1 style={{ fontSize:"24px", fontWeight:700 }}>Driver Dashboard</h1>
        <button onClick={() => setShowForm(!showForm)} style={primaryBtn}>
          {showForm ? "Cancel" : "+ New listing"}
        </button>
      </div>

      {showForm && (
        <div style={card}>
          <h3 style={{ fontWeight:600, marginBottom:"14px" }}>Create a new listing</h3>
          {[["title","Title","e.g. Secret beach near Cap de Fer"],["departurePoint","Departure point","e.g. Annaba port"],["duration","Duration","e.g. Full day, Half day"]].map(([key,label,ph]) => (
            <div key={key}>
              <label style={lbl}>{label}</label>
              <input style={inp} placeholder={ph} value={form[key]} onChange={e => setForm({...form,[key]:e.target.value})} />
            </div>
          ))}
          <label style={lbl}>Description</label>
          <textarea rows={3} style={inp} value={form.description} onChange={e => setForm({...form,description:e.target.value})} />
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" }}>
            <div>
              <label style={lbl}>Location type</label>
              <select style={inp} value={form.locationType} onChange={e => setForm({...form,locationType:e.target.value})}>
                <option value="beach_trail">Beach by Trail</option>
                <option value="beach_boat">Beach by Boat</option>
                <option value="mountain">Mountain</option>
              </select>
            </div>
            <div>
              <label style={lbl}>Wilaya</label>
              <input style={inp} value={form.wilaya} onChange={e => setForm({...form,wilaya:e.target.value})} />
            </div>
            <div>
              <label style={lbl}>Price per person (DZD)</label>
              <input type="number" style={inp} value={form.pricePerPerson} onChange={e => setForm({...form,pricePerPerson:e.target.value})} />
            </div>
            <div>
              <label style={lbl}>Max people</label>
              <input type="number" style={inp} value={form.maxPeople} onChange={e => setForm({...form,maxPeople:e.target.value})} />
            </div>
          </div>
          <button onClick={handleCreate} style={primaryBtn}>Create listing</button>
        </div>
      )}

      <h2 style={{ fontSize:"18px", fontWeight:600, margin:"24px 0 12px" }}>My listings ({listings.length})</h2>
      <div style={{ display:"flex", flexDirection:"column", gap:"10px", marginBottom:"32px" }}>
        {listings.length === 0 && <p style={{ color:"#6b7280" }}>No listings yet.</p>}
        {listings.map(l => (
          <div key={l._id} style={{ ...card, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontWeight:600 }}>{l.title}</div>
              <div style={{ fontSize:"13px", color:"#6b7280" }}>{l.wilaya} · {l.pricePerPerson?.toLocaleString()} DZD/person · {l.duration}</div>
            </div>
            <button onClick={() => handleDelete(l._id)} style={dangerBtn}>Delete</button>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize:"18px", fontWeight:600, marginBottom:"12px" }}>Booking requests ({bookings.length})</h2>
      <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
        {bookings.length === 0 && <p style={{ color:"#6b7280" }}>No booking requests yet.</p>}
        {bookings.map(b => (
          <div key={b._id} style={card}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontWeight:600 }}>{b.listingId?.title}</div>
                <div style={{ fontSize:"13px", color:"#6b7280", marginTop:"4px" }}>
                  {b.numberOfPeople} people · {new Date(b.date).toLocaleDateString()} · {b.totalPrice?.toLocaleString()} DZD
                </div>
              </div>
              <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"10px", background:"#f3f4f6", color:statusColor[b.status], fontWeight:500 }}>
                {b.status}
              </span>
            </div>
            {b.status === "pending" && (
              <div style={{ display:"flex", gap:"8px", marginTop:"10px" }}>
                <button onClick={() => handleBookingStatus(b._id, "accepted")} style={acceptBtn}>Accept</button>
                <button onClick={() => handleBookingStatus(b._id, "declined")} style={rejectBtn}>Decline</button>
              </div>
            )}
            {b.status === "accepted" && (
              <button onClick={() => handleBookingStatus(b._id, "completed")} style={{ ...acceptBtn, marginTop:"10px" }}>Mark as completed</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const card = { background:"#fff", border:"1px solid #e5e7eb", borderRadius:"10px", padding:"16px" };
const lbl = { display:"block", fontSize:"13px", fontWeight:500, marginBottom:"5px", color:"#374151" };
const inp = { width:"100%", padding:"9px 12px", borderRadius:"6px", border:"1px solid #e5e7eb", fontSize:"14px", marginBottom:"12px", boxSizing:"border-box" };
const primaryBtn = { padding:"9px 18px", background:"#111", color:"#fff", border:"none", borderRadius:"8px", fontSize:"14px", cursor:"pointer", fontWeight:500 };
const dangerBtn = { padding:"6px 12px", background:"#fef2f2", color:"#dc2626", border:"1px solid #fca5a5", borderRadius:"6px", fontSize:"12px", cursor:"pointer" };
const acceptBtn = { padding:"6px 14px", background:"#dcfce7", color:"#16a34a", border:"1px solid #86efac", borderRadius:"6px", fontSize:"12px", cursor:"pointer", fontWeight:500 };
const rejectBtn = { padding:"6px 14px", background:"#fef2f2", color:"#dc2626", border:"1px solid #fca5a5", borderRadius:"6px", fontSize:"12px", cursor:"pointer", fontWeight:500 };