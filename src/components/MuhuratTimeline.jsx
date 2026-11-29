import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Clock } from 'lucide-react';

export default function MuhuratTimeline({ panchang, isToday, t, showShubhAshubh = true, subtitle = '' }) {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const now = new Date();
  const currentMins = isToday ? now.getHours() * 60 + now.getMinutes() : -1;

  const activeSlot =
    selectedSlot !== null
      ? panchang.choghadiya[selectedSlot]
      : panchang.choghadiya.find(
          (slot) => currentMins >= slot.startMins && currentMins < slot.endMins
        ) || panchang.choghadiya[3];

  return (
    <section className="card muhurat-card" aria-label={t.muhuratTimeline}>
      <div className="muhurat-header">
        <div>
          <span className="text-caption" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {t.muhuratTimeline}{subtitle ? ` • ${subtitle}` : ''}
          </span>
          <h3 className="text-subtitle" style={{ marginTop: 2 }}>
            {t.dayChoghadiya}
          </h3>
        </div>
        <div className="muhurat-legend" aria-hidden="true">
          <span><span className="legend-dot legend-good" /> {t.auspicious}</span>
          <span><span className="legend-dot legend-neutral" /> {t.travel}</span>
          <span><span className="legend-dot legend-bad" /> {t.caution}</span>
        </div>
      </div>

      <div className="timeline-bar" role="list" aria-label={t.dayChoghadiya}>
        {panchang.choghadiya.map((slot, index) => {
          const isCurrent = currentMins >= slot.startMins && currentMins < slot.endMins;
          const isSelected = activeSlot?.key === slot.key && activeSlot?.range === slot.range;
          return (
            <button
              key={`${slot.key}-${index}`}
              type="button"
              role="listitem"
              onClick={() => setSelectedSlot(index)}
              className={`timeline-segment seg-${slot.quality} ${isSelected ? 'selected' : ''}`}
              aria-label={`${slot.name} (${slot.label}), ${slot.range}`}
              title={`${slot.name}: ${slot.range}`}
            >
              <span className="seg-name">{slot.name}</span>
              {isCurrent && <span className="seg-now-dot" aria-label="Current period" />}
            </button>
          );
        })}
      </div>

      {activeSlot && (
        <div className="slot-detail-box">
          <div className="slot-detail-left">
            <span className={`badge ${
              activeSlot.quality === 'auspicious'
                ? 'badge-success'
                : activeSlot.quality === 'neutral'
                  ? 'badge-indigo'
                  : 'badge-danger'
            }`}>
              {activeSlot.label}
            </span>
            <div>
              <div className="slot-detail-title">{activeSlot.name} {t.choghadiyaWord}</div>
              <div className="text-caption">{activeSlot.desc}</div>
            </div>
          </div>
          <div className="slot-detail-time">
            <Clock size={14} aria-hidden="true" />
            <span>{activeSlot.range}</span>
          </div>
        </div>
      )}

      {/* Shubh vs Ashubh Muhurat Grouped Columns */}
      {showShubhAshubh && (
        <div className="shubh-ashubh-columns" style={{ marginTop: 12 }}>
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
      )}
    </section>
  );
}
