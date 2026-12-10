import React from 'react';
import {
  Store,
  HeartHandshake,
  Bike,
  ShieldCheck,
  Home,
  WifiOff,
  Map,
} from 'lucide-react';
import { SharewiseLogo } from './SharewiseLogo';

const ROLES = [
  { id: 'donor', label: 'Donor', Icon: Store },
  { id: 'recipient', label: 'Recipient', Icon: HeartHandshake },
  { id: 'volunteer', label: 'Volunteer', Icon: Bike },
  { id: 'household', label: 'Household', Icon: Home },
  { id: 'admin', label: 'Admin', Icon: ShieldCheck },
];

export function UtilityBar({
  activeRole,
  onSelectRole,
  lang,
  onChangeLang,
  lowData,
  onToggleLowData,
  onGoHome,
  onOpenJourneyMap,
}) {
  return (
    <header className="utility-bar" role="banner">
      <div className="utility-brand">
        <button
          type="button"
          className="utility-logo-btn"
          onClick={onGoHome}
          title="Return to role selection"
        >
          <SharewiseLogo compact />
        </button>
        <span className="utility-badge" title="Sharewise workspace">
          Colombo network
        </span>
      </div>

      <div className="utility-controls">
        <nav className="role-switcher" aria-label="Switch workspace role">
          {ROLES.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`role-pill ${activeRole === id ? 'active' : ''}`}
              onClick={() => onSelectRole(id)}
              aria-pressed={activeRole === id}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="lang-group" role="group" aria-label="Language selector">
          {['EN', 'SI', 'TA'].map((code) => (
            <button
              key={code}
              type="button"
              className={`lang-btn ${lang === code ? 'active' : ''}`}
              onClick={() => onChangeLang(code)}
              aria-pressed={lang === code}
            >
              {code}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`utility-icon-btn ${lowData ? 'active' : ''}`}
          onClick={onToggleLowData}
          aria-pressed={lowData}
          title="Low-data display mode"
        >
          <WifiOff size={14} aria-hidden="true" />
          <span>{lowData ? 'Low-Data ON' : 'Low-Data'}</span>
        </button>

        <button
          type="button"
          className="utility-icon-btn"
          onClick={onOpenJourneyMap}
          title="Open journey map"
        >
          <Map size={14} aria-hidden="true" />
          <span>Journey map</span>
        </button>
      </div>
    </header>
  );
}
