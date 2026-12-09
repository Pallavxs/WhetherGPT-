import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DashboardLayout from '../../components/layout/DashboardLayout.jsx';
import AirQualityCard from '../../components/weather/AirQualityCard.jsx';
import CurrentWeatherCard from '../../components/weather/CurrentWeatherCard.jsx';
import HourlyForecast from '../../components/weather/HourlyForecast.jsx';
import SunriseSunsetCard from '../../components/weather/SunriseSunsetCard.jsx';
import WeatherMetrics from '../../components/weather/WeatherMetrics.jsx';
import WeeklyForecast from '../../components/weather/WeeklyForecast.jsx';
import {
  fetchAirQuality,
  fetchCurrentWeather,
  fetchWeatherForecast,
  selectAirQuality,
  selectCurrentWeather,
  selectSelectedLocation,
  selectWeatherError,
  selectWeatherForecast,
  selectWeatherLoading,
} from '../../features/weather/weatherSlice.js';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const selectedLocation = useSelector(selectSelectedLocation);
  const current = useSelector(selectCurrentWeather);
  const forecast = useSelector(selectWeatherForecast);
  const airQuality = useSelector(selectAirQuality);
  const loading = useSelector(selectWeatherLoading);
  const error = useSelector(selectWeatherError);
  const lastFetchedCoordsRef = useRef(null);

  useEffect(() => {
    if (!selectedLocation) return;
    const { latitude, longitude } = selectedLocation;
    const coordKey = `${latitude},${longitude}`;
    if (lastFetchedCoordsRef.current === coordKey) return;

    lastFetchedCoordsRef.current = coordKey;
    dispatch(fetchCurrentWeather({ latitude, longitude }));
    dispatch(fetchWeatherForecast({ latitude, longitude, days: 7 }));
    dispatch(fetchAirQuality({ latitude, longitude }));
  }, [dispatch, selectedLocation]);

  const todayForecast = forecast?.daily?.[0] || null;

  function retryCurrent() {
    if (!selectedLocation) return;
    dispatch(
      fetchCurrentWeather({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
      })
    );
  }

  function retryForecast() {
    if (!selectedLocation) return;
    dispatch(
      fetchWeatherForecast({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        days: 7,
      })
    );
  }

  function retryAirQuality() {
    if (!selectedLocation) return;
    dispatch(
      fetchAirQuality({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
      })
    );
  }

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-8 lg:grid-cols-12">
        <CurrentWeatherCard
          location={selectedLocation}
          currentData={current}
          todayForecast={todayForecast}
          loading={loading.current}
          error={error.current}
          onRetry={retryCurrent}
        />

        <AirQualityCard
          airQuality={airQuality}
          loading={loading.airQuality}
          error={error.airQuality}
          onRetry={retryAirQuality}
        />

        <WeatherMetrics currentData={current} loading={loading.current} />

        <HourlyForecast
          forecast={forecast}
          loading={loading.forecast}
          error={error.forecast}
          onRetry={retryForecast}
        />

        <WeeklyForecast
          forecast={forecast}
          loading={loading.forecast}
          error={error.forecast}
          onRetry={retryForecast}
        />

        <SunriseSunsetCard todayForecast={todayForecast} loading={loading.forecast} />
      </div>
    </DashboardLayout>
  );
}
