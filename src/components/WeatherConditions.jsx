function WeatherConditions({ role }) {
  const now = { temp: 29, humidity: 70, condition: "Cloudy", wind: 6 };
  const forecast = [
    { day: "Tue", temp: 28, cond: "Partly Cloudy" },
    { day: "Wed", temp: 30, cond: "Sunny" },
    { day: "Thu", temp: 27, cond: "Light Rain" },
    { day: "Fri", temp: 26, cond: "Showers" },
    { day: "Sat", temp: 29, cond: "Sunny" }
  ];

  // Role-based advice
  const tips = {
    Admin: "Verify weather data sources and update alerts for farmers.",
    Farmer: "Protect young crops from heavy rain and check drainage in low areas.",
    Expert: "Share weather impact analysis and best practices for crop protection.",
    Public: "Learn how weather affects farming and food supply."
  };

  // Role-specific info
  const roleInfo = {
    Admin: "👨‍💼 Admin: Monitor weather data sources, update alerts, and ensure timely information for farmers.",
    Farmer: "👨‍🌾 Farmer: Check local forecasts to plan irrigation, planting, and protect your crops from adverse weather.",
    Expert: "🧑‍🔬 Expert: Provide weather impact analysis, share best practices, and advise farmers on crop protection.",
    Public: "🌱 Public: Learn how weather patterns affect farming, food supply, and your community."
  };
  return (
    <div className="weather" style={{background: 'linear-gradient(120deg, #e0e7ff 60%, #bae6fd 100%)', borderRadius: 18, boxShadow: '0 4px 24px #38bdf844', padding: '18px 0'}}>
      <div style={{background: '#e0e7ff', color: '#2563eb', borderRadius: 10, padding: '10px 18px', margin: '0 0 16px 0', fontWeight: 500, fontSize: 16}}>
          <span role="img" aria-label="weather">🌦️</span> {roleInfo[role] || 'Select a role to see relevant information.'} <span role="img" aria-label="temperature">🌡️</span>
      </div>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Weather Conditions</h3>
        <small className="muted">Local: your region</small>
      </header>

      <div className="current-weather">
        <div className="big-temp">{now.temp}°C</div>
        <div className="w-meta">
          <div>Condition: <strong>{now.condition}</strong></div>
          <div>Humidity: <strong>{now.humidity}%</strong></div>
          <div>Wind: <strong>{now.wind} km/h</strong></div>
        </div>
      </div>

      <div className="forecast">
        {forecast.map((f) => (
          <div key={f.day} className="forecast-card">
            <div className="day">{f.day}</div>
            <div className="f-temp">{f.temp}°C {f.temp >= 30 ? "🔥" : f.temp <= 26 ? "❄️" : "🌡️"}</div>
            <div className="f-cond muted">{f.cond}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 10, background: '#f1f5f9', padding: 10, borderRadius: 6 }}>
        <strong>Role-based advice:</strong> {tips[role] || 'Select a role for tailored advice.'}
      </div>
    </div>
  );
}

export default WeatherConditions;
