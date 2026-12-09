import L from 'leaflet';
import { Marker, Popup } from 'react-leaflet';
import { formatTemperature } from '../../utils/weatherFormatters.js';
import MapWeatherPopup from './MapWeatherPopup.jsx';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function createPillIcon(marker, isSelected) {
  const temp = marker.weather ? formatTemperature(marker.weather.temperature) : '•';
  const name = escapeHtml(marker.name || 'Pin');

  const bg = isSelected
    ? 'background:#0ea5e9;color:#ffffff;border:2px solid #c9e6ff;'
    : 'background:#ffffff;color:#0b1c30;border:1px solid #cbd5e1;';

  return L.divIcon({
    className: 'weather-pill-marker',
    html: `<div style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:9999px;font-family:Inter,sans-serif;font-size:12px;font-weight:600;white-space:nowrap;box-shadow:0 4px 14px rgba(15,23,42,0.14);${bg}">
      <span>${name}</span>
      <span style="font-variant-numeric:tabular-nums;">${temp}</span>
    </div>`,
    iconSize: [0, 0],
    iconAnchor: [40, 16],
  });
}

export default function WeatherMarker({ marker, isSelected, onSelect }) {
  return (
    <Marker
      position={[marker.latitude, marker.longitude]}
      icon={createPillIcon(marker, isSelected)}
      eventHandlers={{
        click: () => onSelect(marker),
      }}
    >
      <Popup>
        <MapWeatherPopup marker={marker} />
      </Popup>
    </Marker>
  );
}
