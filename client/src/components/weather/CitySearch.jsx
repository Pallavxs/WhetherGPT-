import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Loader2, MapPin, Search, X } from 'lucide-react';
import {
  clearSearchResults,
  searchCities,
  selectSearchResults,
  selectSelectedLocation,
  selectWeatherError,
  selectWeatherLoading,
  setSelectedLocation,
} from '../../features/weather/weatherSlice.js';

export default function CitySearch() {
  const dispatch = useDispatch();
  const results = useSelector(selectSearchResults);
  const selectedLocation = useSelector(selectSelectedLocation);
  const loading = useSelector(selectWeatherLoading).search;
  const error = useSelector(selectWeatherError).search;

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      dispatch(clearSearchResults());
      return;
    }

    const timer = setTimeout(() => {
      dispatch(searchCities(trimmed));
      setOpen(true);
    }, 350);

    return () => clearTimeout(timer);
  }, [dispatch, query]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(city) {
    if (
      selectedLocation?.latitude === city.latitude &&
      selectedLocation?.longitude === city.longitude
    ) {
      setOpen(false);
      setQuery('');
      return;
    }

    dispatch(
      setSelectedLocation({
        name: city.name,
        region: city.region,
        country: city.country,
        latitude: city.latitude,
        longitude: city.longitude,
      })
    );
    setQuery('');
    setOpen(false);
    dispatch(clearSearchResults());
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6e7881]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim().length >= 2) setOpen(true);
          }}
          onFocus={() => {
            if (query.trim().length >= 2) setOpen(true);
          }}
          placeholder="Search city (e.g. Bhopal, London, Tokyo)..."
          aria-label="Search city"
          className="w-full rounded-xl border border-slate-200 bg-[#eff4ff]/70 py-2.5 pr-9 pl-10 text-sm text-[#0b1c30] placeholder:text-[#64748b] transition focus:border-[#0ea5e9] focus:bg-white focus:ring-2 focus:ring-[#0ea5e9]/20 focus:outline-none"
        />
        {query && !loading && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
              dispatch(clearSearchResults());
            }}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {loading && (
          <Loader2
            className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 animate-spin text-[#0ea5e9]"
            aria-hidden="true"
          />
        )}
      </div>

      {open && query.trim().length >= 2 && (
        <div
          role="listbox"
          aria-label="City search results"
          className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-lg"
        >
          {loading && results.length === 0 && (
            <div className="px-4 py-3 text-sm text-[#64748b]">Searching cities...</div>
          )}

          {error && (
            <div className="px-4 py-3 text-sm text-rose-600">{error}</div>
          )}

          {!loading && !error && results.length === 0 && (
            <div className="px-4 py-3 text-sm text-[#64748b]">
              No matching cities found for &ldquo;{query.trim()}&rdquo;.
            </div>
          )}

          {!error && results.length > 0 && (
            <ul className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
              {results.map((city) => (
                <li key={`${city.id}-${city.latitude}-${city.longitude}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(city)}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left transition hover:bg-[#eff4ff]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-[#0ea5e9]" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#0b1c30]">{city.name}</p>
                        <p className="truncate text-xs text-[#64748b]">
                          {[city.region, city.country].filter(Boolean).join(', ')}
                        </p>
                      </div>
                    </div>
                    <span className="ml-2 shrink-0 text-[11px] text-slate-400 tabular-nums">
                      {city.latitude.toFixed(2)}, {city.longitude.toFixed(2)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
