import React, { useState } from 'react';
import {
  Store,
  Bike,
  HeartHandshake,
  Home,
  ShieldCheck,
  Lock,
  Upload,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { TRANSLATIONS } from '../data/mockData';

export function RoleSelectionScreen({ lang, onChangeLang, onSelectRole, onOpenOrgVerify }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const roleCards = [
    {
      id: 'donor',
      title: t.donorRole,
      desc: t.donorDesc,
      persona: 'Nadeesha · Fresh Mart (Supermarket)',
      Icon: Store,
      color: '#113B2B',
      bg: '#E5EFE9',
    },
    {
      id: 'volunteer',
      title: t.volunteerRole,
      desc: t.volunteerDesc,
      persona: 'Kasun · Community Driver (Motorbike)',
      Icon: Bike,
      color: '#B45309',
      bg: '#FEF3C7',
    },
    {
      id: 'recipient',
      title: t.orgRole,
      desc: t.orgDesc,
      persona: 'Shalini · Hope Shelter (40 residents)',
      Icon: HeartHandshake,
      color: '#115133',
      bg: '#E3F3EA',
    },
    {
      id: 'household',
      title: t.householdRole,
      desc: t.householdDesc,
      persona: 'Lighter profile · Family of 4 (capped)',
      Icon: Home,
      color: '#1E4287',
      bg: '#E9F0FB',
    },
  ];

  return (
    <div className="role-selection">
      <section className="role-selection-hero">
        <div>
          <span className="badge badge-neutral">Community food redistribution</span>
          <h1 className="page-title">{t.welcomeTitle}</h1>
          <p className="page-subtitle">{t.welcomeSub}</p>
        </div>
        <div className="role-selection-stat" aria-label="Network status">
          <span className="status-dot" />
          <span><strong>Network active</strong><small>Colombo Metropolitan Area</small></span>
        </div>
      </section>

      <section className="role-selection-section" aria-labelledby="workspace-heading">
        <div className="section-heading">
          <div>
            <span>Get started</span>
            <h2 id="workspace-heading">Choose your workspace</h2>
          </div>
          <p>Each workspace is tailored to your role in the food-sharing journey.</p>
        </div>

        <div className="role-card-grid">
          {roleCards.map(({ id, title, desc, persona, Icon, color, bg }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectRole(id)}
              className="role-card"
            >
              <div className="role-card-top">
                <span className="role-card-icon" style={{ background: bg, color }}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <ArrowRight size={18} color="var(--text-muted)" aria-hidden="true" />
              </div>
              <strong>{title}</strong>
              <span className="role-card-description">{desc}</span>
              <span className="role-card-persona">{persona}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="role-selection-footer">
        <div className="privacy-summary">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 280px' }}>
            <Lock size={18} color="var(--brand-forest)" aria-hidden="true" />
            <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {t.privacyNote}{' '}
              <button
                type="button"
                onClick={() => setShowPrivacyModal(!showPrivacyModal)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--brand-forest)',
                  fontWeight: 700,
                  textDecoration: 'underline',
                }}
              >
                Privacy information
              </button>
            </span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenOrgVerify}>
            Organisation verification
          </button>
        </div>

        {showPrivacyModal && (
          <div
            className="card"
            role="region"
            aria-label="Privacy details"
            style={{ background: '#F4F8F5', borderColor: '#86C9A2', marginBottom: 16 }}
          >
            <div style={{ fontWeight: 700, marginBottom: 4 }}>Privacy by Design</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <li>Shelters share only aggregate counts (people served, meal schedule, fridge/freezer capacity).</li>
              <li>No children’s names, resident identities, or photographs are ever collected.</li>
              <li>Exact delivery addresses stay hidden from volunteers until a mission is accepted.</li>
            </ul>
          </div>
        )}

        <div className="role-selection-actions">
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: '1 1 200px' }}
            onClick={() => onSelectRole('donor')}
          >
            Continue as Donor
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ flex: '1 1 200px' }}
            onClick={() => onSelectRole('admin')}
          >
            <ShieldCheck size={17} aria-hidden="true" />
            <span>Open Admin workspace</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export function OrgVerificationScreen({ onBack, onComplete }) {
  const [uploaded, setUploaded] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 10 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Back to Role Selection</span>
          </button>
          <h1 className="page-title">Register organisation</h1>
          <p className="page-subtitle">Shelters & welfare centres · Step 3 of 4</p>
        </div>
        <StatusBadge status={submitted ? 'PENDING' : 'REVIEW'} label={submitted ? 'PENDING REVIEW' : 'STEP 3 OF 4'} />
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="field-group">
          <label className="field-label" htmlFor="org-name">
            Organisation name
          </label>
          <input id="org-name" className="input" defaultValue="Hope Shelter" />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="org-rep">
            Authorised representative
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input id="org-rep" className="input" defaultValue="Shalini P. · phone verified ✓" readOnly />
            <StatusBadge status="ACCEPT" label="OTP Verified" />
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">Registration / authorisation document</span>
          <button
            type="button"
            onClick={() => setUploaded(!uploaded)}
            className="card-muted"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderStyle: 'dashed',
              borderWidth: 2,
              textAlign: 'left',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Upload size={18} color="var(--brand-forest)" aria-hidden="true" />
              <span>
                <strong style={{ display: 'block' }}>
                  {uploaded ? 'Social_Services_Reg_SS402.pdf (Attached)' : '+ Upload (PDF or photo)'}
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Seen only by verification staff — never public
                </span>
              </span>
            </span>
            {uploaded && <CheckCircle2 size={18} color="var(--status-accept-text)" aria-hidden="true" />}
          </button>
        </div>

        <div className="card-muted">
          <div style={{ fontWeight: 700, marginBottom: 4 }}>Next: capacity profile (Aggregates only)</div>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            People served (40), broad age groups, aggregated dietary needs, fridge/freezer space (60 cups), meal
            schedule. <strong>No names or photos of residents.</strong>
          </p>
        </div>

        <div
          className="card"
          style={{
            background: submitted ? 'var(--status-accept-bg)' : 'var(--status-restrict-bg)',
            borderColor: submitted ? 'var(--status-accept-border)' : 'var(--status-restrict-border)',
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: 2 }}>
            {submitted ? 'Submitted — PENDING REVIEW' : 'Status after submit'}
          </div>
          <div style={{ fontSize: '0.86rem' }}>
            {submitted
              ? 'Verification staff have received your document. You can browse available donations; requests unlock once verified.'
              : 'PENDING REVIEW. You can browse; requests unlock when verified.'}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: '1 1 200px' }}
            onClick={() => setSubmitted(true)}
          >
            {submitted ? 'Submitted for verification ✓' : 'Submit for verification'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ flex: '1 1 200px' }}
            onClick={onComplete}
          >
            Preview recipient workspace
          </button>
        </div>
      </div>
    </div>
  );
}
