import React from 'react';

export default function SkeletonDashboard() {
  return (
    <div className="animate-enter" aria-busy="true" aria-label="Loading Panchang details">
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="skeleton" style={{ width: 120, height: 24, marginBottom: 14 }} />
        <div className="skeleton" style={{ width: '65%', height: 32, marginBottom: 10 }} />
        <div className="skeleton" style={{ width: '45%', height: 18, marginBottom: 18 }} />
        <div className="skeleton" style={{ width: '100%', height: 10, borderRadius: 999 }} />
      </div>
      <div className="grid-responsive-2">
        <div className="card">
          <div className="skeleton" style={{ width: 140, height: 22, marginBottom: 16 }} />
          <div className="skeleton" style={{ width: '100%', height: 110 }} />
        </div>
        <div className="card">
          <div className="skeleton" style={{ width: 160, height: 22, marginBottom: 16 }} />
          <div className="skeleton" style={{ width: '100%', height: 110 }} />
        </div>
      </div>
    </div>
  );
}
