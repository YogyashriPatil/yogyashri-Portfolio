import React from "react";
import { FiHome, FiUser, FiBookOpen, FiBriefcase, FiCpu, FiFolder } from "react-icons/fi";
import "../styles/Sidebar.css";

const sidebarItems = [
  { id: "home", label: "Home", icon: FiHome },
  { id: "about", label: "About", icon: FiUser },
  { id: "education", label: "Education", icon: FiBookOpen },
  { id: "experience", label: "Experience", icon: FiBriefcase },
  { id: "skills", label: "Skills", icon: FiCpu },
  { id: "projects", label: "Projects", icon: FiFolder },
];

function Sidebar({ active, onNavigate }) {
  return (
    <aside className="sidebar" aria-label="Primary">
      <a
        href="#home"
        className="sidebar-logo"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("home");
        }}
        aria-label="Go to home"
      >
        <span>[</span>YP<span>]</span>
      </a>

      <nav className="sidebar-nav">
        {sidebarItems.map(({ id, label, icon }, i) => (
          <button
            key={id}
            type="button"
            className={`sidebar-item ${active === id ? "active" : ""}`}
            style={{ "--i": i }}
            onClick={() => onNavigate(id)}
            aria-label={label}
            aria-current={active === id ? "page" : undefined}
          >
            {React.createElement(icon, { className: "sidebar-icon" })}
            <span className="sidebar-tooltip">
              <span className="tooltip-prefix">~/</span>
              {label}
            </span>
          </button>
        ))}
      </nav>

      <span className="sidebar-status" aria-hidden="true" />
    </aside>
  );
}

export default Sidebar;
