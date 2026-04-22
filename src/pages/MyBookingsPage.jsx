import { CalendarClock, CircleOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookingSummaryCard from '../components/BookingSummaryCard';
import { useBooking } from '../context/BookingContext';

export default function MyBookingsPage() {
  const { bookings, cancelBooking } = useBooking();

  return (
    <div className="space-y-6">
      <section className="surface-card p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">
          My schedule
        </p>
        <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold text-slate-900">My Bookings</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Review your reserved sessions, cancel if your plans changed, and keep your timetable
              conflict-free.
            </p>
          </div>
          <div className="rounded-[24px] bg-slate-50 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Active reservations</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{bookings.length}</p>
          </div>
        </div>
      </section>

      {bookings.length > 0 ? (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <BookingSummaryCard key={booking.id} booking={booking} onCancel={cancelBooking} />
          ))}
        </div>
      ) : (
        <section className="surface-card p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <CircleOff size={28} />
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold text-slate-900">No bookings yet</h2>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            Reserve a slot from the dashboard to start building your campus sports routine.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            <CalendarClock size={16} />
            Explore Facilities
          </Link>
        </section>
      )}
    </div>
  );
}
