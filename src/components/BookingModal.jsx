import { CalendarDays, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from '../lib/motion';

export default function BookingModal({ open, onClose, onConfirm, facility, slot, dateLabel }) {
  if (!facility || !slot) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-end bg-slate-950/50 p-4 backdrop-blur-sm sm:items-center sm:justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            className="w-full max-w-lg rounded-[30px] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">
                  Confirm booking
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold text-slate-900">
                  {facility.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-4 rounded-[24px] bg-slate-50 p-5">
              <div className="flex items-center gap-3 text-slate-700">
                <CalendarDays size={18} className="text-brand-500" />
                <span className="font-semibold">{dateLabel}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <MapPin size={18} className="text-brand-500" />
                <span className="font-semibold">{facility.location}</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Time slot</p>
                <p className="mt-2 text-lg font-bold text-slate-900">{slot.label}</p>
                {slot.tag && <p className="mt-2 text-sm font-medium text-brand-600">{slot.tag}</p>}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Confirm Reservation
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
