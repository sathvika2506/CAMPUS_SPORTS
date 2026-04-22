import { useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, TriangleAlert } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import BookingModal from '../components/BookingModal';
import SlotCard from '../components/SlotCard';
import { useBooking } from '../context/BookingContext';
import { formatDisplayDate, getToday } from '../utils/helpers';
import { getFacilityById, getFacilityLiveCapacity, getSlotsForFacility } from '../utils/mockData';

export default function BookingPage() {
  const { facilityId } = useParams();
  const navigate = useNavigate();
  const { bookings, createBooking } = useBooking();
  const facility = getFacilityById(facilityId);
  const [date, setDate] = useState(getToday());
  const [selectedSlot, setSelectedSlot] = useState(null);

  const slots = useMemo(() => {
    if (!facility) return [];
    return getSlotsForFacility(facility, date, bookings);
  }, [bookings, date, facility]);

  if (!facility) {
    return (
      <div className="surface-card p-8">
        <p className="text-lg font-semibold text-slate-900">Facility not found.</p>
        <Link to="/" className="mt-4 inline-flex text-brand-600">
          Return to dashboard
        </Link>
      </div>
    );
  }

  const capacity = getFacilityLiveCapacity(facility);
  const dateLabel = formatDisplayDate(date);

  const handleConfirmBooking = () => {
    const result = createBooking({
      facilityId: facility.id,
      date,
      slot: selectedSlot,
    });

    if (result.ok) {
      setSelectedSlot(null);
      navigate('/confirmation');
    }
  };

  return (
    <div className="space-y-6">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
        <ArrowLeft size={16} />
        Back to dashboard
      </Link>

      <section className="surface-card overflow-hidden">
        <div className={`bg-gradient-to-r ${facility.accent} p-6 text-white sm:p-8`}>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
            {facility.type}
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-display text-4xl font-bold">{facility.name}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85">
                {facility.description} Book a slot, watch crowd levels, and avoid overlapping with
                your existing campus reservations.
              </p>
            </div>
            <div className="rounded-[24px] bg-white/15 p-4 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Live load</p>
              <p className="mt-2 text-3xl font-bold">{capacity.percent}%</p>
              <p className="text-sm text-white/80">
                {capacity.label} crowd, {capacity.occupied}/{capacity.total} active
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[28px] bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">Select date</p>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <label className="text-sm font-semibold text-slate-700">Booking day</label>
              <div className="mt-3 flex items-center gap-3">
                <CalendarDays size={18} className="text-brand-500" />
                <input
                  type="date"
                  value={date}
                  min={getToday()}
                  onChange={(event) => setDate(event.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none"
                />
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              <div className="flex items-start gap-3">
                <TriangleAlert size={18} className="mt-0.5" />
                <p>
                  Late cancellations inside 2 hours trigger a simulated no-show warning to mirror
                  real campus booking policies.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Available slots
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">{dateLabel}</h2>
              </div>
              <p className="text-sm font-medium text-slate-500">{slots.length} listed</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {slots.map((slot) => (
                <SlotCard key={slot.id} slot={slot} onBook={setSelectedSlot} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        open={Boolean(selectedSlot)}
        onClose={() => setSelectedSlot(null)}
        onConfirm={handleConfirmBooking}
        facility={facility}
        slot={selectedSlot}
        dateLabel={dateLabel}
      />
    </div>
  );
}
