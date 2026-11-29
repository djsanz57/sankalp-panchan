import React from 'react';
import { Home, CalendarDays, BookOpen, Settings } from 'lucide-react';
import './BottomNav.css';

const BottomNav = ({ currentTab, setCurrentTab }) => {
  const tabs = [
    { id: 'home', label: 'Today', icon: Home },
    { id: 'calendar', label: 'Calendar', icon: CalendarDays },
    { id: 'festivals', label: 'Festivals', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-container">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setCurrentTab(tab.id)}
            >
              <div className="icon-wrapper">
                <Icon size={24} className="icon" strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="nav-label">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
