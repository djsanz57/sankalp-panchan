import React, { useState, useEffect, useMemo } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './views/Dashboard';
import CalendarView from './views/CalendarView';
import MuhuratView from './views/MuhuratView';
import SankalpView from './views/SankalpView';
import FestivalsView from './views/FestivalsView';
import SettingsView from './views/SettingsView';
import {
  CITIES,
  getPanchangForDate,
  getCityName,
  detectLiveGpsLocation,
} from './data/panchangEngine';
import { UI_STRINGS } from './data/i18n';

const DEFAULT_REMINDERS = [
  {
    id: 'r-1',
    title: 'Utpanna Ekadashi Vrat',
    date: '2026-12-05',
    note: 'Margashirsha Krishna Ekadashi',
    done: false,
  },
  {
    id: 'r-2',
    title: 'Morning Abhijit Muhurat Puja',
    date: '2026-11-26',
    note: 'Daily Sankalp & Gratitude',
    done: false,
  },
];

function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [lang, setLang] = useState(() => localStorage.getItem('sankalp_lang') || 'en');
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [gpsCity, setGpsCity] = useState(() => {
    try {
      const savedGps = localStorage.getItem('sankalp_gps_city');
      return savedGps ? JSON.parse(savedGps) : null;
    } catch {
      return null;
    }
  });
  const [selectedCity, setSelectedCity] = useState(() => {
    const savedId = localStorage.getItem('sankalp_city');
    if (savedId === 'gps-live') {
      try {
        const savedGps = localStorage.getItem('sankalp_gps_city');
        if (savedGps) return JSON.parse(savedGps);
      } catch {
        // Fallback below
      }
    }
    return CITIES.find((c) => c.id === savedId) || CITIES[0];
  });
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState('');
  const [tradition, setTradition] = useState(
    () => localStorage.getItem('sankalp_tradition') || 'purnimanta'
  );
  const [themePref, setThemePref] = useState(
    () => localStorage.getItem('sankalp_theme') || 'system'
  );
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const [reducedMotion, setReducedMotion] = useState(
    () => localStorage.getItem('sankalp_reduced_motion') === 'true'
  );
  const [reminders, setReminders] = useState(() => {
    try {
      const saved = localStorage.getItem('sankalp_reminders');
      return saved ? JSON.parse(saved) : DEFAULT_REMINDERS;
    } catch {
      return DEFAULT_REMINDERS;
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [installPromptEvent, setInstallPromptEvent] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
      Boolean(window.navigator?.standalone)
    );
  });

  const t = UI_STRINGS[lang] || UI_STRINGS.en;

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPromptEvent(null);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPromptEvent) return;
    installPromptEvent.prompt();
    try {
      const choice = await installPromptEvent.userChoice;
      if (choice?.outcome === 'accepted') {
        setIsInstalled(true);
      }
    } finally {
      setInstallPromptEvent(null);
    }
  };

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const resolvedTheme = themePref === 'system' ? systemTheme : themePref;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    localStorage.setItem('sankalp_theme', themePref);
  }, [resolvedTheme, themePref]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('sankalp_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
    localStorage.setItem('sankalp_reduced_motion', String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    localStorage.setItem('sankalp_city', selectedCity.id);
    if (selectedCity.isGps) {
      localStorage.setItem('sankalp_gps_city', JSON.stringify(selectedCity));
    }
  }, [selectedCity]);

  useEffect(() => {
    localStorage.setItem('sankalp_tradition', tradition);
  }, [tradition]);

  useEffect(() => {
    localStorage.setItem('sankalp_reminders', JSON.stringify(reminders));
  }, [reminders]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  };

  const panchang = useMemo(
    () => getPanchangForDate(selectedDate, selectedCity, tradition, lang),
    [selectedDate, selectedCity, tradition, lang]
  );

  const cityOptions = useMemo(
    () => (gpsCity ? [gpsCity, ...CITIES] : CITIES),
    [gpsCity]
  );

  const handleSelectCity = (city) => {
    setGpsError('');
    setIsLoading(true);
    setSelectedCity(city);
    setTimeout(() => setIsLoading(false), 160);
  };

  const handleDetectGps = async () => {
    setGpsError('');
    setGpsLoading(true);
    try {
      const detected = await detectLiveGpsLocation();
      setGpsCity(detected);
      setSelectedCity(detected);
      showToast(`${t.gpsDetectedToast} ${getCityName(detected, lang)} (${detected.lat}°, ${detected.lon}°)`);
    } catch (err) {
      if (err?.message === 'UNSUPPORTED') {
        setGpsError(t.gpsUnsupported);
      } else if (err?.code === 1) {
        setGpsError(t.gpsDenied);
      } else {
        setGpsError(t.gpsFailed);
      }
    } finally {
      setGpsLoading(false);
    }
  };

  const handleToggleTheme = () => {
    setThemePref(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const handleAddReminder = (item) => {
    setReminders((prev) => {
      if (prev.some((r) => r.title === item.title && r.date === item.date)) {
        return prev;
      }
      return [{ ...item, done: false }, ...prev];
    });
    showToast(`${t.toastSaved} ${item.title}`);
  };

  const handleAddQuickReminder = (p) => {
    const iso = `${p.date.getFullYear()}-${String(p.date.getMonth() + 1).padStart(2, '0')}-${String(p.date.getDate()).padStart(2, '0')}`;
    handleAddReminder({
      id: `tithi-${iso}`,
      title: `${p.tithiFull}`,
      date: iso,
      note: `${p.nakshatra} • ${getCityName(selectedCity, lang)}`,
    });
  };

  const handleToggleReminder = (id) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r))
    );
  };

  const handleDeleteReminder = (id) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const selectedYear = selectedDate.getFullYear();

  const handleChangeYear = (targetYear) => {
    const clampedYear = Math.max(2020, Math.min(2035, targetYear));
    setSelectedDate((prev) => {
      const m = prev.getMonth();
      const maxDay = new Date(clampedYear, m + 1, 0).getDate();
      return new Date(clampedYear, m, Math.min(prev.getDate(), maxDay));
    });
  };

  const handleShareSummary = async () => {
    const summary = `${t.brandTitle} (${panchang.shortDate} - ${getCityName(selectedCity, lang)})\n${t.tithi}: ${panchang.tithiFull}\n${t.nakshatra}: ${panchang.nakshatra}\n${t.sunrise}: ${panchang.sunrise} | ${t.sunset}: ${panchang.sunset}\n${t.abhijitMuhurat}: ${panchang.abhijitMuhurat}\n${t.rahuKaal}: ${panchang.rahuKaal}`;
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // Fallback visual feedback
    }
    setShareCopied(true);
    showToast(t.toastCopied);
    setTimeout(() => setShareCopied(false), 2000);
  };

  return (
    <div className={`app-shell ${lang !== 'en' ? 'font-devanagari' : ''}`}>
      <Navigation
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        resolvedTheme={resolvedTheme}
        onToggleTheme={handleToggleTheme}
        selectedCity={selectedCity}
        reminderCount={reminders.filter((r) => !r.done).length}
        lang={lang}
        onChangeLang={setLang}
        activeYear={selectedYear}
        canInstall={Boolean(installPromptEvent) && !isInstalled}
        onInstallApp={handleInstallApp}
        t={t}
      />

      <main className="app-main">
        <div className="view-container">
          {currentTab === 'home' && (
            <Dashboard
              panchang={panchang}
              selectedDate={selectedDate}
              onChangeDate={setSelectedDate}
              onResetToday={() => setSelectedDate(new Date())}
              selectedCity={selectedCity}
              cityOptions={cityOptions}
              onSelectCity={handleSelectCity}
              onDetectGps={handleDetectGps}
              gpsLoading={gpsLoading}
              gpsError={gpsError}
              resolvedTheme={resolvedTheme}
              onToggleTheme={handleToggleTheme}
              isLoading={isLoading}
              onNavigate={setCurrentTab}
              onAddQuickReminder={handleAddQuickReminder}
              onAddReminder={handleAddReminder}
              reminders={reminders}
              onShareSummary={handleShareSummary}
              shareCopied={shareCopied}
              lang={lang}
              onChangeLang={setLang}
              t={t}
            />
          )}

          {currentTab === 'calendar' && (
            <CalendarView
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              selectedCity={selectedCity}
              tradition={tradition}
              onOpenInDashboard={() => setCurrentTab('home')}
              lang={lang}
              t={t}
            />
          )}

          {currentTab === 'muhurat' && (
            <MuhuratView
              panchang={panchang}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              selectedYear={selectedYear}
              onChangeYear={handleChangeYear}
              selectedCity={selectedCity}
              tradition={tradition}
              reminders={reminders}
              onAddReminder={handleAddReminder}
              lang={lang}
              t={t}
            />
          )}

          {currentTab === 'festivals' && (
            <FestivalsView
              selectedYear={selectedYear}
              onChangeYear={handleChangeYear}
              selectedCity={selectedCity}
              reminders={reminders}
              onAddReminder={handleAddReminder}
              lang={lang}
              t={t}
            />
          )}

          {currentTab === 'sankalp' && (
            <SankalpView
              panchang={panchang}
              selectedCity={selectedCity}
              cityOptions={cityOptions}
              onSelectCity={handleSelectCity}
              reminders={reminders}
              onAddReminder={handleAddReminder}
              onToggleReminder={handleToggleReminder}
              onDeleteReminder={handleDeleteReminder}
              lang={lang}
              t={t}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsView
              themePref={themePref}
              onChangeThemePref={setThemePref}
              selectedCity={selectedCity}
              cityOptions={cityOptions}
              onSelectCity={handleSelectCity}
              onDetectGps={handleDetectGps}
              gpsLoading={gpsLoading}
              gpsError={gpsError}
              tradition={tradition}
              onChangeTradition={setTradition}
              reducedMotion={reducedMotion}
              onToggleReducedMotion={() => setReducedMotion((v) => !v)}
              canInstall={Boolean(installPromptEvent) && !isInstalled}
              isInstalled={isInstalled}
              onInstallApp={handleInstallApp}
              lang={lang}
              onChangeLang={setLang}
              t={t}
            />
          )}
        </div>
      </main>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: 94,
            right: 16,
            left: 16,
            maxWidth: 420,
            marginLeft: 'auto',
            zIndex: 60,
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg-canvas)',
            padding: '12px 18px',
            borderRadius: '9999px',
            fontSize: '0.86rem',
            fontWeight: 600,
            textAlign: 'center',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
