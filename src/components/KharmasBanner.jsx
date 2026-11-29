import React from 'react';
import { AlertTriangle, CalendarDays } from 'lucide-react';
import './KharmasBanner.css';

export default function KharmasBanner({ periods, selectedYear, lang, t, onViewDate }) {
  if (!periods || periods.length === 0) return null;
  const locale = lang === 'en' ? 'en-US' : 'hi-IN';

  return (
    <section className="card kharmas-banner-card" aria-label={`${t.kharmasSectionTitle} ${selectedYear}`}>
      <div className="kharmas-banner-head">
        <div className="kharmas-title-row">
          <AlertTriangle size={18} className="text-warning" aria-hidden="true" />
          <div>
            <h2 className="text-subtitle">{t.kharmasSectionTitle} ({selectedYear})</h2>
            <p className="text-caption">{t.kharmasSectionSubtitle}</p>
          </div>
        </div>
      </div>

      <div className="kharmas-periods-grid">
        {periods.map((kp) => {
          const startDisp = new Date(`${kp.startDate}T00:00:00`).toLocaleDateString(locale, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
          const endDisp = new Date(`${kp.endsOnDate}T00:00:00`).toLocaleDateString(locale, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });

          return (
            <div key={kp.id} className="kharmas-period-pill">
              <div className="kharmas-period-top">
                <span className="badge badge-warning">{kp.title[lang] || kp.title.en}</span>
                <span className="text-caption">{kp.days} {t.kharmasDaysUnit}</span>
              </div>
              <div className="kharmas-period-dates">{startDisp} – {endDisp}</div>
              <div className="text-caption">{kp.sankrantiLabel[lang] || kp.sankrantiLabel.en}</div>
              {onViewDate && (
                <div className="kharmas-period-action">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ minHeight: 34, padding: '0 12px', fontSize: '0.78rem' }}
                    onClick={() => onViewDate(kp.startDate)}
                  >
                    <CalendarDays size={13} aria-hidden="true" />
                    <span>{t.viewOnCalendar}</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
