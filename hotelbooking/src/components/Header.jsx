import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="section-container"> {/* <-- This div is crucial */}
        <Link to="/" className="logo">
          🏨 HotelBook
        </Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="#">About</Link>
          <Link to="#">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;