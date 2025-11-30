function MarketPrices({ role }) {
  // sample live-style data — in a real app you'd fetch this from an API
  const prices = [
    { crop: "Wheat", price: 2200, unit: "₹/quintal", change: -1.2 },
    { crop: "Rice", price: 2500, unit: "₹/quintal", change: +0.4 },
    { crop: "Cotton", price: 6000, unit: "₹/quintal", change: +2.1 },
    { crop: "Corn", price: 1800, unit: "₹/quintal", change: -0.8 }
  ];

  // Role-based tips
  const tips = {
    Admin: "Monitor price data accuracy and update sources regularly.",
    Farmer: "Use prices to plan sales, storage, and crop selection.",
    Expert: "Share market analysis and help farmers interpret trends.",
    Public: "Explore how market prices affect food supply and costs."
  };

  // Role-specific info
  const roleInfo = {
    Admin: "👨‍💼 Admin: Update and verify market prices, analyze trends, and ensure data is current for all users.",
    Farmer: "👨‍🌾 Farmer: Track crop prices, plan your sales, and make informed decisions for better profits.",
    Expert: "🧑‍🔬 Expert: Share market insights, interpret price changes, and support farmers with analysis.",
    Public: "🌱 Public: Explore how market prices impact food supply, costs, and local communities."
  };
  return (
    <div className="market" style={{background: 'linear-gradient(120deg, #fef9c3 60%, #fde68a 100%)', borderRadius: 18, boxShadow: '0 4px 24px #f59e4244', padding: '18px 0'}}>
      <div style={{background: '#fef3c7', color: '#b45309', borderRadius: 10, padding: '10px 18px', margin: '0 0 16px 0', fontWeight: 500, fontSize: 16}}>
        {roleInfo[role] || 'Select a role to see relevant information.'}
      </div>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Market Prices</h3>
        <small style={{ color: "#6b7280" }}>Last updated: 1 hour ago</small>
      </header>

      <p className="muted">Regional average prices — use this for planning sales and storing decisions.</p>

      <table className="prices-table" role="table" aria-label="Market prices">
        <thead>
          <tr>
            <th>Crop</th>
            <th>Price</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {prices.map((p) => (
            <tr key={p.crop}>
              <td>{p.crop}</td>
              <td>
                <strong>{p.price}</strong> <span className="muted">{p.unit}</span>
              </td>
              <td className={p.change >= 0 ? "pos" : "neg"}>
                {p.change >= 0 ? `+${p.change}%` : `${p.change}%`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="chart-sparkline" aria-hidden>
        <div className="bar" style={{ width: "70%", background: "linear-gradient(90deg,#16a34a,#0ea5e9)" }} />
      </div>

      <p style={{ marginTop: 12 }} className="muted">Tip: watch seasonal trends — prices sometimes drop immediately after harvest.</p>
      <div style={{ marginTop: 10, background: '#f1f5f9', padding: 10, borderRadius: 6 }}>
        <strong>Role-based advice:</strong> {tips[role] || 'Select a role for tailored advice.'}
      </div>
    </div>
  );
}

export default MarketPrices;
