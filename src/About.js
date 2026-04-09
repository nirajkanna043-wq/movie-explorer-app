import React from "react";

function About() {
  return (
    <div className="card">
      {/* Header */}
      <div className="about-header">
        <div className="about-badge">🎬</div>
        <div>
          <h2>About</h2>
          <p>Movie Explorer — React fundamentals project</p>
        </div>
      </div>

      {/* Feature grid */}
      <div className="about-grid">
        <div className="about-item">
          <div className="about-item-icon">🗂️</div>
          <h4>React Router</h4>
          <p>Multi-page navigation with BrowserRouter, Routes, and NavLink for seamless transitions.</p>
        </div>
        <div className="about-item">
          <div className="about-item-icon">⚡</div>
          <h4>State Management</h4>
          <p>Global watchlist state lifted to App.js, passed as props across all components.</p>
        </div>
        <div className="about-item">
          <div className="about-item-icon">🏗️</div>
          <h4>Class Components</h4>
          <p>Watchlist uses a class component with local state and lifecycle-ready architecture.</p>
        </div>
        <div className="about-item">
          <div className="about-item-icon">🎨</div>
          <h4>Cinematic UI</h4>
          <p>Film-strip motifs, Bebas Neue typography, and a deep dark palette inspired by cinema.</p>
        </div>
      </div>

      {/* Tech stack */}
      <div style={{ borderTop: "1px solid var(--border)", paddingTop: "20px", marginTop: "4px" }}>
        <div className="section-label" style={{ marginBottom: "12px" }}>Built With</div>
        <div className="about-tech">
          {["React 18", "React Router v6", "CSS3", "Google Fonts", "Bebas Neue", "Playfair Display"].map((t) => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;