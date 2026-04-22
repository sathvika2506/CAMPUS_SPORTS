import { CalendarDays, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

export default function ConfirmationPage() {
  const { lastBooking } = useBooking();

  if (!lastBooking) return <Navigate to="/" replace />;

  return (
    <section className="surface-card overflow-hidden p-6 sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[30px] bg-slate-950 p-6 text-white shadow-glow">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
            <CheckCircle2 size={30} />
          </div>
          <p className="mt-6 chip border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
            <Sparkles size={14} />
            Booking confirmed
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold">You’re all set for the session.</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
            Your reservation has been saved locally on this device and is now visible inside My
            Bookings.
          </p>
        </div>

        <div className="rounded-[30px] bg-slate-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">
            Reservation details
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">
            {lastBooking.facilityName}
          </h2>

          <div className="mt-6 space-y-4 text-sm text-slate-700">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
              <CalendarDays size={18} className="text-brand-500" />
              <div>
                <p className="font-semibold">{lastBooking.dateLabel}</p>
                <p className="text-slate-500">{lastBooking.timeLabel}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
              <MapPin size={18} className="text-brand-500" />
              <div>
                <p className="font-semibold">{lastBooking.location}</p>
                <p className="text-slate-500">{lastBooking.facilityType}</p>
              </div>
            </div>
            {lastBooking.tag && (
              <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-brand-700">
                Special tag applied: {lastBooking.tag}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/my-bookings"
              className="w-full rounded-2xl bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Go to My Bookings
            </Link>
            <Link
              to="/"
              className="w-full rounded-2xl border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Book Another Slot
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
