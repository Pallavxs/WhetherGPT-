import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu } from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar.jsx';
import MapSearch from '../../components/map/MapSearch.jsx';
import SelectedLocationCard from '../../components/map/SelectedLocationCard.jsx';
import WeatherMap from '../../components/map/WeatherMap.jsx';
import { logoutUser, selectUser } from '../../features/auth/authSlice.js';
import {
  addMarker,
  fetchLocationWeather,
  removeMarker,
  resetMapView,
  selectMapCenter,
  selectMapError,
  selectMapLoading,
  selectMapMarkers,
  selectMapZoom,
  selectMarker,
  selectSelectedMarker,
  setMapCenter,
  setZoom,
} from '../../features/map/mapSlice.js';

export default function WeatherMapPage() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const markers = useSelector(selectMapMarkers);
  const selectedMarker = useSelector(selectSelectedMarker);
  const mapCenter = useSelector(selectMapCenter);
  const zoom = useSelector(selectMapZoom);
  const loading = useSelector(selectMapLoading);
  const error = useSelector(selectMapError);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    if (selectedMarker && !selectedMarker.weather) {
      dispatch(
        fetchLocationWeather({
          latitude: selectedMarker.latitude,
          longitude: selectedMarker.longitude,
          name: selectedMarker.name,
          region: selectedMarker.region,
          country: selectedMarker.country,
        })
      );
    }
  }, [dispatch, selectedMarker]);

  function handleSelectSearchCity(city) {
    dispatch(setMapCenter([city.latitude, city.longitude]));
    dispatch(setZoom(9));
    dispatch(
      fetchLocationWeather({
        latitude: city.latitude,
        longitude: city.longitude,
        name: city.name,
        region: city.region,
        country: city.country,
        addAsMarker: true,
      })
    );
  }

  function handleMapClick(latitude, longitude) {
    dispatch(fetchLocationWeather({ latitude, longitude }));
  }

  function handleSelectMarker(marker) {
    dispatch(selectMarker(marker));
    if (!marker.weather) {
      dispatch(
        fetchLocationWeather({
          latitude: marker.latitude,
          longitude: marker.longitude,
          name: marker.name,
          region: marker.region,
          country: marker.country,
        })
      );
    }
  }

  const isSavedMarker = Boolean(
    selectedMarker && markers.some((m) => m.id === selectedMarker.id)
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8f9ff] text-[#0b1c30]">
      <Sidebar
        user={user}
        onLogout={() => dispatch(logoutUser())}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200/70 bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation"
            className="rounded-xl p-2 text-[#3e4850] hover:bg-[#eff4ff]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display text-base font-semibold text-[#0b1c30]">
            Interactive Weather Map
          </span>
          <div className="w-9" />
        </header>

        <div className="relative flex min-h-0 flex-1 flex-col lg:flex-row">
          <div className="relative min-h-[360px] flex-1">
            <div className="pointer-events-none absolute top-4 right-4 left-4 z-[400] flex justify-start">
              <div className="pointer-events-auto w-full max-w-sm">
                <MapSearch onSelectCity={handleSelectSearchCity} />
              </div>
            </div>

            <WeatherMap
              center={mapCenter}
              zoom={zoom}
              markers={markers}
              selectedMarker={selectedMarker}
              onSelectMarker={handleSelectMarker}
              onMapClick={handleMapClick}
              onResetView={() => dispatch(resetMapView())}
            />
          </div>

          <aside className="w-full shrink-0 overflow-y-auto border-t border-slate-200/80 bg-[#f8f9ff] p-4 lg:w-88 lg:border-t-0 lg:border-l">
            <SelectedLocationCard
              selectedMarker={selectedMarker}
              isSavedMarker={isSavedMarker}
              loading={loading}
              error={error}
              onAddMarker={(marker) => dispatch(addMarker(marker))}
              onRemoveMarker={(id) => dispatch(removeMarker(id))}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
