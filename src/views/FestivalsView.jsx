import React, { useState, useMemo } from 'react';
import { Sparkles, Calendar as CalendarIcon, BellPlus, BellRing, Search, MapPin, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { getFestivalsForYear, getKharmasPeriodsForYear } from '../data/panchangEngine';
import KharmasBanner from '../components/KharmasBanner';
import './FestivalsView.css';

const FILTER_KEYS = ['All', 'MithilaVrat', 'Bihar', 'Festival', 'Ekadashi', 'Purnima', 'Amavasya', 'Sankranti', 'Kharmas'];
const YEARS = Array.from({ length: 16 }, (_, i) => 2020 + i);

function getDaysBadge(dateStr, t) {
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(`${dateStr}T00:00:00`);
  const diffDays = Math.round((target - todayMidnight) / 86400000);
  if (diffDays === 0) return { text: t.countdownToday, tone: 'badge-accent' };
  if (diffDays === 1) return { text: t.countdownTomorrow, tone: 'badge-accent' };
  if (diffDays > 1) return { text: t.countdownIn(diffDays), tone: 'badge-indigo' };
  return { text: t.countdownAgo(Math.abs(diffDays)), tone: 'badge-warning' };
}

export default function FestivalsView({
  selectedYear,
  onChangeYear,
  selectedCity,
  reminders,
  onAddReminder,
  lang,
  t,
}) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [showEarlier, setShowEarlier] = useState(false);

  const now = new Date();
  const todayYear = now.getFullYear();
  const todayIso = `${todayYear}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const rawEvents = useMemo(() => {
    const currentYearList = getFestivalsForYear(selectedYear, selectedCity);
    if (selectedYear === todayYear) {
      const nextYearList = getFestivalsForYear(selectedYear + 1, selectedCity);
      return [...currentYearList, ...nextYearList];
    }
    return currentYearList;
  }, [selectedYear, todayYear, selectedCity]);

  const kharmasPeriods = useMemo(
    () => getKharmasPeriodsForYear(selectedYear, selectedCity),
    [selectedYear, selectedCity]
  );

  const { upcomingEvents, earlierEvents } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = rawEvents.filter((evt) => {
      const isMithila = evt.mithilaVrat || evt.regionTag === 'Bihar';
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'MithilaVrat' && isMithila) ||
        (activeFilter === 'Bihar' && evt.regionTag === 'Bihar') ||
        (activeFilter === 'Kharmas' && Boolean(evt.isKharmasEvent)) ||
        evt.category === activeFilter;
      const nameStr = `${evt.name.en} ${evt.name.hi} ${evt.name.sa}`.toLowerCase();
      const tithiStr = `${evt.tithi.en} ${evt.tithi.hi} ${evt.tithi.sa}`.toLowerCase();
      const descStr = `${evt.description.en} ${evt.description.hi} ${evt.description.sa} ${evt.regionTag || ''}`.toLowerCase();
      const matchesQuery = !q || nameStr.includes(q) || tithiStr.includes(q) || descStr.includes(q);
      return matchesFilter && matchesQuery;
    });

    if (selectedYear === todayYear) {
      const up = matches
        .filter((e) => e.date >= todayIso)
        .sort((a, b) => a.date.localeCompare(b.date));
      const past = matches
        .filter((e) => e.date < todayIso && e.date.startsWith(`${selectedYear}-`))
        .sort((a, b) => b.date.localeCompare(a.date));
      return { upcomingEvents: up, earlierEvents: past };
    }

    if (selectedYear > todayYear) {
      return { upcomingEvents: matches.sort((a, b) => a.date.localeCompare(b.date)), earlierEvents: [] };
    }

    return { upcomingEvents: [], earlierEvents: matches.sort((a, b) => a.date.localeCompare(b.date)) };
  }, [rawEvents, query, activeFilter, selectedYear, todayYear, todayIso]);

  const isSaved = (evt) => {
    const localizedName = evt.name[lang] || evt.name.en;
    return reminders.some((r) => (r.title === localizedName || r.title === evt.name.en) && r.date === evt.date);
  };

  const locale = lang === 'en' ? 'en-US' : 'hi-IN';

  const renderCard = (evt) => {
    const countdown = getDaysBadge(evt.date, t);
    const saved = isSaved(evt);
    const localizedName = evt.name[lang] || evt.name.en;
    const localizedTithi = evt.tithi[lang] || evt.tithi.en;
    const localizedDesc = evt.description[lang] || evt.description.en;
    const displayDate = new Date(`${evt.date}T00:00:00`).toLocaleDateString(locale, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    return (
      <article key={evt.id} className="card card-interactive festival-card">
        <div className="festival-card-top">
          <div className={`festival-icon-box ${evt.category === 'Ekadashi' ? 'icon-indigo' : 'icon-orange'}`}>
            {evt.category === 'Ekadashi' ? (
              <CalendarIcon size={21} aria-hidden="true" />
            ) : (
              <Sparkles size={21} aria-hidden="true" />
            )}
          </div>
          <div className="festival-badges">
            {evt.mithilaVrat && (
              <span className="badge badge-accent">{t.mithilaBadge}</span>
            )}
            {evt.regionTag === 'Bihar' && !evt.mithilaVrat && (
              <span className="badge badge-warning">
                <MapPin size={11} aria-hidden="true" />
                {t.biharBadge}
              </span>
            )}
            <span className={`badge ${countdown.tone}`}>{countdown.text}</span>
            <span className="badge badge-success">{t.filters[evt.category] || evt.category}</span>
          </div>
        </div>

        <h2 className="text-subtitle" style={{ marginTop: 12 }}>
          {localizedName}
        </h2>
        <div className="festival-meta">
          <span>{displayDate}</span>
          <span aria-hidden="true">•</span>
          <span>{localizedTithi}</span>
        </div>
        <p className="text-body festival-desc">{localizedDesc}</p>

        <div className="festival-card-footer">
          <button
            type="button"
            className={`btn ${saved ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => {
              if (!saved) {
                onAddReminder({
                  id: `fest-${evt.id}`,
                  title: localizedName,
                  date: evt.date,
                  note: localizedTithi,
                });
              }
            }}
            disabled={saved}
          >
            {saved ? (
              <>
                <BellRing size={16} aria-hidden="true" />
                <span>{t.reminderSaved}</span>
              </>
            ) : (
              <>
                <BellPlus size={16} aria-hidden="true" />
                <span>{t.remindMe}</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="animate-enter">
      <header className="page-header">
        <div>
          <div className="header-eyebrow">
            <span className="eyebrow-chip">{t.festivalsEyebrow} • {selectedYear}</span>
          </div>
          <h1 className="text-display">{t.festivalsTitle} ({selectedYear})</h1>
          <p className="text-body">{t.festivalsSubtitle}</p>
        </div>

        <div className="header-controls">
          <div className="command-dock" role="group" aria-label={t.yearLabel}>
            <button
              type="button"
              className="dock-icon-btn"
              onClick={() => onChangeYear(selectedYear - 1)}
              aria-label={t.prevYear}
            >
              <ChevronLeft size={16} />
            </button>
            <select
              aria-label={t.yearLabel}
              className="city-select"
              style={{ paddingLeft: 12 }}
              value={selectedYear}
              onChange={(e) => onChangeYear(Number(e.target.value))}
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <button
              type="button"
              className="dock-icon-btn"
              onClick={() => onChangeYear(selectedYear + 1)}
              aria-label={t.nextYear}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </header>

      <div className="card festivals-toolbar">
        <div className="floating-field search-field">
          <input
            id="festival-search"
            type="search"
            className="floating-input"
            style={{ paddingRight: 44 }}
            placeholder=" "
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <label htmlFor="festival-search" className="floating-label">
            {t.searchPlaceholder}
          </label>
          <Search size={18} className="search-icon-right" aria-hidden="true" />
        </div>

        <div className="filter-pills" role="group" aria-label={t.festivalsTitle}>
          {FILTER_KEYS.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter-pill ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
            >
              {t.filters[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Kharmas (Malmas) Date Windows Banner */}
      {!query.trim() && (activeFilter === 'All' || activeFilter === 'Kharmas' || activeFilter === 'Sankranti') && (
        <KharmasBanner
          periods={kharmasPeriods}
          selectedYear={selectedYear}
          lang={lang}
          t={t}
        />
      )}

      {/* Upcoming Festivals Section First */}
      {upcomingEvents.length > 0 && (
        <section aria-label={t.upcomingSectionTitle}>
          <div className="section-banner-row">
            <h2 className="text-title">{t.upcomingSectionTitle}</h2>
            <span className="badge badge-indigo">{upcomingEvents.length}</span>
          </div>
          <div className="grid-responsive-2">
            {upcomingEvents.map(renderCard)}
          </div>
        </section>
      )}

      {upcomingEvents.length === 0 && earlierEvents.length === 0 && (
        <div className="card">
          <p className="text-body">{t.noMatches} &ldquo;{query}&rdquo;</p>
        </div>
      )}

      {/* Earlier / Past Dates (Collapsed by default when upcoming exists) */}
      {earlierEvents.length > 0 && (
        <section style={{ marginTop: upcomingEvents.length > 0 ? 'var(--space-6)' : 0 }}>
          {upcomingEvents.length > 0 ? (
            <>
              <div className="section-banner-row">
                <h2 className="text-subtitle text-muted">
                  {t.earlierThisYear} {selectedYear} ({earlierEvents.length})
                </h2>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowEarlier((v) => !v)}
                >
                  {showEarlier ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  <span>{showEarlier ? t.hidePastBtn : t.showPastBtn}</span>
                </button>
              </div>
              {showEarlier && (
                <div className="grid-responsive-2">
                  {earlierEvents.map(renderCard)}
                </div>
              )}
            </>
          ) : (
            <div className="grid-responsive-2">
              {earlierEvents.map(renderCard)}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
