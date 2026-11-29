import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Heart,
  Flame,
  Home as HomeIcon,
  Scissors,
  Baby,
  Car,
  Sparkles,
  BellPlus,
  BellRing,
  ShieldCheck,
  AlertTriangle,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CalendarCheck,
  CalendarDays,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { getMuhuratsForYear, getPanchangForDate, getKharmasPeriodsForYear } from '../data/panchangEngine';
import MuhuratTimeline from '../components/MuhuratTimeline';
import KharmasBanner from '../components/KharmasBanner';
import './CalendarView.css';
import './MuhuratView.css';

const MUHURAT_CATEGORIES = [
  { id: 'all', icon: Sparkles },
  { id: 'vivah', icon: Heart },
  { id: 'upnayan', icon: Flame },
  { id: 'griha', icon: HomeIcon },
  { id: 'mundan', icon: Scissors },
  { id: 'namakaran', icon: Baby },
  { id: 'vahan', icon: Car },
];

const YEARS = Array.from({ length: 16 }, (_, i) => 2020 + i);

function formatIsoDate(dateObj) {
  return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
}

export default function MuhuratView({
  panchang,
  selectedDate,
  onSelectDate,
  selectedYear,
  onChangeYear,
  selectedCity,
  tradition = 'purnimanta',
  reminders,
  onAddReminder,
  lang,
  t,
}) {
  const [activeType, setActiveType] = useState('all');
  const [query, setQuery] = useState('');
  const [showEarlier, setShowEarlier] = useState(false);

  const [viewMonth, setViewMonth] = useState(() => selectedDate.getMonth());
  const [viewYear, setViewYear] = useState(() => selectedDate.getFullYear());

  useEffect(() => {
    setViewMonth(selectedDate.getMonth());
    setViewYear(selectedDate.getFullYear());
  }, [selectedDate]);

  const now = new Date();
  const todayYear = now.getFullYear();
  const todayIso = formatIsoDate(now);
  const selectedIso = formatIsoDate(selectedDate);
  const isSelectedToday = selectedIso === todayIso;
  const locale = lang === 'en' ? 'en-US' : 'hi-IN';

  const calendarYearMuhurats = useMemo(
    () => getMuhuratsForYear(viewYear, selectedCity),
    [viewYear, selectedCity]
  );

  const kharmasPeriods = useMemo(
    () => getKharmasPeriodsForYear(selectedYear, selectedCity),
    [selectedYear, selectedCity]
  );

  const muhuratsByDate = useMemo(() => {
    const map = new Map();
    calendarYearMuhurats.forEach((m) => {
      if (!map.has(m.date)) {
        map.set(m.date, []);
      }
      map.get(m.date).push(m);
    });
    return map;
  }, [calendarYearMuhurats]);

  const monthNames = useMemo(
    () =>
      Array.from({ length: 12 }, (_, m) =>
        new Date(viewYear, m, 1).toLocaleDateString(locale, { month: 'long' })
      ),
    [viewYear, locale]
  );

  const monthDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      const dateObj = new Date(viewYear, viewMonth, day);
      const iso = formatIsoDate(dateObj);
      const data = getPanchangForDate(dateObj, selectedCity, tradition, lang);
      const dayMuhurats = muhuratsByDate.get(iso) || [];
      cells.push({ day, dateObj, iso, data, dayMuhurats });
    }
    return cells;
  }, [viewYear, viewMonth, selectedCity, tradition, lang, muhuratsByDate]);

  const selectedDayMuhurats = useMemo(() => {
    const yearList =
      selectedDate.getFullYear() === viewYear
        ? calendarYearMuhurats
        : getMuhuratsForYear(selectedDate.getFullYear(), selectedCity);
    return yearList.filter((m) => m.date === selectedIso);
  }, [selectedDate, selectedIso, viewYear, calendarYearMuhurats, selectedCity]);

  const changeMonth = (delta) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    const nextY = next.getFullYear();
    if (nextY < 2020 || nextY > 2035) return;
    const nextM = next.getMonth();
    setViewYear(nextY);
    setViewMonth(nextM);
    if (nextY !== selectedYear) {
      const maxDay = new Date(nextY, nextM + 1, 0).getDate();
      onSelectDate(new Date(nextY, nextM, Math.min(selectedDate.getDate(), maxDay)));
    }
  };

  const handleJumpToday = () => {
    const todayDate = new Date();
    setViewYear(todayDate.getFullYear());
    setViewMonth(todayDate.getMonth());
    onSelectDate(todayDate);
  };

  const handleInspectMuhuratDate = (iso) => {
    const picked = new Date(`${iso}T00:00:00`);
    onSelectDate(picked);
    document.getElementById('muhurat-day-calendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const rawMuhurats = useMemo(() => {
    const list = getMuhuratsForYear(selectedYear, selectedCity);
    if (selectedYear === todayYear) {
      const nextList = getMuhuratsForYear(selectedYear + 1, selectedCity);
      return [...list, ...nextList];
    }
    return list;
  }, [selectedYear, todayYear, selectedCity]);

  const { upcomingMuhurats, earlierMuhurats } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = rawMuhurats.filter((m) => {
      const matchType = activeType === 'all' || m.type === activeType;
      const text = `${m.type} ${m.date} ${m.nakshatra.en} ${m.nakshatra.hi} ${m.tithi.en} ${m.tithi.hi} ${m.note.en} ${m.note.hi} ${m.note.sa}`.toLowerCase();
      const matchQuery = !q || text.includes(q);
      return matchType && matchQuery;
    });

    if (selectedYear === todayYear) {
      return {
        upcomingMuhurats: filtered.filter((m) => m.date >= todayIso).sort((a, b) => a.date.localeCompare(b.date)),
        earlierMuhurats: filtered.filter((m) => m.date < todayIso && m.date.startsWith(`${selectedYear}-`)).sort((a, b) => b.date.localeCompare(a.date)),
      };
    }

    if (selectedYear > todayYear) {
      return { upcomingMuhurats: filtered, earlierMuhurats: [] };
    }

    return { upcomingMuhurats: [], earlierMuhurats: filtered };
  }, [rawMuhurats, activeType, query, selectedYear, todayYear, todayIso]);

  const isSaved = (m, title) =>
    reminders.some((r) => r.date === m.date && (r.title === title || r.id === `muh-${m.id}`));

  const handleSaveMuhuratReminder = (m, dateDisplay) => {
    const catLabel = t.muhuratTypes[m.type];
    const reminderTitle = `${catLabel} (${dateDisplay})`;
    if (!isSaved(m, reminderTitle)) {
      onAddReminder({
        id: `muh-${m.id}`,
        title: reminderTitle,
        date: m.date,
        note: `${m.timeWindow} • ${m.nakshatra[lang] || m.nakshatra.en}`,
      });
    }
  };

  const renderMuhuratCard = (m) => {
    const catLabel = t.muhuratTypes[m.type];
    const dateDisplay = new Date(`${m.date}T00:00:00`).toLocaleDateString(locale, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const reminderTitle = `${catLabel} (${dateDisplay})`;
    const saved = isSaved(m, reminderTitle);

    return (
      <article key={m.id} className="card card-interactive muhurat-item-card">
        <div className="muhurat-item-top">
          <span className={`badge ${m.type === 'vivah' ? 'badge-accent' : m.type === 'upnayan' ? 'badge-indigo' : 'badge-success'}`}>
            {catLabel}
          </span>
          <span className="muhurat-time-chip">
            <Clock size={13} aria-hidden="true" />
            {m.timeWindow}
          </span>
        </div>

        <h2 className="text-subtitle" style={{ marginTop: 12 }}>
          {dateDisplay}
        </h2>
        <div className="muhurat-submeta">
          <span>{m.tithi[lang] || m.tithi.en}</span>
          <span aria-hidden="true">•</span>
          <span>{m.nakshatra[lang] || m.nakshatra.en}</span>
        </div>
        <p className="text-body" style={{ flex: 1, marginBottom: 16 }}>
          {m.note[lang] || m.note.en}
        </p>

        <div className="muhurat-card-actions">
          <button
            type="button"
            className={`btn ${saved ? 'btn-secondary' : 'btn-primary'}`}
            disabled={saved}
            onClick={() => handleSaveMuhuratReminder(m, dateDisplay)}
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

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => handleInspectMuhuratDate(m.date)}
          >
            <CalendarDays size={15} aria-hidden="true" />
            <span>{t.viewOnCalendar}</span>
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
            <span className="eyebrow-chip">{t.muhuratEyebrow} • {selectedYear}</span>
          </div>
          <h1 className="text-display">{t.muhuratTitle} ({selectedYear})</h1>
          <p className="text-body">{t.muhuratSubtitle}</p>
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
            <span className="dock-divider" aria-hidden="true" />
            <button
              type="button"
              className="dock-today-btn"
              onClick={handleJumpToday}
            >
              <CalendarCheck size={14} style={{ marginRight: 4, verticalAlign: '-2px' }} aria-hidden="true" />
              {t.todayBtn}
            </button>
          </div>
        </div>
      </header>

      {/* Day-Wise Muhurat Calendar + Selected Day Inspection */}
      <section
        id="muhurat-day-calendar"
        className="muhurat-calendar-section"
        aria-label={t.dayWiseCalendarTitle}
      >
        <div className="calendar-layout">
          <div className="card calendar-grid-card">
            <div className="muhurat-cal-header">
              <div>
                <h2 className="text-subtitle">{t.dayWiseCalendarTitle}</h2>
                <p className="text-caption">{monthNames[viewMonth]} {viewYear}</p>
              </div>

              <div className="muhurat-cal-controls">
                <button
                  type="button"
                  className="dock-icon-btn"
                  onClick={() => changeMonth(-1)}
                  aria-label={t.prevMonthLabel}
                >
                  <ChevronLeft size={16} />
                </button>
                <select
                  aria-label={t.monthLabel}
                  className="muhurat-cal-select"
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                >
                  {monthNames.map((mName, idx) => (
                    <option key={mName} value={idx}>{mName}</option>
                  ))}
                </select>
                <button
                  type="button"
                  className="dock-icon-btn"
                  onClick={() => changeMonth(1)}
                  aria-label={t.nextMonthLabel}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="calendar-weekdays">
              {t.weekdays.map((wd) => (
                <div key={wd} className="weekday-cell">
                  {wd}
                </div>
              ))}
            </div>

            <div className="calendar-grid">
              {monthDays.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="calendar-empty" />;
                }

                const isTodayCell = cell.iso === todayIso;
                const isSelected = cell.iso === selectedIso;
                const isKharmasDay = cell.data.isKharmas;
                const hasVivah = cell.dayMuhurats.some((m) => m.type === 'vivah');
                const hasUpnayan = cell.dayMuhurats.some((m) => m.type === 'upnayan');
                const hasOtherSanskar = cell.dayMuhurats.some((m) => m.type !== 'vivah' && m.type !== 'upnayan');
                const hasAnyMuhurat = cell.dayMuhurats.length > 0;

                const dayLabelSuffix = [
                  isKharmasDay ? t.legendKharmas : '',
                  hasAnyMuhurat ? cell.dayMuhurats.map((m) => t.muhuratTypes[m.type]).join(', ') : '',
                ]
                  .filter(Boolean)
                  .join(', ');

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => onSelectDate(cell.dateObj)}
                    className={`calendar-day-btn ${isSelected ? 'selected' : ''} ${isTodayCell ? 'today' : ''} ${hasAnyMuhurat ? 'has-muhurat' : ''} ${isKharmasDay ? 'is-kharmas' : ''}`}
                    aria-label={`${cell.dateObj.toDateString()}, ${cell.data.tithiFull}${dayLabelSuffix ? `, ${dayLabelSuffix}` : ''}`}
                    aria-pressed={isSelected}
                  >
                    <span className="day-number">{cell.day}</span>
                    <span className="day-tithi-mini">{cell.data.tithi.slice(0, 6)}</span>
                    <span className="day-dots" aria-hidden="true">
                      {isKharmasDay && <span className="dot dot-kharmas" />}
                      {hasVivah && <span className="dot dot-vivah" />}
                      {hasUpnayan && <span className="dot dot-upnayan" />}
                      {hasOtherSanskar && <span className="dot dot-sanskar" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="calendar-legend">
              <span><i className="dot dot-vivah" /> {t.legendVivah}</span>
              <span><i className="dot dot-upnayan" /> {t.legendUpnayan}</span>
              <span><i className="dot dot-sanskar" /> {t.legendSanskar}</span>
              <span><i className="dot dot-kharmas" /> {t.legendKharmas}</span>
            </div>
          </div>

          <aside className="card calendar-detail-card" aria-label={t.selectedDayWindows}>
            <div className="detail-top" style={{ flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge-accent">{panchang.dayTag}</span>
              {panchang.isKharmas && (
                <span className="badge badge-warning">{t.kharmasActiveBadge}</span>
              )}
              <span className="text-caption">{t.samvatShort} {panchang.vikramSamvat}</span>
            </div>

            <h2 className="text-title" style={{ marginTop: 10 }}>
              {panchang.formattedDate}
            </h2>
            <p className="text-body" style={{ marginBottom: 12 }}>
              {panchang.masa} {t.masaLabel} • {panchang.tithiFull} • {panchang.nakshatra}
            </p>

            <div className="muhurat-sun-pill">
              <span><Sunrise size={15} aria-hidden="true" /> {t.sunrise}: {panchang.sunrise}</span>
              <span aria-hidden="true">•</span>
              <span><Sunset size={15} aria-hidden="true" /> {t.sunset}: {panchang.sunset}</span>
            </div>

            {selectedDayMuhurats.length > 0 ? (
              <div className="muhurat-day-sanskar-list" aria-label={t.sanskarOnDate}>
                {selectedDayMuhurats.map((m) => {
                  const catLabel = t.muhuratTypes[m.type];
                  const reminderTitle = `${catLabel} (${panchang.shortDate})`;
                  const saved = isSaved(m, reminderTitle);
                  return (
                    <div key={m.id} className="muhurat-day-sanskar-box">
                      <div className="muhurat-item-top">
                        <span className={`badge ${m.type === 'vivah' ? 'badge-accent' : m.type === 'upnayan' ? 'badge-indigo' : 'badge-success'}`}>
                          {catLabel}
                        </span>
                        <span className="muhurat-time-chip">
                          <Clock size={12} aria-hidden="true" />
                          {m.timeWindow}
                        </span>
                      </div>
                      <p className="text-caption" style={{ color: 'var(--text-primary)' }}>
                        {m.note[lang] || m.note.en}
                      </p>
                      <div>
                        <button
                          type="button"
                          className={`btn ${saved ? 'btn-secondary' : 'btn-primary'}`}
                          style={{ minHeight: 36, padding: '0 14px', fontSize: '0.8rem' }}
                          disabled={saved}
                          onClick={() => handleSaveMuhuratReminder(m, panchang.shortDate)}
                        >
                          {saved ? (
                            <>
                              <BellRing size={14} aria-hidden="true" />
                              <span>{t.reminderSaved}</span>
                            </>
                          ) : (
                            <>
                              <BellPlus size={14} aria-hidden="true" />
                              <span>{t.remindMe}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className={`muhurat-day-sanskar-empty ${panchang.isKharmas ? 'is-kharmas-note' : ''}`}>
                {panchang.isKharmas ? t.kharmasPausedNote : t.noSanskarOnDate}
              </p>
            )}

            <div className="muhurat-detail-windows">
              <div className="muhurat-group-box group-shubh">
                <div className="group-box-title">
                  <ShieldCheck size={17} aria-hidden="true" />
                  <span>{t.shubhHeading}</span>
                </div>
                <div className="group-row"><span>{t.abhijitMuhurat}</span><strong>{panchang.abhijitMuhurat}</strong></div>
                <div className="group-row"><span>{t.amritKaal}</span><strong>{panchang.amritKaal}</strong></div>
                <div className="group-row"><span>{t.vijayaMuhurat}</span><strong>{panchang.vijayaMuhurat}</strong></div>
                <div className="group-row"><span>{t.godhuliMuhurat}</span><strong>{panchang.godhuliMuhurat}</strong></div>
                <div className="group-row"><span>{t.brahmaMuhurat}</span><strong>{panchang.brahmaMuhurat}</strong></div>
              </div>

              <div className="muhurat-group-box group-ashubh">
                <div className="group-box-title">
                  <AlertTriangle size={17} aria-hidden="true" />
                  <span>{t.ashubhHeading}</span>
                </div>
                <div className="group-row"><span>{t.rahuKaal}</span><strong>{panchang.rahuKaal}</strong></div>
                <div className="group-row"><span>{t.yamaganda}</span><strong>{panchang.yamaganda}</strong></div>
                <div className="group-row"><span>{t.gulikaKaal}</span><strong>{panchang.gulikaKaal}</strong></div>
                <div className="group-row"><span>{t.durMuhurat}</span><strong>{panchang.durMuhurat}</strong></div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Selected Day Interactive Choghadiya */}
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <MuhuratTimeline
          panchang={panchang}
          isToday={isSelectedToday}
          t={t}
          showShubhAshubh={false}
          subtitle={panchang.shortDate}
        />
      </div>

      {/* Kharmas Dates for Selected Year */}
      <KharmasBanner
        periods={kharmasPeriods}
        selectedYear={selectedYear}
        lang={lang}
        t={t}
        onViewDate={handleInspectMuhuratDate}
      />

      {/* Year-Wise Sanskar Muhurat Search & Filter */}
      <div className="card festivals-toolbar">
        <div className="floating-field search-field">
          <input
            id="muhurat-search"
            type="search"
            className="floating-input"
            style={{ paddingRight: 44 }}
            placeholder=" "
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <label htmlFor="muhurat-search" className="floating-label">
            {t.muhuratSearchPlaceholder}
          </label>
          <Search size={18} className="search-icon-right" aria-hidden="true" />
        </div>

        <div className="filter-pills" role="group" aria-label={t.muhuratTitle}>
          {MUHURAT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill muhurat-cat-pill ${activeType === cat.id ? 'active' : ''}`}
                onClick={() => setActiveType(cat.id)}
                aria-pressed={activeType === cat.id}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{t.muhuratTypes[cat.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {upcomingMuhurats.length > 0 && (
        <section aria-label={t.upcomingMuhuratTitle}>
          <div className="section-banner-row">
            <h2 className="text-title">{t.upcomingMuhuratTitle}</h2>
            <span className="badge badge-indigo">{upcomingMuhurats.length}</span>
          </div>
          <div className="grid-responsive-2">
            {upcomingMuhurats.map(renderMuhuratCard)}
          </div>
        </section>
      )}

      {upcomingMuhurats.length === 0 && earlierMuhurats.length === 0 && (
        <div className="card">
          <p className="text-body">{t.noMatches} &ldquo;{query}&rdquo;</p>
        </div>
      )}

      {earlierMuhurats.length > 0 && (
        <section style={{ marginTop: upcomingMuhurats.length > 0 ? 'var(--space-6)' : 0 }}>
          {upcomingMuhurats.length > 0 ? (
            <>
              <div className="section-banner-row">
                <h2 className="text-subtitle text-muted">
                  {t.earlierThisYear} {selectedYear} ({earlierMuhurats.length})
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
                  {earlierMuhurats.map(renderMuhuratCard)}
                </div>
              )}
            </>
          ) : (
            <div className="grid-responsive-2">
              {earlierMuhurats.map(renderMuhuratCard)}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
