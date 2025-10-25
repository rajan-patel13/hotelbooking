// src/pages/ResultsPage.jsx

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
// We no longer need to import the mock data
// import { hotels } from '../data/mockHotels'; 
import HotelCard from '../components/HotelCard';

function ResultsPage() {
  const [searchParams] = useSearchParams();
  const destination = searchParams.get('destination');
  
  // State to store hotels from the API
  const [hotels, setHotels] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Loading state

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    // Define the async function to fetch data
    const fetchHotels = async () => {
      try {
        setIsLoading(true);
        // Fetch data from your new backend API
        const response = await fetch('http://localhost:4000/api/hotels');
        const data = await response.json();
        setHotels(data); // Update state with fetched hotels
      } catch (error) {
        console.error("Failed to fetch hotels:", error);
      } finally {
        setIsLoading(false); // Set loading to false after fetch
      }
    };

    fetchHotels(); // Call the function
  }, []); // The empty array [] means this effect runs only once

  // Simple filtering logic based on the destination
  const filteredHotels = hotels.filter(
    (hotel) => hotel.location.toLowerCase() === destination.toLowerCase()
  );

  if (isLoading) {
    return <div className="page-container"><h2>Loading hotels...</h2></div>;
  }

  return (
    <div className="page-container results-page">
      <h2>Results for: <span>{destination}</span></h2>
      <div className="hotel-list">
        {filteredHotels.length > 0 ? (
          filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))
        ) : (
          <p>No hotels found for your search criteria.</p>
        )}
      </div>
    </div>
  );
}

export default ResultsPage;