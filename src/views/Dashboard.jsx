import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  LocateFixed,
  Sun,
  Moon,
  Star,
  Clock,
  Sparkles,
  ScrollText,
  BellPlus,
  BellRing,
  Share2,
  Settings,
  Check,
  ArrowRight,
} from 'lucide-react';
import SolarArcChart from '../components/SolarArcChart';
import MuhuratTimeline from '../components/MuhuratTimeline';
import WeatherCard from '../components/WeatherCard';
import SkeletonDashboard from '../components/SkeletonDashboard';
import BrandLogo from '../components/BrandLogo';
import { MithilaCornerMandala, MithilaAripanBorder } from '../components/MithilaMotif';
import { getCityName, getFestivalsForYear, getDailySpecial } from '../data/panchangEngine';
import { fetchLiveWeather } from '../data/weatherService';
import { LANGUAGES } from '../data/i18n';
import './Dashboard.css';

function MoonPhaseDisc({ illumination, isShukla }) {
  const lit = Math.max(4, Math.min(98, illumination));
  const rx = Math.abs(50 - lit) * 0.38;
  const sweepLit = isShukla ? 1 : 0;
  return (
    <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true" className="moon-phase-svg">
      <defs>
        <radialGradient id="moonGlow" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="65%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="19" fill="var(--bg-surface-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <path
        d={`M 24 5 A 19 19 0 0 ${sweepLit} 24 43 A ${rx} 19 0 0 ${lit > 50 ? sweepLit : 1 - sweepLit} 24 5 Z`}
        fill="url(#moonGlow)"
      />
    </svg>
  );
}

export default function Dashboard({
  panchang,
  selectedDate,
  onChangeDate,
  onResetToday,
  selectedCity,
  cityOptions,
  onSelectCity,
  onDetectGps,
  gpsLoading,
  gpsError,
  resolvedTheme,
  onToggleTheme,
  isLoading,
  onNavigate,
  onAddQuickReminder,
  onAddReminder,
  reminders = [],
  onShareSummary,
  shareCopied,
  lang,
  onChangeLang,
  t,
}) {
  const today = new Date();
  const isToday =
    selectedDate.getFullYear() === today.getFullYear() &&
    selectedDate.getMonth() === today.getMonth() &&
    selectedDate.getDate() === today.getDate();

  const shiftDate = (delta) => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + delta);
    onChangeDate(next);
  };

  const dateIso = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
  const [weatherData, setWeatherData] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState(false);

  const loadWeather = useCallback(
    async (force = false) => {
      setWeatherLoading(true);
      setWeatherError(false);
      try {
        const res = await fetchLiveWeather(selectedCity.lat, selectedCity.lon, dateIso, force);
        setWeatherData(res);
      } catch {
        setWeatherError(true);
      } finally {
        setWeatherLoading(false);
      }
    },
    [selectedCity.lat, selectedCity.lon, dateIso]
  );

  useEffect(() => {
    loadWeather(false);
  }, [loadWeather]);

  const upcomingFestivals = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const todayIso = `${y}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const todayMid = new Date(y, now.getMonth(), now.getDate());
    const combined = [...getFestivalsForYear(y, selectedCity), ...getFestivalsForYear(y + 1, selectedCity)];
    return combined
      .filter((f) => f.date >= todayIso)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 4)
      .map((f) => {
        const diff = Math.round((new Date(`${f.date}T00:00:00`) - todayMid) / 86400000);
        return { ...f, diffDays: diff };
      });
  }, [selectedCity]);

  const dailySpecial = useMemo(
    () => getDailySpecial(panchang, selectedCity, lang),
    [panchang, selectedCity, lang]
  );

  return (
    <div className="dashboard-view animate-enter">
      {/* Sleek Bento Command Header */}
      <header className="page-header">
        <div className="header-brand-row">
          <div className="mobile-brand-logo" aria-hidden="true">
            <BrandLogo size={38} />
          </div>
          <div>
            <div className="header-eyebrow">
              <span className="eyebrow-chip">
                {t.vikramSamvat} {panchang.vikramSamvat} • {panchang.masa} {t.masaLabel}
              </span>
              {selectedCity.isGps && (
                <span className="gps-live-chip">
                  <span className="live-pulse-dot" aria-hidden="true" />
                  {t.liveGpsBadge} ({selectedCity.lat}°, {selectedCity.lon}°)
                </span>
              )}
            </div>
            <h1 className="text-display">
              {isToday ? t.todaysPanchang : panchang.shortDate}
            </h1>
            <p className="text-body">{panchang.formattedDate}</p>
          </div>
        </div>

        <div className="header-controls">
          <div className="mobile-top-utility">
            <div className="mobile-lang-pill" role="group" aria-label={t.appLanguage}>
              {LANGUAGES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`mobile-lang-btn ${lang === l.id ? 'active' : ''}`}
                  onClick={() => onChangeLang(l.id)}
                  aria-pressed={lang === l.id}
                >
                  {l.short}
                </button>
              ))}
            </div>

            <div className="mobile-utility-icons">
              <button
                type="button"
                className="icon-btn mobile-only-theme"
                onClick={onToggleTheme}
                aria-label={resolvedTheme === 'dark' ? t.lightMode : t.darkMode}
              >
                {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button
                type="button"
                className="icon-btn mobile-only-theme"
                onClick={() => onNavigate('settings')}
                aria-label={t.nav.settings}
              >
                <Settings size={18} />
              </button>
            </div>
          </div>

          {/* Unified Frosted Command Dock */}
          <div className="command-dock">
            <div className="city-select-wrap">
              <MapPin size={15} className="city-select-icon" aria-hidden="true" />
              <label htmlFor="dashboard-city" className="sr-only">
                {t.location}
              </label>
              <select
                id="dashboard-city"
                className="city-select"
                value={selectedCity.id}
                onChange={(e) => {
                  const found = cityOptions.find((c) => c.id === e.target.value);
                  if (found) onSelectCity(found);
                }}
              >
                {cityOptions.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.isGps ? `GPS: ${getCityName(city, lang)}` : getCityName(city, lang)}
                  </option>
                ))}
              </select>
            </div>

            <span className="dock-divider" aria-hidden="true" />

            <button
              type="button"
              className={`dock-gps-btn ${selectedCity.isGps ? 'active' : ''}`}
              onClick={onDetectGps}
              disabled={gpsLoading}
              aria-label={t.detectGps}
            >
              <LocateFixed size={15} className={gpsLoading ? 'spin-icon' : ''} aria-hidden="true" />
              <span>{gpsLoading ? t.detectingGps : t.detectGps}</span>
            </button>

            <span className="dock-divider" aria-hidden="true" />

            <div className="date-stepper" role="group" aria-label="Change date">
              <button
                type="button"
                className="dock-icon-btn"
                onClick={() => shiftDate(-1)}
                aria-label="Previous day"
              >
                <ChevronLeft size={16} />
              </button>
              {!isToday && (
                <button
                  type="button"
                  className="dock-today-btn"
                  onClick={onResetToday}
                >
                  {t.todayBtn}
                </button>
              )}
              <button
                type="button"
                className="dock-icon-btn"
                onClick={() => shiftDate(1)}
                aria-label="Next day"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {gpsError && (
        <div className="gps-error-banner" role="alert">
          {gpsError}
        </div>
      )}

      {isLoading ? (
        <SkeletonDashboard />
      ) : (
        <div className="bento-dashboard">
          {/* Today's Special Day Banner with Mithila Aripan Design */}
          <section className="card special-today-card bento-span-12" aria-label={t.specialTodayEyebrow}>
            <div className="mithila-aripan-strip" aria-hidden="true">
              <MithilaAripanBorder className="mithila-aripan-svg" />
            </div>

            <div className="special-today-body">
              <div className="special-today-content">
                <div className="special-today-badges">
                  <span className="badge badge-accent">
                    <Sparkles size={13} aria-hidden="true" />
                    {dailySpecial.badgeLabel}
                  </span>
                  {dailySpecial.kharmasCallout && (
                    <span className="badge badge-warning">{dailySpecial.kharmasCallout}</span>
                  )}
                  <span className="badge badge-warning">{t.mithilaArtTag}</span>
                </div>
                <h2 className="special-today-title">{dailySpecial.headline}</h2>
                <p className="text-body">{dailySpecial.subtext}</p>
              </div>

              <button
                type="button"
                className="btn btn-primary special-today-cta"
                onClick={() => onNavigate('sankalp')}
              >
                <ScrollText size={16} aria-hidden="true" />
                <span>{t.startPoojaBtn}</span>
              </button>
            </div>
          </section>

          {/* Bento Row 1: Hero Tithi (8 cols) + Panchang Angas (4 cols) */}
          <section className="card hero-card bento-span-8" aria-label={t.todaysPanchang}>
            <MithilaCornerMandala className="hero-mithila-mandala" />
            <div className="hero-top">
              <div className="hero-badges">
                <span className="badge badge-accent">
                  <Sparkles size={13} aria-hidden="true" />
                  {panchang.dayTag}
                </span>
                <span className="badge badge-indigo">
                  {panchang.vara.display}
                </span>
              </div>

              <div className="moon-pill" aria-label={`${t.lunarIllumination} ${panchang.illumination}%`}>
                <MoonPhaseDisc illumination={panchang.illumination} isShukla={panchang.isShukla} />
                <div>
                  <div className="moon-pct">{panchang.illumination}%</div>
                  <div className="moon-sub">{t.lunarIllumination}</div>
                </div>
              </div>
            </div>

            <div className="hero-main">
              <div>
                <h2 className="hero-tithi">{panchang.tithiFull}</h2>
                <p className="hero-sanskrit font-devanagari">
                  {panchang.pakshaSanskrit} {panchang.tithiSanskrit} • {t.endsAt} {panchang.tithiEndsAt}
                </p>
              </div>
              <div className="hero-nakshatra-chip">
                <Star size={17} aria-hidden="true" />
                <div>
                  <div className="text-caption">{t.nakshatra}</div>
                  <div className="chip-value">{panchang.nakshatra}</div>
                </div>
              </div>
            </div>

            <div className="progress-grid">
              <div className="progress-item">
                <div className="progress-label-row">
                  <span>{t.tithiElapsed}</span>
                  <span>{panchang.tithiProgress}% • {t.endsAt} {panchang.tithiEndsAt}</span>
                </div>
                <div className="progress-track" role="progressbar" aria-valuenow={panchang.tithiProgress} aria-valuemin={0} aria-valuemax={100} aria-label={t.tithiElapsed}>
                  <div className="progress-fill progress-accent" style={{ width: `${panchang.tithiProgress}%` }} />
                </div>
              </div>

              <div className="progress-item">
                <div className="progress-label-row">
                  <span>{t.nakshatra} ({panchang.nakshatra})</span>
                  <span>{panchang.nakshatraProgress}%</span>
                </div>
                <div className="progress-track" role="progressbar" aria-valuenow={panchang.nakshatraProgress} aria-valuemin={0} aria-valuemax={100} aria-label={t.nakshatra}>
                  <div className="progress-fill progress-indigo" style={{ width: `${panchang.nakshatraProgress}%` }} />
                </div>
              </div>
            </div>
          </section>

          <section className="card angas-card bento-span-4" aria-label={t.panchangAngas}>
            <div className="angas-header">
              <div>
                <span className="text-caption" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {t.panchangAngas}
                </span>
                <h3 className="text-subtitle" style={{ marginTop: 2 }}>
                  {t.coreElements}
                </h3>
              </div>
              <Clock size={18} className="text-muted" aria-hidden="true" />
            </div>

            <div className="angas-list">
              <div className="anga-row">
                <span className="anga-key">{t.tithi}</span>
                <span className="anga-val">{panchang.tithi}</span>
              </div>
              <div className="anga-row">
                <span className="anga-key">{t.vara}</span>
                <span className="anga-val">{panchang.vara.short} • {panchang.vara.deityDisplay}</span>
              </div>
              <div className="anga-row">
                <span className="anga-key">{t.nakshatra}</span>
                <span className="anga-val">{panchang.nakshatra}</span>
              </div>
              <div className="anga-row">
                <span className="anga-key">{t.yoga}</span>
                <span className="anga-val">{panchang.yoga}</span>
              </div>
              <div className="anga-row">
                <span className="anga-key">{t.karana}</span>
                <span className="anga-val">{panchang.karana}</span>
              </div>
            </div>
          </section>

          {/* Quick Actions Strip */}
          <section className="quick-actions bento-span-12" aria-label="Quick actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('muhurat')}
            >
              <Clock size={17} aria-hidden="true" />
              <span>{t.quickActions.muhurat}</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('sankalp')}
            >
              <ScrollText size={17} aria-hidden="true" />
              <span>{t.quickActions.sankalp}</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onAddQuickReminder(panchang)}
            >
              <BellPlus size={17} aria-hidden="true" />
              <span>{t.quickActions.reminder}</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onShareSummary}
            >
              {shareCopied ? (
                <>
                  <Check size={17} aria-hidden="true" />
                  <span>{t.quickActions.copied}</span>
                </>
              ) : (
                <>
                  <Share2 size={17} aria-hidden="true" />
                  <span>{t.quickActions.copy}</span>
                </>
              )}
            </button>
          </section>

          {/* Bento Row 2: Live Weather (6 cols) + Solar Journey Arc (6 cols) */}
          <div className="bento-span-6">
            <WeatherCard
              selectedCity={selectedCity}
              weatherData={weatherData}
              weatherLoading={weatherLoading}
              weatherError={weatherError}
              onRefreshWeather={() => loadWeather(true)}
              fallbackSunrise={panchang.sunrise}
              fallbackSunset={panchang.sunset}
              lang={lang}
              t={t}
            />
          </div>

          <div className="bento-span-6">
            <SolarArcChart panchang={panchang} weatherData={weatherData} isToday={isToday} lang={lang} t={t} />
          </div>

          {/* Bento Row 3: Next Upcoming Festivals & Mithila Vrats (12 cols) */}
          <section className="card bento-span-12" aria-label={t.upcomingHomeTitle}>
            <div className="upcoming-home-header">
              <div>
                <span className="text-caption" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {t.festivalsEyebrow}
                </span>
                <h3 className="text-subtitle" style={{ marginTop: 2 }}>{t.upcomingHomeTitle}</h3>
              </div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('festivals')}
              >
                <span>{t.viewAllFestivals}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="upcoming-home-grid">
              {upcomingFestivals.map((evt) => {
                const name = evt.name[lang] || evt.name.en;
                const tithi = evt.tithi[lang] || evt.tithi.en;
                const countdown = evt.diffDays === 0 ? t.countdownToday : evt.diffDays === 1 ? t.countdownTomorrow : t.countdownIn(evt.diffDays);
                const dateLabel = new Date(`${evt.date}T00:00:00`).toLocaleDateString(lang === 'en' ? 'en-US' : 'hi-IN', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });
                const saved = reminders.some((r) => (r.title === name || r.title === evt.name.en) && r.date === evt.date);
                return (
                  <div key={evt.id} className="upcoming-mini-card">
                    <div className="upcoming-mini-top">
                      <span className="badge badge-indigo">{countdown}</span>
                      {evt.mithilaVrat && <span className="badge badge-accent">{t.mithilaBadge}</span>}
                    </div>
                    <div className="upcoming-mini-title">{name}</div>
                    <div className="text-caption">{dateLabel} • {tithi}</div>
                    <button
                      type="button"
                      className={`btn ${saved ? 'btn-secondary' : 'btn-primary'} upcoming-mini-btn`}
                      disabled={saved}
                      onClick={() => {
                        if (!saved && onAddReminder) {
                          onAddReminder({ id: `fest-${evt.id}`, title: name, date: evt.date, note: tithi });
                        }
                      }}
                    >
                      {saved ? <BellRing size={14} aria-hidden="true" /> : <BellPlus size={14} aria-hidden="true" />}
                      <span>{saved ? t.reminderSaved : t.remindMe}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bento Row 4: Muhurat & Choghadiya Timeline (12 cols) */}
          <div className="bento-span-12">
            <MuhuratTimeline panchang={panchang} isToday={isToday} t={t} />
          </div>
        </div>
      )}
    </div>
  );
}
