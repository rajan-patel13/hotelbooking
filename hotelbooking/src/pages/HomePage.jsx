import React from 'react';
import SearchBar from '../components/SearchBar';

function HomePage() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="section-container"> {/* <-- This div is crucial */}
          <h1>Find your next stay</h1>
          <p>Search low prices on hotels for your dream vacation.</p>
          <SearchBar />
        </div>
      </div>
    </div>
  );
}

export default HomePage;