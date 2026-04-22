import { facilities, slotLabels } from '../data/facilities';
import { getCapacityTone, getSlotTag, getTimeCategory } from './helpers';

function seededValue(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getFacilityLiveCapacity(facility) {
  const hour = new Date().getHours();
  const base = facility.baseCapacity;
  const swing = (seededValue(`${facility.id}-${hour}`) % 36) + 12;
  const occupied = Math.min(base, Math.round((base * swing) / 100 + (hour > 16 ? base * 0.35 : base * 0.15)));
  const percent = Math.min(100, Math.round((occupied / base) * 100));
  return {
    occupied,
    total: base,
    percent,
    ...getCapacityTone(percent),
  };
}

export function getSlotsForFacility(facility, date, bookings) {
  return slotLabels
    .map((label, index) => {
      const startHour = [6, 7, 8, 9, 11, 13, 15, 16, 17, 18, 19][index];
      if (startHour < facility.opensAt || startHour >= facility.closesAt) return null;

      const seed = seededValue(`${facility.id}-${date}-${startHour}`);
      const load = seed % 100;
      let status = 'Available';
      if (load > 76) status = 'Full';
      else if (load > 52) status = 'Limited';

      const alreadyBooked = bookings.some(
        (booking) =>
          booking.facilityId === facility.id &&
          booking.date === date &&
          booking.startHour === startHour,
      );

      if (alreadyBooked) status = 'Booked';

      return {
        id: `${facility.id}-${date}-${startHour}`,
        label,
        startHour,
        endHour: startHour + 1,
        status,
        spotsLeft: status === 'Full' ? 0 : Math.max(1, 12 - (seed % 11)),
        crowdPercent: Math.min(100, 18 + (seed % 82)),
        timeOfDay: getTimeCategory(startHour),
        tag: getSlotTag({ startHour, facilityType: facility.type }),
      };
    })
    .filter(Boolean);
}

export function getHighlights() {
  return [
    {
      title: 'Peak Hour Alert',
      description: 'Gym demand is highest from 5 PM to 7 PM today.',
    },
    {
      title: 'Women Only Session',
      description: 'Dedicated morning gym slot is open for early registrations.',
    },
    {
      title: 'Varsity Hold Window',
      description: 'Court priority releases to all students 2 hours before start.',
    },
  ];
}

export function getFacilityById(facilityId) {
  return facilities.find((facility) => facility.id === facilityId);
}
