export function formatDisplayDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getToday() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().split('T')[0];
}

export function slugIncludes(source, query) {
  return source.toLowerCase().includes(query.toLowerCase());
}

export function getTimeCategory(startHour) {
  if (startHour < 12) return 'Morning';
  if (startHour < 17) return 'Afternoon';
  return 'Evening';
}

export function getCapacityTone(percent) {
  if (percent < 40) return { label: 'Low', color: 'emerald' };
  if (percent < 75) return { label: 'Medium', color: 'amber' };
  return { label: 'High', color: 'rose' };
}

export function getSlotTag(slot) {
  if (slot.startHour === 6 && slot.facilityType === 'Fitness') return 'Women Only';
  if (slot.startHour >= 17 && slot.facilityType === 'Court') return 'Varsity Priority';
  if (slot.startHour === 8 && slot.facilityType === 'Aquatics') return 'Coached Batch';
  return null;
}

export function getSlotDateTime(date, startHour) {
  const result = new Date(`${date}T00:00:00`);
  result.setHours(startHour, 0, 0, 0);
  return result;
}

export function getReminderText(booking) {
  const now = new Date();
  const slotTime = getSlotDateTime(booking.date, booking.startHour);
  const diffMins = Math.round((slotTime.getTime() - now.getTime()) / 60000);

  if (diffMins >= 0 && diffMins <= 30) {
    return `Your ${booking.facilityName} slot starts in ${diffMins} minutes.`;
  }

  if (diffMins > 30 && diffMins <= 180) {
    return `Upcoming booking at ${booking.facilityName} today at ${booking.timeLabel}.`;
  }

  return null;
}
