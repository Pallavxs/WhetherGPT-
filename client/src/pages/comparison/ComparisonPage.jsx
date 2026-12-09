import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, RefreshCw } from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar.jsx';
import CityComparisonSearch from '../../components/comparison/CityComparisonSearch.jsx';
import ComparisonCard from '../../components/comparison/ComparisonCard.jsx';
import ComparisonChart from '../../components/comparison/ComparisonChart.jsx';
import ComparisonForecast from '../../components/comparison/ComparisonForecast.jsx';
import ComparisonMetrics from '../../components/comparison/ComparisonMetrics.jsx';
import { logoutUser, selectUser } from '../../features/auth/authSlice.js';
import {
  addCity,
  fetchComparisonData,
  removeCity,
  selectComparisonCities,
  selectComparisonError,
  selectComparisonLoading,
  selectComparisons,
} from '../../features/comparison/comparisonSlice.js';

export default function ComparisonPage() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const cities = useSelector(selectComparisonCities);
  const comparisons = useSelector(selectComparisons);
  const loading = useSelector(selectComparisonLoading);
  const error = useSelector(selectComparisonError);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const citiesKey = cities.map((c) => `${c.latitude},${c.longitude}`).join('|');

  useEffect(() => {
    if (cities.length > 0) {
      dispatch(fetchComparisonData(cities));
    }
  }, [dispatch, citiesKey]);

  const gridColsClass =
    cities.length >= 4
      ? 'lg:grid-cols-4'
      : cities.length === 3
      ? 'lg:grid-cols-3'
      : 'lg:grid-cols-2';

  return (
    <div className="flex min-h-screen bg-[#f8f9ff] text-[#0b1c30]">
      <Sidebar
        user={user}
        onLogout={() => dispatch(logoutUser())}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 md:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation"
                className="rounded-xl p-2 text-[#3e4850] transition hover:bg-[#eff4ff] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <CityComparisonSearch
                existingCities={cities}
                onAddCity={(city) => dispatch(addCity(city))}
              />
            </div>

            <button
              type="button"
              disabled={loading || cities.length === 0}
              onClick={() => dispatch(fetchComparisonData(cities))}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#006591] transition hover:bg-[#eff4ff] disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 md:px-8 md:py-8">
          <section className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#0b1c30]">
                City Comparison
              </h1>
              <p className="mt-1 text-sm text-[#64748b]">
                Compare real-time weather, air quality, and 7-day forecasts across up to 4 cities
              </p>
            </div>
            <span className="text-xs font-medium text-[#64748b]">
              {cities.length} / 4 cities selected
            </span>
          </section>

          {cities.length < 2 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Select at least 2 cities using the search bar above to compare weather side by side.
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          {loading && comparisons.length === 0 && (
            <div className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${gridColsClass}`}>
              {cities.map((c) => (
                <div
                  key={`${c.latitude}-${c.longitude}`}
                  className="h-60 rounded-2xl bg-white p-6 ambient-shadow animate-pulse"
                />
              ))}
            </div>
          )}

          {comparisons.length > 0 && (
            <>
              <section className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${gridColsClass}`}>
                {comparisons.map((item, index) => (
                  <ComparisonCard
                    key={`${item.city.latitude}-${item.city.longitude}`}
                    item={item}
                    index={index}
                    canRemove={cities.length > 1}
                    onRemove={(city) => dispatch(removeCity(city))}
                  />
                ))}
              </section>

              <ComparisonChart comparisons={comparisons} />
              <ComparisonMetrics comparisons={comparisons} />
              <ComparisonForecast comparisons={comparisons} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
