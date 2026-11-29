import React from 'react';
import {
  Sun,
  Moon,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Droplets,
  Wind,
  RefreshCw,
  ShieldAlert,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { getWeatherCondition } from '../data/weatherService';
import { getCityName } from '../data/panchangEngine';
import './WeatherCard.css';

function renderWeatherIcon(iconKey) {
  const props = { size: 28, strokeWidth: 2, 'aria-hidden': true };
  switch (iconKey) {
    case 'sun':
      return <Sun {...props} className="weather-icon-warm" />;
    case 'moon':
      return <Moon {...props} className="weather-icon-indigo" />;
    case 'partly':
      return <CloudSun {...props} className="weather-icon-warm" />;
    case 'cloud':
      return <Cloud {...props} className="weather-icon-muted" />;
    case 'fog':
      return <CloudFog {...props} className="weather-icon-muted" />;
    case 'drizzle':
      return <CloudDrizzle {...props} className="weather-icon-indigo" />;
    case 'rain':
      return <CloudRain {...props} className="weather-icon-indigo" />;
    case 'snow':
      return <CloudSnow {...props} className="weather-icon-indigo" />;
    case 'storm':
      return <CloudLightning {...props} className="weather-icon-warm" />;
    default:
      return <CloudSun {...props} className="weather-icon-warm" />;
  }
}

export default function WeatherCard({
  selectedCity,
  weatherData,
  weatherLoading,
  weatherError,
  onRefreshWeather,
  fallbackSunrise,
  fallbackSunset,
  lang,
  t,
}) {
  const cond = weatherData ? getWeatherCondition(weatherData.weatherCode, weatherData.isDay) : null;
  const liveSunrise = weatherData?.sunriseStr || fallbackSunrise;
  const liveSunset = weatherData?.sunsetStr || fallbackSunset;

  return (
    <section className="card weather-card" aria-label={t.weatherTitle}>
      <div className="weather-top-row">
        <div style={{ minWidth: 0 }}>
          <span className="text-caption" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {t.weatherTitle} • {getCityName(selectedCity, lang)}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {weatherData?.updatedAt && (
            <span className="text-caption" style={{ fontSize: '0.72rem' }}>{weatherData.updatedAt}</span>
          )}
          <button
            type="button"
            className="icon-btn weather-refresh-btn"
            onClick={onRefreshWeather}
            disabled={weatherLoading}
            aria-label={t.refreshWeather}
            title={`${t.refreshWeather} — ${t.weatherSourceNote}`}
          >
            <RefreshCw size={14} className={weatherLoading ? 'spin-icon' : ''} />
          </button>
        </div>
      </div>

      {weatherLoading && !weatherData ? (
        <div className="skeleton" style={{ height: 96 }} aria-busy="true" />
      ) : weatherError && !weatherData ? (
        <div className="weather-error-box">
          <ShieldAlert size={18} aria-hidden="true" />
          <span>{t.weatherUnavailable}</span>
          <button type="button" className="btn btn-secondary" onClick={onRefreshWeather}>
            {t.refreshWeather}
          </button>
        </div>
      ) : weatherData ? (
        <div className="weather-main-panel">
          <div className="weather-hero-row">
            <div className="weather-temp-group">
              {renderWeatherIcon(cond.icon)}
              <div className="weather-temp-value">{weatherData.temp}°C</div>
            </div>
            <div className="weather-cond-meta">
              <div className="weather-cond-label">{cond.label[lang] || cond.label.en}</div>
              <div className="text-caption">
                {t.feelsLike} {weatherData.feelsLike}°C
                {weatherData.highTemp != null && weatherData.lowTemp != null && (
                  <> • {t.highShort} {weatherData.highTemp}° / {t.lowShort} {weatherData.lowTemp}°</>
                )}
              </div>
            </div>
          </div>

          <div className="weather-sun-strip">
            <div className="sun-chip">
              <Sunrise size={14} className="weather-icon-warm" aria-hidden="true" />
              <div>
                <div className="sun-chip-label">{t.sunrise}</div>
                <div className="sun-chip-val">{liveSunrise}</div>
              </div>
            </div>
            <div className="sun-chip">
              <Sunset size={14} className="weather-icon-indigo" aria-hidden="true" />
              <div>
                <div className="sun-chip-label">{t.sunset}</div>
                <div className="sun-chip-val">{liveSunset}</div>
              </div>
            </div>
          </div>

          <div className="weather-mini-stats">
            <div className="weather-mini-pill">
              <Droplets size={13} aria-hidden="true" />
              <span>{t.humidityLabel}: <strong>{weatherData.humidity}%</strong></span>
            </div>
            <div className="weather-mini-pill">
              <Wind size={13} aria-hidden="true" />
              <span>{t.windLabel}: <strong>{weatherData.windKmh} km/h</strong></span>
            </div>
            {weatherData.uvMax != null && (
              <div className="weather-mini-pill">
                <Sun size={13} aria-hidden="true" />
                <span>UV: <strong>{weatherData.uvMax}</strong></span>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
