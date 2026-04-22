import { BellRing, CalendarRange, LogOut, Sparkles } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from '../lib/motion';
import { useBooking } from '../context/BookingContext';

export default function Navbar() {
  const { user, notifications, logout } = useBooking();

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <header className="glass-panel sticky top-4 z-20 overflow-hidden px-4 py-4 sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-brand-100/80">Campus Sports</p>
            <h1 className="font-display text-2xl font-bold text-white">Sports Facility Booking</h1>
          </div>
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="hidden rounded-2xl bg-white/10 p-3 text-brand-100 sm:block"
          >
            <Sparkles size={20} />
          </motion.div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <nav className="surface-card flex items-center gap-2 px-2 py-2">
            <NavLink to="/" end className={navClass}>
              Explore
            </NavLink>
            <NavLink to="/my-bookings" className={navClass}>
              My Bookings
            </NavLink>
          </nav>

          <div className="surface-card flex items-center gap-3 px-4 py-3">
            <div className="rounded-2xl bg-brand-50 p-2 text-brand-600">
              <BellRing size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Notifications
              </p>
              <p className="truncate text-sm font-medium text-slate-700">{notifications[0]?.text}</p>
            </div>
          </div>

          <div className="surface-card flex items-center gap-3 px-4 py-3">
            <div className="rounded-2xl bg-slate-100 p-2 text-slate-700">
              <CalendarRange size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Signed in</p>
              <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="ml-2 rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
              aria-label="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
