import { Search } from 'lucide-react';

export default function FilterBar({
  search,
  setSearch,
  facilityType,
  setFacilityType,
  timeFilter,
  setTimeFilter,
  facilityTypes,
  timeFilters,
}) {
  return (
    <section className="surface-card mt-6 p-4 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search gym, court, aquatics..."
            className="w-full bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
          />
        </label>

        <select
          value={facilityType}
          onChange={(event) => setFacilityType(event.target.value)}
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-brand-300"
        >
          {facilityTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>

        <select
          value={timeFilter}
          onChange={(event) => setTimeFilter(event.target.value)}
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-brand-300"
        >
          {timeFilters.map((filter) => (
            <option key={filter}>{filter}</option>
          ))}
        </select>
      </div>
    </section>
  );
}
