// src/components/BookingForm.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function BookingForm({ hotel }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please enter your name and email.');
      return;
    }
    // In a real app, you would process the booking here.
    // For now, we'll just navigate to a confirmation page.
    console.log(`Booking for ${hotel.name} by ${name} (${email})`);
    navigate('/confirmation');
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h3>Book Your Stay</h3>
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="book-now-btn">Book Now</button>
    </form>
  );
}

export default BookingForm;