import { ArrowRight, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from '../lib/motion';
import { getFacilityLiveCapacity } from '../utils/mockData';

export default function FacilityCard({ facility }) {
  const Icon = facility.icon;
  const capacity = getFacilityLiveCapacity(facility);

  const toneClasses = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <motion.article whileHover={{ y: -6 }} className="surface-card overflow-hidden p-5">
      <div className={`rounded-[24px] bg-gradient-to-br ${facility.accent} p-4 text-white`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
              {facility.type}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold">{facility.name}</h3>
          </div>
          <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
            <Icon size={24} />
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-white/85">{facility.description}</p>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
        <MapPin size={16} />
        {facility.location}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Live capacity
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className={`chip ${toneClasses[capacity.color]}`}>{capacity.label}</span>
            <span className="text-sm font-semibold text-slate-700">{capacity.percent}% full</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <Users size={16} />
          {capacity.occupied}/{capacity.total}
        </div>
      </div>

      <Link
        to={`/facility/${facility.id}`}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
      >
        Book Now
        <ArrowRight size={16} />
      </Link>
    </motion.article>
  );
}
