import React from 'react';
import {
  Sun,
  Moon,
  CalendarDays,
  Sparkles,
  ScrollText,
  Settings,
  Compass,
  MapPin,
  Clock,
  Download,
} from 'lucide-react';
import { LANGUAGES } from '../data/i18n';
import { getCityName } from '../data/panchangEngine';
import BrandLogo from './BrandLogo';
import { MithilaAripanBorder } from './MithilaMotif';
import './Navigation.css';

const NAV_ITEMS = [
  { id: 'home', icon: Compass },
  { id: 'calendar', icon: CalendarDays },
  { id: 'muhurat', icon: Clock },
  { id: 'festivals', icon: Sparkles },
  { id: 'sankalp', icon: ScrollText },
  { id: 'settings', icon: Settings },
];

export default function Navigation({
  currentTab,
  onSelectTab,
  resolvedTheme,
  onToggleTheme,
  selectedCity,
  reminderCount,
  lang,
  onChangeLang,
  activeYear,
  canInstall,
  onInstallApp,
  t,
}) {
  return (
    <>
      <aside className="nav-rail" aria-label="Primary navigation">
        <div className="rail-mithila-top" aria-hidden="true">
          <MithilaAripanBorder className="rail-aripan-svg" />
        </div>
        <div className="nav-rail-header">
          <div className="brand-mark-wrap" aria-hidden="true">
            <BrandLogo size={42} />
          </div>
          <div>
            <div className="brand-title">{t.brandTitle}</div>
            <div className="brand-subtitle">{t.brandPrefix} {activeYear}</div>
          </div>
        </div>

        <div className="rail-lang-switcher" role="group" aria-label={t.appLanguage}>
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              type="button"
              className={`rail-lang-btn ${lang === l.id ? 'active' : ''}`}
              onClick={() => onChangeLang(l.id)}
              aria-pressed={lang === l.id}
            >
              {l.short}
            </button>
          ))}
        </div>

        <nav className="nav-rail-links">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`rail-item ${isActive ? 'active' : ''}`}
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={19} strokeWidth={isActive ? 2.4 : 2} aria-hidden="true" />
                <span>{t.nav[item.id]}</span>
                {item.id === 'sankalp' && reminderCount > 0 && (
                  <span className="rail-badge" aria-label={`${reminderCount} saved reminders`}>
                    {reminderCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="nav-rail-footer">
          {canInstall && (
            <button
              type="button"
              className="btn btn-primary rail-theme-btn"
              onClick={onInstallApp}
            >
              <Download size={16} aria-hidden="true" />
              <span>{t.installAppBtn}</span>
            </button>
          )}

          <button
            type="button"
            className="rail-meta-card"
            onClick={() => onSelectTab('settings')}
            aria-label={`${t.location} ${getCityName(selectedCity, lang)}`}
          >
            <MapPin size={15} className="rail-meta-icon" aria-hidden="true" />
            <div className="rail-meta-text">
              <span className="rail-meta-label">{t.location}</span>
              <span className="rail-meta-value">{getCityName(selectedCity, lang)}</span>
            </div>
          </button>

          <button
            type="button"
            className="btn btn-secondary rail-theme-btn"
            onClick={onToggleTheme}
            aria-label={resolvedTheme === 'dark' ? t.lightMode : t.darkMode}
          >
            {resolvedTheme === 'dark' ? (
              <>
                <Sun size={16} aria-hidden="true" />
                <span>{t.lightMode}</span>
              </>
            ) : (
              <>
                <Moon size={16} aria-hidden="true" />
                <span>{t.darkMode}</span>
              </>
            )}
          </button>
        </div>
      </aside>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        <div className="bottom-nav-container">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="bottom-icon-pill">
                  <Icon size={19} strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
                  {item.id === 'sankalp' && reminderCount > 0 && (
                    <span className="bottom-dot-badge" aria-hidden="true" />
                  )}
                </span>
                <span className="bottom-nav-label">{t.nav[item.id]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
