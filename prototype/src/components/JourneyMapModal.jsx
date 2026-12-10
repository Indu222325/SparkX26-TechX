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

const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Share',
    description: 'Donors list surplus food and confirm key details.',
    role: 'donor',
    Icon: HandHeart,
    screens: [
      { id: 'wf02', label: 'Donor dashboard' },
      { id: 'wf03', label: 'Create donation' },
    ],
  },
  {
    number: '02',
    title: 'Verify',
    description: 'Safety rules review food handling and availability.',
    role: 'donor',
    Icon: ShieldCheck,
    screens: [
      { id: 'wf04', label: 'Safety review' },
      { id: 'wf05', label: 'Smart matching' },
    ],
  },
  {
    number: '03',
    title: 'Allocate',
    description: 'Fair capacity-aware allocation opens a request window.',
    role: 'donor',
    Icon: ClipboardCheck,
    screens: [
      { id: 'wf06', label: 'Allocation settings' },
      { id: 'wf07', label: 'Recipient workspace' },
    ],
  },
  {
    number: '04',
    title: 'Receive',
    description: 'Recipients request, review, and confirm delivery.',
    role: 'recipient',
    Icon: HeartHandshake,
    screens: [
      { id: 'wf08', label: 'Request food' },
      { id: 'wf09', label: 'Allocation result' },
      { id: 'wf10', label: 'Delivery method' },
    ],
  },
  {
    number: '05',
    title: 'Deliver',
    description: 'Volunteers collect and verify each handover.',
    role: 'volunteer',
    Icon: Truck,
    screens: [
      { id: 'wf11', label: 'Available missions' },
      { id: 'wf12', label: 'Mission details' },
      { id: 'wf13', label: 'Pickup verification' },
      { id: 'wf14', label: 'Delivery verification' },
    ],
  },
  {
    number: '06',
    title: 'Confirm impact',
    description: 'Verified deliveries become trusted impact records.',
    role: 'donor',
    Icon: BadgeCheck,
    screens: [
      { id: 'wf15', label: 'Impact dashboard' },
      { id: 'wf16a', label: 'Donor rewards' },
      { id: 'wf16b', label: 'Volunteer rewards' },
      { id: 'wf17', label: 'Admin workspace' },
    ],
  },
];

export function JourneyMapModal({ currentScreen, onSelectScreen, onClose }) {
  return (
    <div className="journey-overlay" role="dialog" aria-modal="true" aria-label="Sharewise journey overview">
      <section className="journey-panel">
        <header className="journey-header">
          <div>
            <span className="journey-eyebrow">Product journey</span>
            <h2>From surplus to verified impact</h2>
            <p>Explore the complete Sharewise workflow from donation to delivery.</p>
          </div>
          <button type="button" className="journey-close" onClick={onClose} aria-label="Close journey overview">
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="journey-process" aria-label="Sharewise process">
          {JOURNEY_STEPS.map(({ number, title, description, role, Icon, screens }, index) => (
            <article className="journey-step" key={number}>
              <div className="journey-step-marker" aria-hidden="true">
                <span>{number}</span>
                {index < JOURNEY_STEPS.length - 1 && <i />}
              </div>
              <div className="journey-step-content">
                <div className="journey-step-heading">
                  <span className="journey-step-icon"><Icon size={19} aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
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
                      <span>{screen.label}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <footer className="journey-footer">
          <span><BadgeCheck size={16} aria-hidden="true" /> Every handover is verified before impact is recorded.</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Return to workspace</button>
        </footer>
      </section>
    </div>
  );
}
