import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="topbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand" aria-label="Lemonade home">
          <span className="brand-fruit" aria-hidden="true"><span /></span>
          <span>lemonade<span className="brand-period">.</span></span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/items" className={navClass}>All titles</NavLink>
          <NavLink to="/movies" className={navClass}>Movies</NavLink>
          <NavLink to="/series" className={navClass}>Series</NavLink>
          <NavLink to="/diary" className={navClass}>Diary</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
