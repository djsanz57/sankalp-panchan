import React, { useState, useMemo } from 'react';
import {
  ScrollText,
  Copy,
  Check,
  BellPlus,
  Trash2,
  CheckCircle2,
  Circle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { CITIES, SANKALP_PURPOSES, buildSankalp, getCityName, getCityRegion } from '../data/panchangEngine';
import { POOJA_MANTRAS } from '../data/poojaMantras';
import './SankalpView.css';

export default function SankalpView({
  panchang,
  selectedCity,
  cityOptions = CITIES,
  onSelectCity,
  reminders,
  onAddReminder,
  onToggleReminder,
  onDeleteReminder,
  lang,
  t,
}) {
  const [name, setName] = useState('Aarav');
  const [gotra, setGotra] = useState('Bharadwaja');
  const [purposeId, setPurposeId] = useState('daily');
  const [scriptLang, setScriptLang] = useState('sanskrit');
  const [copied, setCopied] = useState(false);

  // Pre-Pooja Mantras interactive checklist & script mode
  const [mantraScript, setMantraScript] = useState('both');
  const [doneSteps, setDoneSteps] = useState([]);
  const [copiedMantraId, setCopiedMantraId] = useState('');

  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderDate, setReminderDate] = useState(
    panchang.date.toISOString().slice(0, 10)
  );

  const sankalpText = useMemo(
    () =>
      buildSankalp({
        panchang,
        city: selectedCity,
        name,
        gotra,
        purposeId,
        language: scriptLang,
      }),
    [panchang, selectedCity, name, gotra, purposeId, scriptLang]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sankalpText);
    } catch {
      // Visual confirmation fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyMantra = async (m) => {
    const text =
      mantraScript === 'transliteration'
        ? m.transliteration
        : mantraScript === 'sanskrit'
          ? m.sanskrit
          : `${m.sanskrit}\n\n${m.transliteration}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Visual confirmation fallback
    }
    setCopiedMantraId(m.id);
    setTimeout(() => setCopiedMantraId(''), 1800);
  };

  const toggleMantraStep = (id) => {
    setDoneSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReminderSubmit = (e) => {
    e.preventDefault();
    if (!reminderTitle.trim()) return;
    onAddReminder({
      id: `${Date.now()}`,
      title: reminderTitle.trim(),
      date: reminderDate,
      note: `${panchang.tithiFull} • ${getCityName(selectedCity, lang)}`,
    });
    setReminderTitle('');
  };

  const mantraProgressPct = Math.round((doneSteps.length / POOJA_MANTRAS.length) * 100);

  return (
    <div className="animate-enter">
      <header className="page-header">
        <div>
          <div className="header-eyebrow">
            <span className="eyebrow-chip">{t.sankalpEyebrow}</span>
          </div>
          <h1 className="text-display">{t.sankalpTitle}</h1>
          <p className="text-body">{t.sankalpSubtitle}</p>
        </div>
      </header>

      <div className="sankalp-grid">
        <section className="card sankalp-form-card" aria-label={t.personalDetails}>
          <div className="section-heading">
            <ScrollText size={18} className="text-accent" aria-hidden="true" />
            <h2 className="text-subtitle">{t.personalDetails}</h2>
          </div>

          <div className="form-fields">
            <div className="floating-field">
              <input
                id="sankalp-name"
                type="text"
                className="floating-input"
                placeholder=" "
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label htmlFor="sankalp-name" className="floating-label">
                {t.devoteeName}
              </label>
            </div>

            <div className="floating-field">
              <input
                id="sankalp-gotra"
                type="text"
                className="floating-input"
                placeholder=" "
                value={gotra}
                onChange={(e) => setGotra(e.target.value)}
              />
              <label htmlFor="sankalp-gotra" className="floating-label">
                {t.gotraLabel}
              </label>
            </div>

            <div className="floating-field">
              <select
                id="sankalp-city"
                className="floating-select"
                value={selectedCity.id}
                onChange={(e) => {
                  const found = cityOptions.find((c) => c.id === e.target.value);
                  if (found) onSelectCity(found);
                }}
              >
                {cityOptions.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.isGps ? `GPS: ${getCityName(city, lang)}` : getCityName(city, lang)} ({getCityRegion(city, lang)})
                  </option>
                ))}
              </select>
              <label htmlFor="sankalp-city" className="floating-label">
                {t.locationDesha}
              </label>
            </div>

            <div className="floating-field">
              <select
                id="sankalp-purpose"
                className="floating-select"
                value={purposeId}
                onChange={(e) => setPurposeId(e.target.value)}
              >
                {SANKALP_PURPOSES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label[lang] || p.label.en}
                  </option>
                ))}
              </select>
              <label htmlFor="sankalp-purpose" className="floating-label">
                {t.occasionLabel}
              </label>
            </div>
          </div>

          <div className="segmented-wrap" role="group" aria-label="Sankalp script language">
            {[
              { id: 'sanskrit', label: t.scriptDevanagari },
              { id: 'transliteration', label: t.scriptTranslit },
              { id: 'english', label: t.scriptEnglish },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`segmented-btn ${scriptLang === item.id ? 'active' : ''}`}
                onClick={() => setScriptLang(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <section className="card sankalp-output-card" aria-label={t.liveSankalp}>
          <div className="output-header">
            <div>
              <span className="badge badge-accent">{t.liveSankalp}</span>
              <h2 className="text-subtitle" style={{ marginTop: 8 }}>
                {panchang.shortDate} • {panchang.tithi}
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCopy}
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copied ? t.copiedBtn : t.copyText}</span>
            </button>
          </div>

          <blockquote className={`sankalp-quote ${scriptLang === 'sanskrit' ? 'font-devanagari' : ''}`}>
            {sankalpText}
          </blockquote>

          <div className="sankalp-meta-strip">
            <span><strong>{t.samvatShort}:</strong> {panchang.vikramSamvat}</span>
            <span><strong>{t.masaLabel}:</strong> {panchang.masa}</span>
            <span><strong>{t.nakshatra}:</strong> {panchang.nakshatra}</span>
          </div>
        </section>
      </div>

      {/* Essential Pre-Pooja & Shuddhikaran Mantras Section */}
      <section className="card mantras-section" aria-label={t.poojaMantrasTitle}>
        <div className="mantras-header">
          <div>
            <div className="section-heading" style={{ marginBottom: 4 }}>
              <Sparkles size={18} className="text-accent" aria-hidden="true" />
              <span className="text-caption" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t.poojaMantrasEyebrow}
              </span>
            </div>
            <h2 className="text-title">{t.poojaMantrasTitle}</h2>
            <p className="text-body" style={{ marginTop: 4 }}>{t.poojaMantrasSubtitle}</p>
          </div>

          <div className="mantras-controls">
            <div className="segmented-wrap mantra-script-toggle" role="group" aria-label="Mantra script">
              {[
                { id: 'both', label: t.bothScripts },
                { id: 'sanskrit', label: t.scriptDevanagari },
                { id: 'transliteration', label: t.scriptTranslit },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`segmented-btn ${mantraScript === opt.id ? 'active' : ''}`}
                  onClick={() => setMantraScript(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pooja Sequence Progress */}
        <div className="mantra-progress-bar-row">
          <div className="mantra-progress-info">
            <span className="badge badge-indigo">
              {doneSteps.length} / {POOJA_MANTRAS.length} {t.stepsCompleted}
            </span>
            {doneSteps.length > 0 && (
              <button
                type="button"
                className="btn btn-ghost"
                style={{ minHeight: 34, padding: '0 10px', fontSize: '0.8rem' }}
                onClick={() => setDoneSteps([])}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>{t.resetSteps}</span>
              </button>
            )}
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={mantraProgressPct} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill progress-accent" style={{ width: `${mantraProgressPct}%` }} />
          </div>
        </div>

        <div className="mantras-grid">
          {POOJA_MANTRAS.map((m) => {
            const isDone = doneSteps.includes(m.id);
            const isMantraCopied = copiedMantraId === m.id;
            return (
              <article key={m.id} className={`mantra-card ${isDone ? 'is-done' : ''}`}>
                <div className="mantra-card-top">
                  <div className="mantra-title-wrap">
                    <button
                      type="button"
                      className="mantra-step-btn"
                      onClick={() => toggleMantraStep(m.id)}
                      aria-label={`${t.markStepDone}: ${m.title[lang] || m.title.en}`}
                      aria-pressed={isDone}
                    >
                      {isDone ? (
                        <CheckCircle2 size={20} className="check-done" />
                      ) : (
                        <span className="step-num-circle">{m.step}</span>
                      )}
                    </button>
                    <div>
                      <span className="badge badge-accent" style={{ marginBottom: 4 }}>
                        {m.badge[lang] || m.badge.en}
                      </span>
                      <h3 className="mantra-title">{m.title[lang] || m.title.en}</h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary mantra-copy-btn"
                    onClick={() => handleCopyMantra(m)}
                  >
                    {isMantraCopied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    <span>{isMantraCopied ? t.copiedBtn : t.copyMantra}</span>
                  </button>
                </div>

                <p className="mantra-instruction">{m.instruction[lang] || m.instruction.en}</p>

                <div className="mantra-verse-box">
                  {(mantraScript === 'both' || mantraScript === 'sanskrit') && (
                    <pre className="mantra-sanskrit font-devanagari">{m.sanskrit}</pre>
                  )}
                  {(mantraScript === 'both' || mantraScript === 'transliteration') && (
                    <pre className="mantra-translit">{m.transliteration}</pre>
                  )}
                </div>

                <p className="mantra-meaning">
                  <strong>{t.meaningLabel}:</strong> {m.meaning[lang] || m.meaning.en}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="card" style={{ marginTop: 'var(--space-5)' }} aria-label={t.remindersTitle}>
        <div className="section-heading" style={{ marginBottom: 16 }}>
          <BellPlus size={18} className="text-accent" aria-hidden="true" />
          <h2 className="text-subtitle">{t.remindersTitle}</h2>
        </div>

        <form className="reminder-form" onSubmit={handleReminderSubmit}>
          <div className="floating-field">
            <input
              id="reminder-title"
              type="text"
              className="floating-input"
              placeholder=" "
              value={reminderTitle}
              onChange={(e) => setReminderTitle(e.target.value)}
            />
            <label htmlFor="reminder-title" className="floating-label">
              {t.addReminderPlaceholder}
            </label>
          </div>

          <div className="floating-field reminder-date-field">
            <input
              id="reminder-date"
              type="date"
              className="floating-input"
              placeholder=" "
              value={reminderDate}
              onChange={(e) => setReminderDate(e.target.value)}
            />
            <label htmlFor="reminder-date" className="floating-label">
              {t.dateLabel}
            </label>
          </div>

          <button type="submit" className="btn btn-primary reminder-submit-btn">
            <BellPlus size={17} aria-hidden="true" />
            <span>{t.addReminderBtn}</span>
          </button>
        </form>

        <div className="reminder-list">
          {reminders.length === 0 ? (
            <p className="text-body" style={{ padding: '12px 0' }}>
              {t.noReminders}
            </p>
          ) : (
            reminders.map((item) => (
              <div key={item.id} className={`reminder-row ${item.done ? 'done' : ''}`}>
                <button
                  type="button"
                  className="reminder-toggle"
                  onClick={() => onToggleReminder(item.id)}
                  aria-label={item.title}
                >
                  {item.done ? (
                    <CheckCircle2 size={20} className="check-done" />
                  ) : (
                    <Circle size={20} className="check-idle" />
                  )}
                  <div className="reminder-copy">
                    <div className="reminder-name">{item.title}</div>
                    <div className="text-caption">{item.date} {item.note ? `• ${item.note}` : ''}</div>
                  </div>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onDeleteReminder(item.id)}
                  aria-label={`Delete ${item.title}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
