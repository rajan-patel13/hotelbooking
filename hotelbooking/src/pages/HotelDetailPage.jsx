// src/pages/HotelDetailPage.js

import React from 'react';
import { useParams } from 'react-router-dom';
import { hotels } from '../data/mockHotels';
import BookingForm from '../components/BookingForm';

function HotelDetailPage() {
  const { id } = useParams();
  const hotel = hotels.find((h) => h.id === parseInt(id));

  if (!hotel) {
    return <div>Hotel not found.</div>;
  }

  return (
    <div className="container hotel-detail-page">
      <h2>{hotel.name}</h2>
      <img src={hotel.image} alt={hotel.name} className="hotel-detail-image" />
      <div className="hotel-detail-content">
        <div className="hotel-info">
          <h3>{hotel.location}</h3>
          <p>⭐ {hotel.rating} / 5.0</p>
          <p className="price">${hotel.price} / night</p>
          <p className="description">{hotel.description}</p>
        </div>
        <div className="booking-widget">
            <BookingForm hotel={hotel} />
        </div>
      </div>
    </div>
  );
}

export default HotelDetailPage;