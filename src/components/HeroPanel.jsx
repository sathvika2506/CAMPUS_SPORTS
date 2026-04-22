import { ArrowRight, Clock3, MapPin, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from '../lib/motion';
import { useBooking } from '../context/BookingContext';

export default function HeroPanel() {
  const { user, bookings } = useBooking();
  const nextBooking = bookings[0];

  return (
    <section className="relative overflow-hidden rounded-[32px] bg-slate-950 px-5 py-6 shadow-glow sm:px-8 sm:py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(72,184,255,0.25),transparent_26%),radial-gradient(circle_at_left,rgba(142,242,206,0.18),transparent_20%)]" />
      <div className="relative grid gap-6 lg:grid-cols-[1.35fr_0.9fr]">
        <div>
          <p className="chip border-brand-400/20 bg-brand-400/10 text-brand-100">
            <Zap size={14} />
            Real-time campus booking prototype
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            Book courts, pools, and training slots without the rush-hour chaos.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Welcome, {user?.name}. Explore live capacity, reserve a slot in seconds, and avoid
            overlapping schedules with smart client-side booking checks.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/my-bookings"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
            >
              View My Bookings
              <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Clock3 size={16} />
              Peak slots update every refresh
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-md"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-100/70">
            Next up
          </p>
          {nextBooking ? (
            <div className="mt-5 space-y-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {nextBooking.facilityName}
                </h3>
                <p className="mt-1 text-slate-300">{nextBooking.timeLabel}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <MapPin size={16} />
                {nextBooking.location}
              </div>
              <div className="rounded-3xl bg-brand-400/10 p-4 text-sm text-brand-50">
                <p className="font-semibold">Booking confirmed</p>
                <p className="mt-1 text-brand-100/80">{nextBooking.dateLabel}</p>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-[24px] border border-dashed border-white/20 p-6 text-sm text-slate-300">
              No upcoming slots yet. Pick a facility card below to make your first booking.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
