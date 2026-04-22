import { useState } from 'react';
import { ArrowRight, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { motion } from '../lib/motion';
import { useBooking } from '../context/BookingContext';

export default function LoginPage() {
  const { user, login } = useBooking();
  const [identity, setIdentity] = useState('');

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!identity.trim()) return;
    login(identity);
  };

  return (
    <div className="page-shell flex items-center">
      <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[34px] border border-white/10 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl sm:p-8">
          <p className="chip border-brand-400/20 bg-brand-400/10 text-brand-100">
            <Sparkles size={14} />
            Startup-style MVP prototype
          </p>
          <h1 className="mt-6 max-w-xl font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
            Campus sports, booked smarter.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
            A modern sports facility booking experience for university campuses like SRM, designed
            to reduce overcrowding, improve slot visibility, and help students plan around classes.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['Mobile-first', 'Clean responsive UI'],
              ['Live capacity', 'Peak crowd simulation'],
              ['Smart alerts', 'Overlap and no-show warnings'],
            ].map(([title, description]) => (
              <motion.div
                key={title}
                whileHover={{ y: -6 }}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <p className="font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm text-slate-300">{description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="surface-card self-center p-6 sm:p-8">
          <div className="mx-auto max-w-md">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
              <ShieldCheck size={24} />
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold text-slate-900">Quick Login</h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Enter your student name or registration ID to simulate a session on this device.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-600">
                  Student Name or ID
                </span>
                <input
                  value={identity}
                  onChange={(event) => setIdentity(event.target.value)}
                  placeholder="e.g. RA2311003012345 or Aadhira S"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition focus:border-brand-300"
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
              >
                Continue to Dashboard
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-6 rounded-[24px] bg-slate-50 p-4">
              <div className="flex items-center gap-3 text-slate-700">
                <Smartphone size={18} className="text-brand-500" />
                <p className="text-sm font-medium">
                  Demo-ready mobile layout with persistent local bookings.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
