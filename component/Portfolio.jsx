import React, { useState } from 'react';
import data from "../constant/data"; // ✅ points to data.js

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("all");

  // filter dynamically
  const filteredProjects =
    activeTab === "all"
      ? data
      : data.filter(p => p.category === activeTab);

  // get categories dynamically from data (no need to hardcode)
  const categories = ["all", ...new Set(data.map(p => p.category))];

  return (
    <section id="portfolio" className="section" style={{ background: 'hsl(var(--muted)/.25)' }}>
      <div className="container">
        <h2 className="title">My <span className="accent">Portfolio</span></h2>

        {/* Tabs */}
        <div className="tabs" role="tablist" aria-label="Portfolio categories">
          {categories.map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "all" ? "All" : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects - dynamic grid */}
        <div className="projects">
          {filteredProjects.map(project => (
            <div className="card" key={project.id}>
              <div className="thumb">{project.icon}</div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <button className="btn" disabled>Coming Soon</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
