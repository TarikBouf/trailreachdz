import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
const API = "http://localhost:5000/api";

const typeLabel = { beach_trail:"🏖️ Beach by Trail", beach_boat:"⛵ Beach by Boat", mountain:"🏔️ Mountain" };
const wilayas = ["Annaba","Skikda","Jijel","Bejaia","Tizi Ouzou","Alger","Oran","Béchar","Tamanrasset"];

export default function Listings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const locationType = searchParams.get("locationType") || "";
  const wilaya = searchParams.get("wilaya") || "";

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        let url = `${API}/listings?`;
        if (locationType) url += `locationType=${locationType}&`;
        if (wilaya) url += `wilaya=${wilaya}`;
        const res = await axios.get(url);
        setListings(res.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, [locationType, wilaya]);

  const setFilter = (key, val) => {
    const params = {};
    if (locationType) params.locationType = locationType;
    if (wilaya) params.wilaya = wilaya;
    if (val) params[key] = val; else delete params[key];
    setSearchParams(params);
  };

  return (
    <div>
      <h1 style={{ fontSize:"24px", fontWeight:700, marginBottom:"20px" }}>Destinations</h1>
      <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"16px" }}>
        {[{label:"All types",value:""},{label:"🏖️ Beach by Trail",value:"beach_trail"},{label:"⛵ Beach by Boat",value:"beach_boat"},{label:"🏔️ Mountain",value:"mountain"}].map(f => (
          <button key={f.value} onClick={() => setFilter("locationType", f.value)}
            style={{ padding:"6px 14px", borderRadius:"20px", border:"1px solid #e5e7eb", background:locationType===f.value?"#111":"#fff", color:locationType===f.value?"#fff":"#374151", cursor:"pointer", fontSize:"13px" }}>
            {f.label}
          </button>
        ))}
        <select style={{ padding:"6px 12px", borderRadius:"20px", border:"1px solid #e5e7eb", fontSize:"13px", cursor:"pointer" }}
          value={wilaya} onChange={e => setFilter("wilaya", e.target.value)}>
          <option value="">All wilayas</option>
          {wilayas.map(w => <option key={w} value={w}>{w}</option>)}
        </select>
      </div>

      {loading ? <p style={{ color:"#6b7280" }}>Loading...</p> : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:"16px" }}>
          {listings.length === 0 && <p style={{ color:"#6b7280" }}>No destinations found.</p>}
          {listings.map(l => (
            <Link to={`/listings/${l._id}`} key={l._id} style={card}>
              <div style={{ background:"#e5e7eb", height:"160px", borderRadius:"8px", marginBottom:"12px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"48px" }}>
                {l.locationType === "mountain" ? "🏔️" : l.locationType === "beach_boat" ? "⛵" : "🏖️"}
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontWeight:600, fontSize:"15px", marginBottom:"4px", color:"#111" }}>{l.title}</div>
                  <div style={{ fontSize:"12px", color:"#6b7280" }}>{l.wilaya} · {l.duration}</div>
                  <span style={badge}>{typeLabel[l.locationType]}</span>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontWeight:700, fontSize:"15px" }}>{l.pricePerPerson?.toLocaleString()} DZD</div>
                  <div style={{ fontSize:"11px", color:"#9ca3af" }}>per person</div>
                  {l.driverId?.avgRating > 0 && <div style={{ fontSize:"12px", color:"#f59e0b" }}>⭐ {l.driverId.avgRating}</div>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const card = { display:"block", padding:"16px", borderRadius:"12px", border:"1px solid #e5e7eb", background:"#fff", textDecoration:"none" };
const badge = { fontSize:"11px", padding:"2px 8px", borderRadius:"10px", background:"#eff6ff", color:"#3b82f6", display:"inline-block", marginTop:"6px" };