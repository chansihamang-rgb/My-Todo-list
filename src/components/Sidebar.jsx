import React from "react";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Productivity</h2>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <h3 className="section-title">MAIN</h3>
          <ul>
            <li className="nav-item active">
              <span className="nav-icon">🏠</span>
              <span>Dashboard</span>
            </li>
            <li className="nav-item">
              <span className="nav-icon">📅</span>
              <span>Calendar</span>
            </li>
            <li className="nav-item">
              <span className="nav-icon">⭐</span>
              <span>Important</span>
            </li>
          </ul>
        </div>

        <div className="nav-section">
          <h3 className="section-title">TASKS</h3>
          <ul>
            <li className="nav-item">
              <span className="nav-icon">✓</span>
              <span>All Tasks</span>
              <span className="badge">12</span>
            </li>
            <li className="nav-item">
              <span className="nav-icon">✓✓</span>
              <span>Completed</span>
              <span className="badge">5</span>
            </li>
          </ul>
        </div>

        <div className="nav-section">
          <h3 className="section-title">SETTINGS</h3>
          <ul>
            <li className="nav-item">
              <span className="nav-icon">⚙️</span>
              <span>Settings</span>
            </li>
          </ul>
        </div>
      </nav>

      <div className="user-profile">
        <div className="avatar">JS</div>
        <div className="user-info">
          <h4>John Smith</h4>
          <p>Productivity Master</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
