import { AlertCircle, CheckCircle2, Clock3, ShieldAlert } from 'lucide-react';

const statusStyles = {
  Available: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    button: 'bg-slate-900 text-white hover:bg-brand-600',
    icon: CheckCircle2,
  },
  Limited: {
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    button: 'bg-amber-500 text-white hover:bg-amber-600',
    icon: AlertCircle,
  },
  Full: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    button: 'bg-slate-200 text-slate-500 cursor-not-allowed',
    icon: ShieldAlert,
  },
  Booked: {
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    button: 'bg-slate-200 text-slate-500 cursor-not-allowed',
    icon: CheckCircle2,
  },
};

export default function SlotCard({ slot, onBook }) {
  const tone = statusStyles[slot.status];
  const Icon = tone.icon;

  return (
    <article className="surface-card p-4 transition hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-slate-900">{slot.label}</p>
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <Clock3 size={16} />
            {slot.timeOfDay}
          </div>
        </div>
        <span className={`chip ${tone.badge}`}>
          <Icon size={14} />
          {slot.status}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {slot.tag && <span className="chip border-slate-200 bg-slate-50 text-slate-600">{slot.tag}</span>}
        <span className="chip border-brand-100 bg-brand-50 text-brand-700">
          {slot.crowdPercent}% expected occupancy
        </span>
        {slot.status !== 'Full' && slot.status !== 'Booked' && (
          <span className="chip border-emerald-200 bg-emerald-50 text-emerald-700">
            {slot.spotsLeft} spots left
          </span>
        )}
      </div>

      <button
        type="button"
        disabled={slot.status === 'Full' || slot.status === 'Booked'}
        onClick={() => onBook(slot)}
        className={`mt-5 w-full rounded-2xl px-4 py-3 text-sm font-semibold transition ${tone.button}`}
      >
        {slot.status === 'Available' || slot.status === 'Limited' ? 'Reserve Slot' : 'Unavailable'}
      </button>
    </article>
  );
}
