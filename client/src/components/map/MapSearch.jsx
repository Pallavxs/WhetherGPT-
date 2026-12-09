import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Loader2, MapPin, Search, X } from 'lucide-react';
import {
  clearSearchResults,
  searchCities,
  selectSearchResults,
  selectWeatherError,
  selectWeatherLoading,
} from '../../features/weather/weatherSlice.js';

export default function MapSearch({ onSelectCity }) {
  const dispatch = useDispatch();
  const results = useSelector(selectSearchResults);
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
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  function handleSelect(city) {
    onSelectCity(city);
    setQuery('');
    setOpen(false);
    dispatch(clearSearchResults());
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-sm">
      <div className="flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white/95 px-4 py-2.5 backdrop-blur-md ambient-shadow focus-within:border-[#0ea5e9] focus-within:ring-2 focus-within:ring-[#0ea5e9]/20">
        <Search className="h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim().length >= 2) setOpen(true);
          }}
          placeholder="Search city on map..."
          aria-label="Search city on map"
          className="w-full bg-transparent text-sm text-[#0b1c30] placeholder:text-[#64748b] focus:outline-none"
        />
        {query && !loading && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
              dispatch(clearSearchResults());
            }}
            aria-label="Clear map search"
            className="text-slate-400 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {loading && <Loader2 className="h-4 w-4 animate-spin text-[#0ea5e9]" />}
      </div>

      {open && query.trim().length >= 2 && (
        <div className="mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          {loading && results.length === 0 && (
            <div className="px-4 py-3 text-xs text-[#64748b]">Searching locations...</div>
          )}
          {error && <div className="px-4 py-3 text-xs text-rose-600">{error}</div>}
          {!loading && !error && results.length === 0 && (
            <div className="px-4 py-3 text-xs text-[#64748b]">
              No locations found for &ldquo;{query.trim()}&rdquo;.
            </div>
          )}
          {!error && results.length > 0 && (
            <ul className="max-h-60 divide-y divide-slate-100 overflow-y-auto">
              {results.map((city) => (
                <li key={`${city.id}-${city.latitude}-${city.longitude}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(city)}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left transition hover:bg-[#eff4ff]"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#0ea5e9]" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#0b1c30]">{city.name}</p>
                      <p className="truncate text-xs text-[#64748b]">
                        {[city.region, city.country].filter(Boolean).join(', ')}
                      </p>
                    </div>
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
