import React from 'react';
import {
  Sun,
  Moon,
  Monitor,
  MapPin,
  Compass,
  Eye,
  Languages,
  LocateFixed,
  Smartphone,
  Download,
  CheckCircle2,
} from 'lucide-react';
import { getCityName, getCityRegion } from '../data/panchangEngine';
import { LANGUAGES } from '../data/i18n';
import './SettingsView.css';

export default function SettingsView({
  themePref,
  onChangeThemePref,
  selectedCity,
  cityOptions,
  onSelectCity,
  onDetectGps,
  gpsLoading,
  gpsError,
  tradition,
  onChangeTradition,
  reducedMotion,
  onToggleReducedMotion,
  canInstall,
  isInstalled,
  onInstallApp,
  lang,
  onChangeLang,
  t,
}) {
  return (
    <div className="animate-enter">
      <header className="page-header">
        <div>
          <div className="header-eyebrow">{t.settingsEyebrow}</div>
          <h1 className="text-display">{t.settingsTitle}</h1>
          <p className="text-body">{t.settingsSubtitle}</p>
        </div>
      </header>

      <div className="settings-grid">
        {/* Language Card */}
        <section className="card" aria-label={t.appLanguage}>
          <div className="settings-card-head">
            <Languages size={19} className="text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-subtitle">{t.appLanguage}</h2>
              <p className="text-caption">{t.appLanguageDesc}</p>
            </div>
          </div>

          <div className="theme-segmented" role="group" aria-label={t.appLanguage}>
            {LANGUAGES.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`theme-opt-btn ${lang === l.id ? 'active' : ''}`}
                onClick={() => onChangeLang(l.id)}
                aria-pressed={lang === l.id}
              >
                <span>{l.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Appearance Card */}
        <section className="card" aria-label={t.appearance}>
          <div className="settings-card-head">
            <Sun size={19} className="text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-subtitle">{t.appearance}</h2>
              <p className="text-caption">{t.appearanceDesc}</p>
            </div>
          </div>

          <div className="theme-segmented" role="group" aria-label={t.appearance}>
            {[
              { id: 'light', label: t.themeLight, icon: Sun },
              { id: 'dark', label: t.themeDark, icon: Moon },
              { id: 'system', label: t.themeSystem, icon: Monitor },
            ].map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`theme-opt-btn ${themePref === opt.id ? 'active' : ''}`}
                  onClick={() => onChangeThemePref(opt.id)}
                  aria-pressed={themePref === opt.id}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Location & Live GPS Card */}
        <section className="card" aria-label={t.defaultLocation}>
          <div className="settings-card-head">
            <MapPin size={19} className="text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-subtitle">{t.defaultLocation}</h2>
              <p className="text-caption">{t.defaultLocationDesc}</p>
            </div>
          </div>

          <div className="floating-field" style={{ marginBottom: 12 }}>
            <select
              id="settings-city"
              className="floating-select"
              value={selectedCity.id}
              onChange={(e) => {
                const found = cityOptions.find((c) => c.id === e.target.value);
                if (found) onSelectCity(found);
              }}
            >
              {cityOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.isGps ? `GPS: ${getCityName(c, lang)}` : getCityName(c, lang)} — {getCityRegion(c, lang)}
                </option>
              ))}
            </select>
            <label htmlFor="settings-city" className="floating-label">
              {t.cityTimezone}
            </label>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onDetectGps}
              disabled={gpsLoading}
            >
              <LocateFixed size={16} className={gpsLoading ? 'spin-icon' : ''} aria-hidden="true" />
              <span>{gpsLoading ? t.detectingGps : t.detectGps}</span>
            </button>
            <span className="text-caption">
              {t.gpsCoordsLabel}: <strong>{selectedCity.lat}°, {selectedCity.lon}°</strong>
            </span>
          </div>

          {gpsError && (
            <div className="gps-error-banner" style={{ marginTop: 12, marginBottom: 0 }} role="alert">
              {gpsError}
            </div>
          )}
        </section>

        {/* Calendar Tradition Card */}
        <section className="card" aria-label={t.lunarTradition}>
          <div className="settings-card-head">
            <Compass size={19} className="text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-subtitle">{t.lunarTradition}</h2>
              <p className="text-caption">{t.lunarTraditionDesc}</p>
            </div>
          </div>

          <div className="tradition-grid" role="group" aria-label={t.lunarTradition}>
            <button
              type="button"
              className={`tradition-btn ${tradition === 'purnimanta' ? 'active' : ''}`}
              onClick={() => onChangeTradition('purnimanta')}
              aria-pressed={tradition === 'purnimanta'}
            >
              <div className="tradition-title">{t.purnimanta}</div>
              <div className="text-caption">{t.purnimantaDesc}</div>
            </button>

            <button
              type="button"
              className={`tradition-btn ${tradition === 'amanta' ? 'active' : ''}`}
              onClick={() => onChangeTradition('amanta')}
              aria-pressed={tradition === 'amanta'}
            >
              <div className="tradition-title">{t.amanta}</div>
              <div className="text-caption">{t.amantaDesc}</div>
            </button>
          </div>
        </section>

        {/* Accessibility Card */}
        <section className="card" aria-label={t.accessibility}>
          <div className="settings-card-head">
            <Eye size={19} className="text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-subtitle">{t.accessibility}</h2>
              <p className="text-caption">{t.accessibilityDesc}</p>
            </div>
          </div>

          <div className="a11y-row">
            <div>
              <div className="tradition-title">{t.reduceMotion}</div>
              <div className="text-caption">{t.reduceMotionDesc}</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={reducedMotion}
              className={`switch-pill ${reducedMotion ? 'on' : ''}`}
              onClick={onToggleReducedMotion}
              aria-label={t.reduceMotion}
            >
              <span className="switch-thumb" />
            </button>
          </div>
        </section>

        {/* Web App & Offline Card */}
        <section className="card" aria-label={t.webAppCardTitle}>
          <div className="settings-card-head">
            <Smartphone size={19} className="text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-subtitle">{t.webAppCardTitle}</h2>
              <p className="text-caption">{t.webAppCardDesc}</p>
            </div>
          </div>

          <div className="webapp-status-row">
            <span className="badge badge-success">
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{t.offlineReadyLabel}</span>
            </span>
            {isInstalled && (
              <span className="badge badge-accent">{t.appInstalledLabel}</span>
            )}
          </div>

          {canInstall ? (
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginTop: 12 }}
              onClick={onInstallApp}
            >
              <Download size={16} aria-hidden="true" />
              <span>{t.installAppBtn}</span>
            </button>
          ) : !isInstalled ? (
            <p className="text-caption" style={{ marginTop: 12 }}>
              {t.installBrowserHint}
            </p>
          ) : null}
        </section>
      </div>
    </div>
  );
}
