// src/components/SearchBar.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBar() {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!destination || !checkIn || !checkOut) {
      alert('Please fill in all fields.');
      return;
    }
    // Navigate to the results page with query parameters
    navigate(`/results?destination=${destination}&checkin=${checkIn}&checkout=${checkOut}`);
  };

  return (
    <form onSubmit={handleSearch} className="search-bar">
      <input
        type="text"
        placeholder="e.g., Goa, Manali"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <div className="date-picker">
        <label>Check-in</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </div>
      <div className="date-picker">
        <label>Check-out</label>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;