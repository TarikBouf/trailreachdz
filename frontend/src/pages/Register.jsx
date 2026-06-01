import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
const API = "http://localhost:5000/api";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"", role:"adventurer", vehicleType:"4x4" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true); setError("");
    try {
      const res = await axios.post(`${API}/auth/register`, form);
      login(res.data.user, res.data.token);
      navigate(res.data.user.role === "driver" ? "/driver-dashboard" : "/listings");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally { setLoading(false); }
  };

  return (
    <div style={wrap}>
      <h2 style={title}>Create your account</h2>
      {error && <div style={errBox}>{error}</div>}
      <label style={lbl}>Full name</label>
      <input style={inp} placeholder="Tarik Boufermes" onChange={e => setForm({...form, name:e.target.value})} />
      <label style={lbl}>Email</label>
      <input style={inp} type="email" onChange={e => setForm({...form, email:e.target.value})} />
      <label style={lbl}>Password</label>
      <input style={inp} type="password" onChange={e => setForm({...form, password:e.target.value})} />
      <label style={lbl}>I am a…</label>
      <div style={{ display:"flex", gap:"10px", marginBottom:"16px" }}>
        {["adventurer","driver"].map(r => (
          <button key={r} onClick={() => setForm({...form, role:r})}
            style={{ ...roleBtn, ...(form.role===r ? roleBtnActive : {}) }}>
            {r === "adventurer" ? "🧗 Adventurer" : "🚙 Driver / Captain"}
          </button>
        ))}
      </div>
      {form.role === "driver" && (
        <>
          <label style={lbl}>Vehicle type</label>
          <select style={inp} value={form.vehicleType} onChange={e => setForm({...form, vehicleType:e.target.value})}>
            <option value="4x4">4x4 / Pickup</option>
            <option value="boat">Boat</option>
            <option value="both">Both</option>
          </select>
        </>
      )}
      <button onClick={handleSubmit} disabled={loading} style={submitBtn}>
        {loading ? "Creating account..." : "Register"}
      </button>
      <p style={{ textAlign:"center", marginTop:"14px", fontSize:"13px", color:"#6b7280" }}>
        Already have an account? <Link to="/login" style={{ color:"#111" }}>Login</Link>
      </p>
    </div>
  );
}

const wrap = { maxWidth:"420px", margin:"40px auto", padding:"32px", border:"1px solid #e5e7eb", borderRadius:"12px", background:"#fff" };
const title = { fontSize:"22px", fontWeight:600, marginBottom:"20px" };
const lbl = { display:"block", fontSize:"13px", fontWeight:500, marginBottom:"5px", color:"#374151" };
const inp = { width:"100%", padding:"10px 12px", borderRadius:"6px", border:"1px solid #e5e7eb", fontSize:"14px", marginBottom:"14px", boxSizing:"border-box" };
const submitBtn = { width:"100%", padding:"11px", background:"#111", color:"#fff", border:"none", borderRadius:"8px", fontSize:"15px", cursor:"pointer", fontWeight:500 };
const errBox = { background:"#fef2f2", border:"1px solid #fca5a5", color:"#b91c1c", borderRadius:"6px", padding:"10px 14px", marginBottom:"16px", fontSize:"13px" };
const roleBtn = { flex:1, padding:"9px", borderRadius:"6px", border:"1px solid #e5e7eb", background:"#fff", cursor:"pointer", fontSize:"13px", fontWeight:500 };
const roleBtnActive = { background:"#111", color:"#fff", borderColor:"#111" };