import { CalendarDays, Clock3, MapPin, Tag } from 'lucide-react';

export default function BookingSummaryCard({ booking, onCancel }) {
  return (
    <article className="surface-card p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">
            {booking.facilityType}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
            {booking.facilityName}
          </h3>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} className="text-brand-500" />
              {booking.dateLabel}
            </div>
            <div className="flex items-center gap-2">
              <Clock3 size={16} className="text-brand-500" />
              {booking.timeLabel}
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-brand-500" />
              {booking.location}
            </div>
            {booking.tag && (
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-brand-500" />
                {booking.tag}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <span className="chip border-emerald-200 bg-emerald-50 text-emerald-700">
            {booking.status}
          </span>
          <button
            type="button"
            onClick={() => onCancel(booking.id)}
            className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
          >
            Cancel Booking
          </button>
        </div>
      </div>
    </article>
  );
}
