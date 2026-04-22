import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { facilities } from '../data/facilities';
import { formatDisplayDate, getReminderText } from '../utils/helpers';

const BookingContext = createContext(null);

const STORAGE_KEYS = {
  user: 'sports-booking-user',
  bookings: 'sports-booking-bookings',
  lastBooking: 'sports-booking-last-booking',
};

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function BookingProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.user, null));
  const [bookings, setBookings] = useState(() => readStorage(STORAGE_KEYS.bookings, []));
  const [lastBooking, setLastBooking] = useState(() => readStorage(STORAGE_KEYS.lastBooking, null));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lastBooking, JSON.stringify(lastBooking));
  }, [lastBooking]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const notifications = useMemo(() => {
    const upcoming = bookings
      .map((booking) => ({
        id: booking.id,
        text: getReminderText(booking),
      }))
      .filter((item) => item.text);

    if (upcoming.length > 0) return upcoming;

    return [
      { id: 'mock-1', text: 'Your slot starts in 30 minutes. Check in to avoid no-show flags.' },
      { id: 'mock-2', text: 'Basketball Court is trending busy this evening. Book early.' },
    ];
  }, [bookings]);

  const login = (identity) => {
    const cleanValue = identity.trim();
    const nextUser = {
      id: cleanValue.toUpperCase().replace(/\s+/g, '-'),
      name: cleanValue,
    };
    setUser(nextUser);
    setToast({ type: 'success', message: `Welcome back, ${nextUser.name}.` });
    navigate('/');
  };

  const logout = () => {
    setUser(null);
    setToast({ type: 'info', message: 'Session cleared on this device.' });
    navigate('/login');
  };

  const createBooking = ({ facilityId, date, slot }) => {
    const facility = facilities.find((item) => item.id === facilityId);
    const hasOverlap = bookings.some(
      (booking) => booking.date === date && booking.startHour === slot.startHour,
    );

    if (hasOverlap) {
      setToast({
        type: 'warning',
        message: 'You already have a booking during this time. Choose a different slot.',
      });
      return { ok: false, reason: 'overlap' };
    }

    if (slot.status === 'Full' || slot.status === 'Booked') {
      setToast({
        type: 'warning',
        message: 'This slot is no longer available. Try another time.',
      });
      return { ok: false, reason: 'unavailable' };
    }

    const booking = {
      id: `${facilityId}-${date}-${slot.startHour}-${Date.now()}`,
      facilityId,
      facilityName: facility.name,
      facilityType: facility.type,
      date,
      dateLabel: formatDisplayDate(date),
      timeLabel: slot.label,
      startHour: slot.startHour,
      endHour: slot.endHour,
      location: facility.location,
      status: 'Confirmed',
      tag: slot.tag,
    };

    setBookings((current) => [booking, ...current].sort((a, b) => a.date.localeCompare(b.date)));
    setLastBooking(booking);
    setToast({
      type: 'success',
      message: `${facility.name} booked for ${slot.label}.`,
    });
    return { ok: true, booking };
  };

  const cancelBooking = (bookingId) => {
    const booking = bookings.find((item) => item.id === bookingId);
    if (!booking) return;

    const slotTime = new Date(`${booking.date}T00:00:00`);
    slotTime.setHours(booking.startHour, 0, 0, 0);
    const diffHours = (slotTime.getTime() - Date.now()) / 3600000;
    const lateCancel = diffHours < 2;

    setBookings((current) => current.filter((item) => item.id !== bookingId));
    setToast({
      type: lateCancel ? 'warning' : 'success',
      message: lateCancel
        ? 'Late cancellation recorded. Repeated no-shows may reduce booking priority.'
        : 'Booking cancelled successfully.',
    });
  };

  const value = {
    user,
    bookings,
    lastBooking,
    toast,
    notifications,
    login,
    logout,
    createBooking,
    cancelBooking,
    clearToast: () => setToast(null),
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  return useContext(BookingContext);
}
