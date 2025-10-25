# Hotel Booking System

A full-stack web application for hotel booking built with React and Node.js.

## Features

- Browse available hotels
- Search hotels by location and preferences
- View detailed hotel information and room types
- Make hotel reservations
- Booking confirmation system
- Responsive design for mobile and desktop

## Project Structure

```
hotel-booking-system/
├── src/                    # Frontend React application
│   ├── components/         # Reusable React components
│   │   ├── BookingForm    # Hotel booking form component
│   │   ├── Header         # Application header
│   │   ├── Footer         # Application footer
│   │   ├── HotelCard      # Hotel display card
│   │   └── SearchBar      # Search functionality
│   ├── pages/             # Page components
│   │   ├── HomePage       # Landing page
│   │   ├── ResultsPage    # Search results
│   │   ├── HotelDetailPage# Individual hotel details
│   │   └── ConfirmationPage# Booking confirmation
│   └── data/              # Mock data and constants
└── hotel-booking-api/     # Backend Node.js server
```

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Install frontend dependencies:
```bash
npm install
```

2. Install backend dependencies:
```bash
cd hotel-booking-api
npm install
```

## Running the Application

1. Start the backend server:
```bash
cd hotel-booking-api
npm start
# or
node server.js
```
The API server will start on http://localhost:3000

2. In a new terminal, start the frontend development server:
```bash
# From the root directory
npm run dev
```
The frontend will be available on http://localhost:5173

## Technologies Used

### Frontend
- React with Vite
- React Router for navigation
- Modern CSS for styling

### Backend
- Node.js
- Express.js
- RESTful API architecture

## Development

The project uses Vite for fast development with features like:
- Hot Module Replacement (HMR)
- ESLint configuration
- Modern development tools and optimizations
