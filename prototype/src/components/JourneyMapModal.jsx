import React from 'react';
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  HandHeart,
  HeartHandshake,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const JOURNEY_STEPS = [
  {
    number: '01',
    titleKey: 'jmStep1Title',
    descKey: 'jmStep1Desc',
    role: 'donor',
    Icon: HandHeart,
    screens: [
      { id: 'wf02', labelKey: 'jmDonorDash' },
      { id: 'wf03', labelKey: 'jmCreateDonation' },
    ],
  },
  {
    number: '02',
    titleKey: 'jmStep2Title',
    descKey: 'jmStep2Desc',
    role: 'donor',
    Icon: ShieldCheck,
    screens: [
      { id: 'wf04', labelKey: 'jmSafetyReview' },
      { id: 'wf05', labelKey: 'jmSmartMatching' },
    ],
  },
  {
    number: '03',
    titleKey: 'jmStep3Title',
    descKey: 'jmStep3Desc',
    role: 'donor',
    Icon: ClipboardCheck,
    screens: [
      { id: 'wf06', labelKey: 'jmAllocSettings' },
      { id: 'wf07', labelKey: 'jmRecipientWs' },
    ],
  },
  {
    number: '04',
    titleKey: 'jmStep4Title',
    descKey: 'jmStep4Desc',
    role: 'recipient',
    Icon: HeartHandshake,
    screens: [
      { id: 'wf08', labelKey: 'jmRequestFood' },
      { id: 'wf09', labelKey: 'jmAllocResult' },
      { id: 'wf10', labelKey: 'jmDeliveryMethod' },
    ],
  },
  {
    number: '05',
    titleKey: 'jmStep5Title',
    descKey: 'jmStep5Desc',
    role: 'volunteer',
    Icon: Truck,
    screens: [
      { id: 'wf11', labelKey: 'jmAvailMissions' },
      { id: 'wf12', labelKey: 'jmMissionDetails' },
      { id: 'wf13', labelKey: 'jmPickupVerify' },
      { id: 'wf14', labelKey: 'jmDeliveryVerify' },
    ],
  },
  {
    number: '06',
    titleKey: 'jmStep6Title',
    descKey: 'jmStep6Desc',
    role: 'donor',
    Icon: BadgeCheck,
    screens: [
      { id: 'wf15', labelKey: 'jmImpactDash' },
      { id: 'wf16a', labelKey: 'jmDonorRewards' },
      { id: 'wf16b', labelKey: 'jmVolRewards' },
      { id: 'wf17', labelKey: 'jmAdminWs' },
    ],
  },
];

export function JourneyMapModal({ currentScreen, onSelectScreen, onClose }) {
  const { t } = useLanguage();
  return (
    <div className="journey-overlay" role="dialog" aria-modal="true" aria-label={t('jmTitle')}>
      <section className="journey-panel">
        <header className="journey-header">
          <div>
            <span className="journey-eyebrow">{t('jmEyebrow')}</span>
            <h2>{t('jmTitle')}</h2>
            <p>{t('jmSub')}</p>
          </div>
          <button type="button" className="journey-close" onClick={onClose} aria-label={t('close')}>
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="journey-process" aria-label={t('jmEyebrow')}>
          {JOURNEY_STEPS.map(({ number, titleKey, descKey, role, Icon, screens }, index) => (
            <article className="journey-step" key={number}>
              <div className="journey-step-marker" aria-hidden="true">
                <span>{number}</span>
                {index < JOURNEY_STEPS.length - 1 && <i />}
              </div>
              <div className="journey-step-content">
                <div className="journey-step-heading">
                  <span className="journey-step-icon"><Icon size={19} aria-hidden="true" /></span>
                  <div>
                    <h3>{t(titleKey)}</h3>
                    <p>{t(descKey)}</p>
                  </div>
                </div>
                <div className="journey-links">
                  {screens.map((screen) => (
                    <button
                      key={screen.id}
                      type="button"
                      className={currentScreen === screen.id ? 'active' : ''}
                      onClick={() => {
                        onSelectScreen(screen.id, role);
                        onClose();
                      }}
                    >
                      <span>{t(screen.labelKey)}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <footer className="journey-footer">
          <span><BadgeCheck size={16} aria-hidden="true" /> {t('jmFooterNote')}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>{t('close')}</button>
        </footer>
      </section>
    </div>
  );
}
