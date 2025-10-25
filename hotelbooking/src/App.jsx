// src/App.jsx

import React from 'react';
// The 'BrowserRouter as Router' import is no longer needed
import { Routes, Route } from 'react-router-dom'; 
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';
import HotelDetailPage from './pages/HotelDetailPage';
import ConfirmationPage from './pages/ConfirmationPage';
import './App.css';

function App() {
  // The extra <Router> wrapper has been removed from here
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/hotel/:id" element={<HotelDetailPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;