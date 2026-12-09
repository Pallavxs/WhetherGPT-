export function formatTemperature(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return `${Math.round(value)}°C`;
}

export function formatHour(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function formatTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatDayLabel(dateString, index) {
  if (!dateString) return '—';
  if (index === 0) return 'Today';
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatWindDirection(degrees) {
  if (degrees === null || degrees === undefined || Number.isNaN(degrees)) return '—';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(((degrees % 360) / 45)) % 8;
  return `${dirs[idx]} (${Math.round(degrees)}°)`;
}

export function formatVisibility(meters) {
  if (meters === null || meters === undefined || Number.isNaN(meters)) return null;
  return meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${Math.round(meters)} m`;
}

export function getAqiCategory(aqi, indexType) {
  if (aqi === null || aqi === undefined) {
    return { label: 'Unavailable', badgeClass: 'bg-slate-100 text-slate-600' };
  }

  if (indexType === 'us_aqi') {
    if (aqi <= 50) return { label: 'Good', badgeClass: 'bg-emerald-50 text-emerald-700' };
    if (aqi <= 100) return { label: 'Moderate', badgeClass: 'bg-amber-50 text-amber-700' };
    if (aqi <= 150) return { label: 'Sensitive', badgeClass: 'bg-orange-50 text-orange-700' };
    return { label: 'Unhealthy', badgeClass: 'bg-rose-50 text-rose-700' };
  }

  // European AQI scale
  if (aqi <= 20) return { label: 'Good', badgeClass: 'bg-emerald-50 text-emerald-700' };
  if (aqi <= 40) return { label: 'Fair', badgeClass: 'bg-teal-50 text-teal-700' };
  if (aqi <= 60) return { label: 'Moderate', badgeClass: 'bg-amber-50 text-amber-700' };
  if (aqi <= 80) return { label: 'Poor', badgeClass: 'bg-orange-50 text-orange-700' };
  return { label: 'Very Poor', badgeClass: 'bg-rose-50 text-rose-700' };
}

export function formatLocationName(location) {
  if (!location) return 'Select a city';
  return [location.name, location.region, location.country].filter(Boolean).join(', ');
}
