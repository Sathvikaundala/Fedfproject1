import React, { useState, useEffect } from "react";

function Resources({ role }) {
  // Example guides with role-based info
  const guides = [
    {
      id: 1,
      title: "Soil Health Basics",
      type: "Guide",
      description:
        "Understand soil types, fertility, and simple techniques to improve yields.",
      url: "#",
      details: {
        admin: "Review and update soil health content regularly.",
        farmer: "Learn how to test and improve your soil for better crops.",
        expert: "Share advanced soil management tips and answer farmer questions.",
        public: "Discover why healthy soil matters for food security."
      }
    },
    {
      id: 2,
      title: "Water-Saving Irrigation",
      type: "Video",
      description: "Small-scale irrigation methods that conserve water and costs.",
      url: "#",
      details: {
        admin: "Ensure video content is accurate and up-to-date.",
        farmer: "Find affordable irrigation ideas for your field.",
        expert: "Provide feedback on new irrigation technologies.",
        public: "See how farmers use smart irrigation to save water."
      }
    },
    {
      id: 3,
      title: "Organic Pest Management",
      type: "Article",
      description: "Natural pest control methods suited for small farmers.",
      url: "#",
      details: {
        admin: "Monitor article engagement and update with new research.",
        farmer: "Try safe pest control methods for your crops.",
        expert: "Contribute case studies and answer pest management questions.",
        public: "Learn about eco-friendly farming practices."
      }
    }
  ];

  const [selectedGuide, setSelectedGuide] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [savedIds, setSavedIds] = useState([]);

  // load saved ids from localStorage on first render
  useEffect(() => {
    const raw = localStorage.getItem("savedGuides");
    if (raw) setSavedIds(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem("savedGuides", JSON.stringify(savedIds));
  }, [savedIds]);

  // Role-specific info
  const roleInfo = {
    Admin: "👨‍💼 Admin: Manage all farming resources, update guides, and monitor user engagement for accuracy and relevance.",
    Farmer: "👨‍🌾 Farmer: Access practical guides, save your favorite resources, and use tools to boost your productivity.",
    Expert: "🧑‍🔬 Expert: Contribute expert advice, create educational content, and answer farmers' questions.",
    Public: "🌱 Public: Discover farming knowledge, learn about agriculture, and join community discussions."
  };
  return (
    <div className="resources" style={{background: 'linear-gradient(120deg, #e0f2fe 60%, #bbf7d0 100%)', borderRadius: 18, boxShadow: '0 4px 24px #bae6fd44', padding: '18px 0'}}>
      <div style={{background: '#d1fae5', color: '#065f46', borderRadius: 10, padding: '10px 18px', margin: '0 0 16px 0', fontWeight: 500, fontSize: 16}}>
        <span role="img" aria-label="book">📚</span> {roleInfo[role] || 'Select a role to see relevant information.'}
      </div>
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <h3>Farming Resources</h3>
              <small style={{ color: "#6b7280" }}>Updated: 2 days ago</small>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#065f46", fontWeight: 600 }}>Saved: {savedIds.length}</span>
              {savedIds.length > 0 && (
                <button className="secondary-btn" onClick={() => setSavedIds([])} aria-label="Clear saved">
                  Clear
                </button>
              )}
            </div>
          </header>

      <p className="muted">Curated learning material — guides, short videos and tools to help increase productivity.<br />
      <span style={{ color: '#374151', fontSize: 13 }}>
        <strong>Roles:</strong> Admin (manage content), Farmer (access resources), Expert (support & educate), Public (explore & discuss)
      </span>
      </p>

      <div className="card-grid">
        {guides.map((g) => (
          <article key={g.id} className="resource-card">
            <div className="card-head">
              <strong>{g.title}</strong>
              <span className="chip">{g.type}</span>
            </div>
            <p className="card-desc">{g.description}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                className="link"
                aria-label={`View ${g.title}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedGuide(g);
                  setShowModal(true);
                }}
              >
                View
              </button>
              <button
                className="secondary-btn"
                onClick={() => {
                  if (!savedIds.includes(g.id)) setSavedIds((s) => [...s, g.id]);
                }}
                aria-pressed={savedIds.includes(g.id)}
                disabled={savedIds.includes(g.id)}
              >
                {savedIds.includes(g.id) ? "Saved" : "Save"}
              </button>
            </div>
          </article>
        ))}
      </div>

      <section style={{ marginTop: 18 }}>
        <h4>Quick tools</h4>
        <ul className="tools-list">
          <li>Seed calculator — estimate seed quantity for field size</li>
          <li>Fertilizer planner — recommended schedule by crop</li>
          <li>Local extension contacts — find nearby advisors</li>
        </ul>
      </section>

      {/* Details modal / drawer */}
      {showModal && selectedGuide && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "rgba(0,0,0,0.4)",
            padding: 20,
            zIndex: 2000
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 8,
              minWidth: 320,
              maxWidth: 720
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3>{selectedGuide.title}</h3>
              <small style={{ color: "#6b7280" }}>{selectedGuide.type}</small>
            </header>
            <p style={{ color: "#374151", marginTop: 8 }}>
              {selectedGuide.description}
            </p>
            <div style={{ marginTop: 12 }}>
              <strong>Role-based Information</strong>
              <ul style={{ marginTop: 8 }}>
                <li><b>Admin:</b> {selectedGuide.details.admin}</li>
                <li><b>Farmer:</b> {selectedGuide.details.farmer}</li>
                <li><b>Expert:</b> {selectedGuide.details.expert}</li>
                <li><b>Public:</b> {selectedGuide.details.public}</li>
              </ul>
            </div>
            <div style={{ marginTop: 12 }}>
              <strong>What you'll learn</strong>
              <ul style={{ marginTop: 8 }}>
                <li>Background and rationale for {selectedGuide.title.toLowerCase()}</li>
                <li>Step-by-step recommendations and expected outcomes</li>
                <li>Practical tips tailored for smallholder farmers</li>
              </ul>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
              <button className="secondary-btn" onClick={() => setShowModal(false)}>
                Close
              </button>
              <a
                href={selectedGuide.url}
                onClick={(e) => e.preventDefault()}
                style={{ marginLeft: 8 }}
                className="primary-btn"
              >
                Open Resource
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Resources;
