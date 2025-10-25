// src/pages/ConfirmationPage.js

import React from 'react';
import { Link } from 'react-router-dom';

function ConfirmationPage() {
  return (
    <div className="container confirmation-page">
      <h2>Booking Confirmed! ✅</h2>
      <p>Thank you for booking with us. An email with your reservation details has been sent.</p>
      <Link to="/" className="home-btn">
        Back to Home
      </Link>
    </div>
  );
}

export default ConfirmationPage;