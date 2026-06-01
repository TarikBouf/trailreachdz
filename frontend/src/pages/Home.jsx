import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <div style={{ textAlign:"center", padding:"60px 0 40px" }}>
        <h1 style={{ fontSize:"38px", fontWeight:700, color:"#111", marginBottom:"12px", lineHeight:1.2 }}>
          Discover Algeria's<br />hidden places
        </h1>
        <p style={{ fontSize:"16px", color:"#6b7280", marginBottom:"28px" }}>
          Remote beaches · Mountain lakes · Hidden waterfalls — only reachable by 4x4 or boat
        </p>
        <div style={{ display:"flex", gap:"12px", justifyContent:"center", flexWrap:"wrap" }}>
          <Link to="/listings" style={primaryBtn}>Browse destinations →</Link>
          <Link to="/register" style={secondaryBtn}>Become a driver</Link>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px", marginTop:"48px" }}>
        {categories.map(cat => (
          <Link to={`/listings?locationType=${cat.value}`} key={cat.value} style={catCard}>
            <div style={{ fontSize:"32px", marginBottom:"10px" }}>{cat.icon}</div>
            <div style={{ fontWeight:600, fontSize:"15px", marginBottom:"4px" }}>{cat.label}</div>
            <div style={{ fontSize:"13px", color:"#6b7280" }}>{cat.desc}</div>
          </Link>
        ))}
      </div>

      <div style={{ marginTop:"56px", background:"#f3f4f6", borderRadius:"12px", padding:"28px", textAlign:"center" }}>
        <h2 style={{ fontSize:"20px", fontWeight:600, marginBottom:"8px" }}>Can't find your destination?</h2>
        <p style={{ color:"#6b7280", fontSize:"14px", marginBottom:"16px" }}>Post a request — drivers who know the terrain will respond.</p>
        <Link to="/requests" style={primaryBtn}>Post a destination request</Link>
      </div>
    </div>
  );
}

const categories = [
  { value:"beach_trail", label:"Beach by Trail", icon:"🏖️", desc:"Remote beaches reachable by 4x4 or pickup" },
  { value:"beach_boat", label:"Beach by Boat", icon:"⛵", desc:"Coastal coves only accessible from the sea" },
  { value:"mountain", label:"Mountain", icon:"🏔️", desc:"Hidden lakes, waterfalls and gorges" },
];
const primaryBtn = { padding:"12px 24px", background:"#111", color:"#fff", borderRadius:"8px", textDecoration:"none", fontWeight:500, fontSize:"15px" };
const secondaryBtn = { padding:"12px 24px", background:"#fff", color:"#111", borderRadius:"8px", textDecoration:"none", fontWeight:500, fontSize:"15px", border:"1px solid #e5e7eb" };
const catCard = { display:"block", padding:"24px", borderRadius:"12px", border:"1px solid #e5e7eb", textDecoration:"none", color:"#111", background:"#fff" };