import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CalendarCheck, Star, Sunrise, Sunset, ArrowRight } from 'lucide-react';
import { getPanchangForDate, getFestivalsForYear } from '../data/panchangEngine';
import './CalendarView.css';

const YEARS = Array.from({ length: 16 }, (_, i) => 2020 + i);

export default function CalendarView({
  selectedDate,
  onSelectDate,
  selectedCity,
  tradition,
  onOpenInDashboard,
  lang,
  t,
}) {
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());

  useEffect(() => {
    setViewMonth(selectedDate.getMonth());
    setViewYear(selectedDate.getFullYear());
  }, [selectedDate]);

  const today = new Date();
  const locale = lang === 'en' ? 'en-US' : 'hi-IN';

  const yearFestivals = useMemo(
    () => getFestivalsForYear(viewYear, selectedCity),
    [viewYear, selectedCity]
  );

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
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const data = getPanchangForDate(dateObj, selectedCity, tradition, lang);
      const festival = yearFestivals.find((f) => f.date === iso);
      cells.push({ day, dateObj, iso, data, festival });
    }
    return cells;
  }, [viewYear, viewMonth, selectedCity, tradition, lang, yearFestivals]);

  const selectedPanchang = useMemo(
    () => getPanchangForDate(selectedDate, selectedCity, tradition, lang),
    [selectedDate, selectedCity, tradition, lang]
  );

  const selectedIso = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
  const selectedYearFestivals = useMemo(
    () => getFestivalsForYear(selectedDate.getFullYear(), selectedCity),
    [selectedDate, selectedCity]
  );
  const selectedFestival = selectedYearFestivals.find((f) => f.date === selectedIso);

  const changeMonth = (delta) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const jumpToToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    onSelectDate(today);
  };

  const monthTitle = new Date(viewYear, viewMonth, 1).toLocaleDateString(locale, {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="animate-enter">
      <header className="page-header">
        <div>
          <div className="header-eyebrow">
            <span className="eyebrow-chip">{t.calendarEyebrow} • {viewYear}</span>
          </div>
          <h1 className="text-display">{monthTitle}</h1>
          <p className="text-body">{t.calendarSubtitle}</p>
        </div>

        <div className="header-controls">
          <div className="command-dock">
            <select
              aria-label="Month"
              className="city-select"
              style={{ paddingLeft: 14 }}
              value={viewMonth}
              onChange={(e) => setViewMonth(Number(e.target.value))}
            >
              {monthNames.map((mName, idx) => (
                <option key={mName} value={idx}>{mName}</option>
              ))}
            </select>

            <span className="dock-divider" aria-hidden="true" />

            <select
              aria-label={t.yearLabel}
              className="city-select"
              style={{ paddingLeft: 12 }}
              value={viewYear}
              onChange={(e) => setViewYear(Number(e.target.value))}
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>

            <span className="dock-divider" aria-hidden="true" />

            <button
              type="button"
              className="dock-today-btn"
              onClick={jumpToToday}
            >
              <CalendarCheck size={14} style={{ marginRight: 4, verticalAlign: '-2px' }} aria-hidden="true" />
              {t.todayBtn}
            </button>

            <button
              type="button"
              className="dock-icon-btn"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="dock-icon-btn"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </header>

      <div className="calendar-layout">
        <section className="card calendar-grid-card" aria-label={monthTitle}>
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

              const isTodayCell =
                cell.dateObj.getDate() === today.getDate() &&
                cell.dateObj.getMonth() === today.getMonth() &&
                cell.dateObj.getFullYear() === today.getFullYear();

              const isSelected =
                cell.dateObj.getDate() === selectedDate.getDate() &&
                cell.dateObj.getMonth() === selectedDate.getMonth() &&
                cell.dateObj.getFullYear() === selectedDate.getFullYear();

              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => onSelectDate(cell.dateObj)}
                  className={`calendar-day-btn ${isSelected ? 'selected' : ''} ${isTodayCell ? 'today' : ''}`}
                  aria-label={`${cell.dateObj.toDateString()}, ${cell.data.tithiFull}`}
                  aria-pressed={isSelected}
                >
                  <span className="day-number">{cell.day}</span>
                  <span className="day-tithi-mini">{cell.data.tithi.slice(0, 6)}</span>
                  <span className="day-dots" aria-hidden="true">
                    {cell.festival && <span className="dot dot-festival" />}
                    {cell.data.isEkadashi && <span className="dot dot-ekadashi" />}
                    {cell.data.isPurnima && <span className="dot dot-purnima" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="calendar-legend">
            <span><i className="dot dot-festival" /> {t.legendFestival}</span>
            <span><i className="dot dot-ekadashi" /> {t.legendEkadashi}</span>
            <span><i className="dot dot-purnima" /> {t.legendPurnima}</span>
          </div>
        </section>

        <aside className="card calendar-detail-card" aria-label="Selected date details">
          <div className="detail-top" style={{ flexWrap: 'wrap', gap: 8 }}>
            <span className="badge badge-accent">{selectedPanchang.dayTag}</span>
            {selectedPanchang.isKharmas && (
              <span className="badge badge-warning">{t.kharmasActiveBadge}</span>
            )}
            <span className="text-caption">{t.samvatShort} {selectedPanchang.vikramSamvat}</span>
          </div>

          <h2 className="text-title" style={{ marginTop: 10 }}>
            {selectedPanchang.formattedDate}
          </h2>
          <p className="text-body" style={{ marginBottom: 16 }}>
            {selectedPanchang.masa} {t.masaLabel} • {selectedPanchang.tithiFull}
          </p>

          {selectedFestival && (
            <div className="festival-callout">
              <div className="badge badge-indigo" style={{ marginBottom: 6 }}>
                {t.filters[selectedFestival.category] || selectedFestival.category}
              </div>
              <div className="callout-title">{selectedFestival.name[lang] || selectedFestival.name.en}</div>
              <p className="text-caption">{selectedFestival.description[lang] || selectedFestival.description.en}</p>
            </div>
          )}

          <div className="detail-metrics">
            <div className="detail-metric">
              <Star size={16} className="metric-icon" aria-hidden="true" />
              <div>
                <div className="text-caption">{t.nakshatra}</div>
                <div className="metric-val">{selectedPanchang.nakshatra}</div>
              </div>
            </div>

            <div className="detail-metric">
              <Sunrise size={16} className="metric-icon" aria-hidden="true" />
              <div>
                <div className="text-caption">{t.sunriseSunset}</div>
                <div className="metric-val">
                  {selectedPanchang.sunrise} • {selectedPanchang.sunset}
                </div>
              </div>
            </div>

            <div className="detail-metric">
              <Sunset size={16} className="metric-icon" aria-hidden="true" />
              <div>
                <div className="text-caption">{t.abhijitMuhurat}</div>
                <div className="metric-val">{selectedPanchang.abhijitMuhurat}</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 16 }}
            onClick={onOpenInDashboard}
          >
            <span>{t.openDashboard}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </aside>
      </div>
    </div>
  );
}
