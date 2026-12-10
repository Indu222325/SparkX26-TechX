import React, { useState, useRef, useEffect } from 'react';
import {
  Store,
  HeartHandshake,
  Bike,
  ShieldCheck,
  Home,
  WifiOff,
  Map,
  ChevronDown,
  Check,
} from 'lucide-react';
import { SharewiseLogo } from './SharewiseLogo';
import { useLanguage } from '../context/LanguageContext';

const ROLE_DEFS = [
  { id: 'donor', Icon: Store },
  { id: 'recipient', Icon: HeartHandshake },
  { id: 'volunteer', Icon: Bike },
  { id: 'household', Icon: Home },
  { id: 'admin', Icon: ShieldCheck },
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
  const { t } = useLanguage();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  const ROLES = ROLE_DEFS.map(({ id, Icon }) => ({
    id,
    Icon,
    label: t(`role_${id}`),
    description: t(`role_${id}_desc`),
  }));

  const currentRole = ROLES.find((r) => r.id === activeRole) || ROLES[0];
  const CurrentRoleIcon = currentRole.Icon;

  useEffect(() => {
    if (!roleMenuOpen) return;

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setRoleMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setRoleMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [roleMenuOpen]);

  const handleChooseRole = (roleId) => {
    onSelectRole(roleId);
    setRoleMenuOpen(false);
    triggerRef.current?.focus();
  };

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
          {t('networkBadge')}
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

        <div className="mobile-role-dropdown" ref={dropdownRef}>
          <button
            ref={triggerRef}
            type="button"
            className={`mobile-role-trigger ${roleMenuOpen ? 'open' : ''}`}
            onClick={() => setRoleMenuOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={roleMenuOpen}
            aria-label={`Switch role (current: ${currentRole.label})`}
          >
            <CurrentRoleIcon size={15} aria-hidden="true" />
            <span className="mobile-role-trigger-label">{currentRole.label}</span>
            <ChevronDown size={14} className="mobile-role-chevron" aria-hidden="true" />
          </button>

          {roleMenuOpen && (
            <div className="mobile-role-menu" role="menu" aria-label="Workspace roles">
              <div className="mobile-role-menu-header">{t('switchWorkspace')}</div>
              {ROLES.map(({ id, label, description, Icon }) => {
                const isSelected = activeRole === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    className={`mobile-role-option ${isSelected ? 'active' : ''}`}
                    onClick={() => handleChooseRole(id)}
                  >
                    <span className="mobile-role-option-icon">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="mobile-role-option-text">
                      <strong>{label}</strong>
                      <small>{description}</small>
                    </span>
                    {isSelected && <Check size={15} className="mobile-role-check" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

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
          title={t('lowDataShort')}
        >
          <WifiOff size={14} aria-hidden="true" />
          <span>{lowData ? t('lowDataOn') : t('lowDataShort')}</span>
        </button>

        <button
          type="button"
          className="utility-icon-btn"
          onClick={onOpenJourneyMap}
          title={t('journeyMap')}
        >
          <Map size={14} aria-hidden="true" />
          <span>{t('journeyMap')}</span>
        </button>
      </div>
    </header>
  );
}
