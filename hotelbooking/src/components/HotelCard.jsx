// src/components/HotelCard.js

import React from 'react';
import { Link } from 'react-router-dom';

function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">
      <img src={hotel.image} alt={hotel.name} />
      <div className="hotel-card-info">
        <h3>{hotel.name}</h3>
        <p>{hotel.location}</p>
        <p className="price">${hotel.price} / night</p>
        <p>⭐ {hotel.rating}</p>
        <Link to={`/hotel/${hotel.id}`} className="view-details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default HotelCard;