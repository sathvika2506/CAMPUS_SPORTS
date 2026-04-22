# Sports Facility Booking System

A modern, responsive frontend-only prototype for a university campus sports facility booking system built with React, Vite, React Router, Tailwind CSS, and localStorage.

## Features

- Simple login using student name or ID
- Dashboard with facility cards and live capacity indicators
- Facility filters by type and time of day
- Facility booking flow with date selection and slot status badges
- Overlap prevention for conflicting bookings
- Confirmation screen after successful reservation
- My Bookings page with cancellation and late-cancel warning simulation
- UI notifications, special slot tags, and premium-style transitions
- Booking persistence using browser `localStorage`

## Run Locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## Production Build

```bash
npm run build
```

## Project Structure

```text
src/
  components/   Reusable UI components
  context/      Booking and session state
  data/         Facility metadata
  pages/        Route-based screens
  utils/        Mock logic and helpers
```
