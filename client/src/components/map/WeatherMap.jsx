import { useEffect } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import MapControls from './MapControls.jsx';
import WeatherMarker from './WeatherMarker.jsx';

function MapEventsHandler({ center, zoom, onMapClick }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [map, center, zoom]);

  useEffect(() => {
    function handleResize() {
      map.invalidateSize();
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [map]);

  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}

export default function WeatherMap({
  center,
  zoom,
  markers,
  selectedMarker,
  onSelectMarker,
  onMapClick,
  onResetView,
}) {
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapEventsHandler center={center} zoom={zoom} onMapClick={onMapClick} />

        {markers.map((marker) => (
          <WeatherMarker
            key={marker.id}
            marker={marker}
            isSelected={selectedMarker?.id === marker.id}
            onSelect={onSelectMarker}
          />
        ))}

        <MapControls onReset={onResetView} />
      </MapContainer>
    </div>
  );
}
