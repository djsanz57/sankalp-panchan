import React from 'react';
import { Sunrise, Sunset, Sun } from 'lucide-react';
import { toMinutesStr, formatDuration } from '../data/panchangEngine';

export default function SolarArcChart({ panchang, weatherData, isToday, lang, t }) {
  const sunriseMins = weatherData?.sunriseMins ?? panchang.sunriseMins;
  const sunsetMins = weatherData?.sunsetMins ?? panchang.sunsetMins;
  const dayLength = Math.max(1, sunsetMins - sunriseMins);
  const solarNoonMins = Math.round((sunriseMins + sunsetMins) / 2);

  const sunriseStr = weatherData?.sunriseStr || panchang.sunrise;
  const sunsetStr = weatherData?.sunsetStr || panchang.sunset;
  const dayDuration = weatherData?.daylightMins
    ? formatDuration(weatherData.daylightMins, lang)
    : panchang.dayDuration;

  const now = new Date();
  const currentMins = isToday ? now.getHours() * 60 + now.getMinutes() : solarNoonMins;
  const rawProgress = (currentMins - sunriseMins) / dayLength;
  const progress = Math.max(0, Math.min(1, rawProgress));
  const isDaytime = currentMins >= sunriseMins && currentMins <= sunsetMins;

  const progressRatio = progress;
  const x0 = 24, y0 = 76;
  const cx = 150, cy = -2;
  const x1 = 276, y1 = 76;

  const sunX = (1 - progressRatio) * (1 - progressRatio) * x0 + 2 * (1 - progressRatio) * progressRatio * cx + progressRatio * progressRatio * x1;
  const sunY = (1 - progressRatio) * (1 - progressRatio) * y0 + 2 * (1 - progressRatio) * progressRatio * cy + progressRatio * progressRatio * y1;
  const pct = Math.round(progress * 100);

  return (
    <section className="card solar-card" aria-label={t.solarJourney}>
      <div className="solar-header">
        <div>
          <span className="text-caption" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {t.solarJourney} {weatherData?.sunriseStr ? `• ${t.liveFeedTag}` : ''}
          </span>
          <h3 className="solar-daylight-title">
            {t.daylight} {dayDuration}
          </h3>
        </div>
        <span className="badge badge-indigo">
          <Sun size={12} aria-hidden="true" />
          {t.noon} {toMinutesStr(solarNoonMins)}
        </span>
      </div>

      <div className="solar-svg-wrap">
        <svg viewBox="0 0 300 90" className="solar-svg" role="img" aria-label={`${t.sunrise} ${sunriseStr}, ${t.sunset} ${sunsetStr}`}>
          <defs>
            <linearGradient id="solarArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c83e18" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
            <linearGradient id="solarFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(200, 62, 24, 0.22)" />
              <stop offset="100%" stopColor="rgba(200, 62, 24, 0)" />
            </linearGradient>
          </defs>

          <line x1="12" y1="76" x2="288" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1} Z`} fill="url(#solarFillGrad)" />
          <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke="var(--border)" strokeWidth="4" strokeLinecap="round" />
          <path
            d={`M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`}
            fill="none"
            stroke="url(#solarArcGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${pct} 100`}
          />
          <circle cx={x0} cy={y0} r="4" fill="#f97316" />
          <circle cx={x1} cy={y1} r="4" fill="#6366f1" />

          {isDaytime && (
            <g>
              <circle cx={sunX} cy={sunY} r="10" fill="rgba(249, 115, 22, 0.22)" />
              <circle cx={sunX} cy={sunY} r="5.5" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      <div className="solar-footer-grid">
        <div className="solar-stat">
          <span className="solar-stat-icon solar-stat-sunrise" aria-hidden="true">
            <Sunrise size={15} />
          </span>
          <div>
            <div className="text-caption">{t.sunrise}</div>
            <div className="solar-stat-time">{sunriseStr}</div>
          </div>
        </div>

        <div className="solar-stat solar-stat-right">
          <div>
            <div className="text-caption">{t.sunset}</div>
            <div className="solar-stat-time">{sunsetStr}</div>
          </div>
          <span className="solar-stat-icon solar-stat-sunset" aria-hidden="true">
            <Sunset size={15} />
          </span>
        </div>
      </div>
    </section>
  );
}
