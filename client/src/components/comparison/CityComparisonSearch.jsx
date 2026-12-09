import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Loader2, MapPin, Plus, Search, X } from 'lucide-react';
import {
  clearSearchResults,
  searchCities,
  selectSearchResults,
  selectWeatherError,
  selectWeatherLoading,
} from '../../features/weather/weatherSlice.js';

export default function CityComparisonSearch({ existingCities, onAddCity }) {
  const dispatch = useDispatch();
  const results = useSelector(selectSearchResults);
  const loading = useSelector(selectWeatherLoading).search;
  const error = useSelector(selectWeatherError).search;

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const isFull = existingCities.length >= 4;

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

  function isAlreadyAdded(city) {
    return existingCities.some(
      (c) =>
        Math.abs(c.latitude - city.latitude) < 0.01 &&
        Math.abs(c.longitude - city.longitude) < 0.01
    );
  }

  function handleSelect(city) {
    if (isFull || isAlreadyAdded(city)) return;
    onAddCity({
      name: city.name,
      region: city.region,
      country: city.country,
      latitude: city.latitude,
      longitude: city.longitude,
    });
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
          disabled={isFull}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim().length >= 2) setOpen(true);
          }}
          placeholder={
            isFull ? 'Maximum 4 cities selected' : 'Search city to add (max 4)...'
          }
          aria-label="Add city to comparison"
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-9 pl-10 text-sm text-[#0b1c30] placeholder:text-[#64748b] transition focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100"
        />
        {query && !loading && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
              dispatch(clearSearchResults());
            }}
            aria-label="Clear city search"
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

      {open && !isFull && query.trim().length >= 2 && (
        <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
          {loading && results.length === 0 && (
            <div className="px-4 py-3 text-sm text-[#64748b]">Searching cities...</div>
          )}
          {error && <div className="px-4 py-3 text-sm text-rose-600">{error}</div>}
          {!loading && !error && results.length === 0 && (
            <div className="px-4 py-3 text-sm text-[#64748b]">
              No cities found for &ldquo;{query.trim()}&rdquo;.
            </div>
          )}
          {!error && results.length > 0 && (
            <ul className="max-h-64 divide-y divide-slate-100 overflow-y-auto">
              {results.map((city) => {
                const added = isAlreadyAdded(city);
                return (
                  <li key={`${city.id}-${city.latitude}-${city.longitude}`}>
                    <button
                      type="button"
                      disabled={added}
                      onClick={() => handleSelect(city)}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-left transition hover:bg-[#eff4ff] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <MapPin className="h-4 w-4 shrink-0 text-[#0ea5e9]" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#0b1c30]">
                            {city.name}
                          </p>
                          <p className="truncate text-xs text-[#64748b]">
                            {[city.region, city.country].filter(Boolean).join(', ')}
                          </p>
                        </div>
                      </div>
                      <span className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#eff4ff] px-2.5 py-0.5 text-xs font-medium text-[#006591]">
                        {added ? 'Added' : (
                          <>
                            <Plus className="h-3 w-3" /> Add
                          </>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
