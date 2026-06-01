import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
const API = "http://localhost:5000/api";

const typeLabel = { beach_trail:"🏖️ Beach by Trail", beach_boat:"⛵ Beach by Boat", mountain:"🏔️ Mountain" };

export default function DestinationRequests() {
  const { user, token } = useAuth();
  const [requests, setRequests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ locationName:"", locationType:"beach_trail", wilaya:"", description:"" });
  const [submitted, setSubmitted] = useState(false);

  const load = () => {
    axios.get(`${API}/requests`).then(res => setRequests(res.data)).catch(console.error);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async () => {
    try {
      await axios.post(`${API}/requests`, form, { headers: { Authorization: `Bearer ${token}` } });
      setSubmitted(true);
      setShowForm(false);
      load();
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" }}>
        <div>
          <h1 style={{ fontSize:"24px", fontWeight:700 }}>Destination Requests</h1>
          <p style={{ color:"#6b7280", fontSize:"14px", marginTop:"4px" }}>Can't find your destination? Post a request — drivers will respond.</p>
        </div>
        {user?.role === "adventurer" && (
          <button onClick={() => setShowForm(!showForm)} style={primaryBtn}>
            {showForm ? "Cancel" : "+ Request a destination"}
          </button>
        )}
      </div>

      {submitted && <div style={{ background:"#dcfce7", border:"1px solid #86efac", color:"#16a34a", borderRadius:"8px", padding:"12px", marginBottom:"16px" }}>✅ Your request has been posted!</div>}

      {showForm && (
        <div style={card}>
          <h3 style={{ fontWeight:600, marginBottom:"14px" }}>Request a destination</h3>
          <label style={lbl}>Location name</label>
          <input style={inp} placeholder="e.g. The hidden waterfall near Jijel" value={form.locationName} onChange={e => setForm({...form,locationName:e.target.value})} />
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" }}>
            <div>
              <label style={lbl}>Type</label>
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
          </div>
          <label style={lbl}>Description (optional)</label>
          <textarea rows={3} style={inp} placeholder="Any details you know about the place..." value={form.description} onChange={e => setForm({...form,description:e.target.value})} />
          <button onClick={handleSubmit} style={primaryBtn}>Post request</button>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:"10px", marginTop:"16px" }}>
        {requests.length === 0 && <p style={{ color:"#6b7280" }}>No requests yet. Be the first!</p>}
        {requests.map(r => (
          <div key={r._id} style={card}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontWeight:600, fontSize:"15px" }}>{r.locationName}</div>
                <div style={{ fontSize:"13px", color:"#6b7280", marginTop:"4px" }}>
                  {typeLabel[r.locationType]} · {r.wilaya} · by {r.adventurerId?.userId?.name}
                </div>
                {r.description && <div style={{ fontSize:"13px", color:"#374151", marginTop:"6px" }}>{r.description}</div>}
              </div>
              <span style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"10px", background:"#dcfce7", color:"#16a34a" }}>open</span>
            </div>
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