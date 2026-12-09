import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
} from 'lucide-react';
import { getWeatherMeta } from '../../utils/weatherCodes.js';

const ICON_MAP = {
  clear: Sun,
  'partly-cloudy': CloudSun,
  cloudy: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

export default function WeatherIcon({ code, condition, className = 'h-6 w-6' }) {
  const { type } = getWeatherMeta(code, condition);
  const Icon = ICON_MAP[type] || Cloud;
  return <Icon className={className} aria-hidden="true" />;
}
