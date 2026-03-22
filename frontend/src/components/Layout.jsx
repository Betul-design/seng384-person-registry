import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">SENG 384 Docker Homework</p>
          <h1>Person Registry Dashboard</h1>
        </div>

        <nav className="nav-links">
          <NavLink to="/" end>
            Registration Form
          </NavLink>
          <NavLink to="/people">
            People List
          </NavLink>
        </nav>
      </header>

      <main>{children}</main>
    </div>
  );
}
