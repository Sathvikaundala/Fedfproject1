import React, { useState } from "react";
import Resources from "./components/Resources.jsx";
import MarketPrices from "./components/MarketPrices.jsx";
import WeatherConditions from "./components/WeatherConditions.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobile, setMobile] = useState("");
  const [activeTab, setActiveTab] = useState("Resources");
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!role) {
      alert("Please select your role");
      return;
    }
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }
    if (role === "Farmer" && mobile.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    // In a real app, validate credentials here
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="app-root" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #38bdf8 0%, #bbf7d0 50%, #fef9c3 100%)'
      }}>
        <div className="login-card" style={{
          boxShadow: '0 16px 40px rgba(16, 24, 40, 0.18)',
          border: '2px solid #38bdf8',
          background: 'linear-gradient(120deg, #e0f2fe 60%, #fff6e6 100%)',
          borderRadius: 18
        }}>
          <h2 style={{ color: '#16a34a', fontWeight: 700, fontSize: '2rem', marginBottom: 10 }}>Welcome to farming portal</h2>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="role-select" style={{ fontWeight: 500, color: '#2563eb' }}>Select your role:</label><br />
            <select id="role-select" value={role} onChange={e => setRole(e.target.value)} style={{ marginTop: 4, padding: 6, borderRadius: 8, border: '1.5px solid #bae6fd', background: '#f8fafc', color: '#065f46', fontWeight: 600 }}>
              <option value="">-- Choose Role --</option>
              <option value="Admin">Admin</option>
              <option value="Farmer">Farmer</option>
              <option value="Expert">Agricultural Expert</option>
              <option value="Public">Public</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ marginBottom: 8, borderRadius: 8, border: '1.5px solid #bae6fd', background: '#f8fafc', fontWeight: 500 }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ marginBottom: 8, borderRadius: 8, border: '1.5px solid #bae6fd', background: '#f8fafc', fontWeight: 500 }}
          />
          {role === "Farmer" && (
            <input
              type="number"
              placeholder="Enter Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              style={{ marginBottom: 12, borderRadius: 8, border: '1.5px solid #bae6fd', background: '#f8fafc', fontWeight: 500 }}
            />
          )}
          <button className="login-btn" onClick={handleLogin} style={{ marginTop: 8, background: 'linear-gradient(90deg, #16a34a 60%, #f59e42 100%)', fontWeight: 700, fontSize: '1.1rem', borderRadius: 12 }}>
            Login
          </button>
        </div>
      </div>
    );
  }

  // Role-based navigation and feature access
  return (
    <div className="app-root" style={{minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, overflow: 'auto'}}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: '18px 32px', background: 'linear-gradient(90deg, #16a34a 60%, #38bdf8 100%)', color: 'white', fontSize: 20, fontWeight: 600 }}>
        <div>
          <span role="img" aria-label="tractor">🚜</span> Inspiring society about farming <span style={{ marginLeft: 18, color: '#fef9c3', fontWeight: 400, fontSize: 16 }}>Role: {role}</span>
        </div>
        <button className="secondary-btn" onClick={() => { setIsLoggedIn(false); setRole(""); setMobile(""); }}>Logout</button>
      </header>
      <nav style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, background: 'linear-gradient(90deg, #f59e42 60%, #38bdf8 100%)', color: 'white', padding: '12px 0', fontSize: 18, fontWeight: 500 }}>
        <button onClick={() => setActiveTab("Resources")}>📚 Resources</button>
        <button onClick={() => setActiveTab("MarketPrices")}>💹 Market Prices</button>
        <button onClick={() => setActiveTab("WeatherConditions")}>🌦️ Weather</button>
        {role === "Admin" && (
          <button onClick={() => setActiveTab("AdminPanel")}>🛠️ Admin Panel</button>
        )}
        {role === "Expert" && (
          <button onClick={() => setActiveTab("ExpertPanel")}>🧑‍🌾 Expert Panel</button>
        )}
        {role === "Public" && (
          <button onClick={() => setActiveTab("Discussion")}>💬 Discussion</button>
        )}
      </nav>
      <main style={{flex: 1, width: '100vw', minHeight: 'calc(100vh - 120px)', display: 'flex', justifyContent: 'center', alignItems: 'stretch', padding: 0, margin: 0, overflow: 'auto'}}>
        <div style={{width: '100vw', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'stretch'}}>
          <div style={{width: '100%', height: '100%'}}>
            {activeTab === "Resources" && <Resources role={role} />}
            {activeTab === "MarketPrices" && <MarketPrices role={role} />}
            {activeTab === "WeatherConditions" && <WeatherConditions role={role} />}
            {activeTab === "AdminPanel" && role === "Admin" && (
              <div style={{ padding: 24, background: '#f3f4f6', borderRadius: 8, minHeight: '80vh' }}>
                <h3>Admin Panel</h3>
                <p>Manage platform content, oversee user interactions, and ensure data accuracy.</p>
                {/* Future: Add content management features here */}
              </div>
            )}
            {activeTab === "ExpertPanel" && role === "Expert" && (
              <div style={{ padding: 24, background: '#f3f4f6', borderRadius: 8, minHeight: '80vh' }}>
                <h3>Expert Panel</h3>
                <p>Provide guidance, create educational content, and support farmers' needs.</p>
                {/* Future: Add expert features here */}
              </div>
            )}
            {activeTab === "Discussion" && role === "Public" && (
              <div style={{ padding: 24, background: '#f3f4f6', borderRadius: 8, minHeight: '80vh' }}>
                <h3>Public Discussion</h3>
                <p>Explore content, learn about farming, and engage in discussions.</p>
                {/* Future: Add discussion features here */}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
