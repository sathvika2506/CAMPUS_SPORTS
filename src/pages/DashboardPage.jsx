import { useMemo, useState } from 'react';
import FacilityCard from '../components/FacilityCard';
import FilterBar from '../components/FilterBar';
import HeroPanel from '../components/HeroPanel';
import { facilities, facilityTypes, timeFilters } from '../data/facilities';
import { getHighlights, getSlotsForFacility } from '../utils/mockData';
import { getToday, slugIncludes } from '../utils/helpers';
import { useBooking } from '../context/BookingContext';

export default function DashboardPage() {
  const { bookings, notifications } = useBooking();
  const [search, setSearch] = useState('');
  const [facilityType, setFacilityType] = useState('All');
  const [timeFilter, setTimeFilter] = useState('All');

  const filteredFacilities = useMemo(() => {
    return facilities.filter((facility) => {
      const matchesSearch =
        slugIncludes(facility.name, search) ||
        slugIncludes(facility.type, search) ||
        slugIncludes(facility.location, search);
      const matchesType = facilityType === 'All' || facility.type === facilityType;
      const matchesTime =
        timeFilter === 'All' ||
        getSlotsForFacility(facility, getToday(), bookings).some(
          (slot) => slot.timeOfDay === timeFilter && slot.status !== 'Full',
        );

      return matchesSearch && matchesType && matchesTime;
    });
  }, [bookings, facilityType, search, timeFilter]);

  const highlights = getHighlights();

  return (
    <div className="space-y-6">
      <HeroPanel />

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">
            Smart nudges
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Notifications and campus updates
          </h2>
          <div className="mt-5 grid gap-3">
            {notifications.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">
            Live feed
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Crowd management highlights
          </h2>
          <div className="mt-5 space-y-3">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-2xl bg-slate-950 p-4 text-white">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FilterBar
        search={search}
        setSearch={setSearch}
        facilityType={facilityType}
        setFacilityType={setFacilityType}
        timeFilter={timeFilter}
        setTimeFilter={setTimeFilter}
        facilityTypes={facilityTypes}
        timeFilters={timeFilters}
      />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Discover
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
              Facilities on campus
            </h2>
          </div>
          <p className="text-sm font-medium text-slate-500">{filteredFacilities.length} facilities</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredFacilities.map((facility) => (
            <FacilityCard key={facility.id} facility={facility} />
          ))}
        </div>
      </section>
    </div>
  );
}
