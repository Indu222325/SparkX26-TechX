import React, { useState } from 'react';
import {
  Award,
  Download,
  Share2,
  ShieldAlert,
  CheckCircle2,
  FileText,
  X,
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { IMPACT_DONATION_D204 } from '../data/mockData';

export function ImpactDashboardScreen({ verifiedDeliveryBonus = 0 }) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState('D-204');
  const [reportPreview, setReportPreview] = useState(false);

  const d = IMPACT_DONATION_D204;
  const verifiedTotal = d.verifiedDelivered + verifiedDeliveryBonus;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
            {t('impactWsBadge')}
          </span>
          <h1 className="page-title">{t('impactTitle')}</h1>
          <p className="page-subtitle">
            {t('impactSub')}
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setReportPreview(true)}>
          <Download size={17} aria-hidden="true" />
          <span>{t('downloadImpactReport')}</span>
        </button>
      </div>

      {/* Five different numbers */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <strong style={{ fontSize: '1.05rem' }}>Donation #{d.id} · {d.title} (EXAMPLE)</strong>
          <span className="badge badge-neutral">{t('csrAuditReady')}</span>
        </div>

        <div className="grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}>
          <div className="card-muted">
            <div className="num" style={{ fontSize: '1.4rem', fontWeight: 800 }}>{d.listed}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('listedNotImpact')}</div>
          </div>
          <div className="card-muted">
            <div className="num" style={{ fontSize: '1.4rem', fontWeight: 800 }}>{d.allocated}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('allocatedNotImpact')}</div>
          </div>
          <div className="card-muted">
            <div className="num" style={{ fontSize: '1.4rem', fontWeight: 800 }}>{d.collected}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('collectedNotYet')}</div>
          </div>
          <div
            className="card-muted"
            style={{ background: 'var(--status-accept-bg)', borderColor: 'var(--status-accept-border)' }}
          >
            <div className="num" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--status-accept-text)' }}>
              {verifiedTotal}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--status-accept-text)', fontWeight: 700 }}>
              {t('verifiedDelivered')}
            </div>
          </div>
          <div
            className="card-muted"
            style={{ background: 'var(--status-restrict-bg)', borderColor: 'var(--status-restrict-border)' }}
          >
            <div className="num" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--status-restrict-text)' }}>
              ~{verifiedTotal}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--status-restrict-text)', fontWeight: 700 }}>
              {t('estMealsLabel')}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{t('whereItWent')}</h2>
          {d.recipients.map((r) => (
            <div
              key={r.name}
              className="card-muted"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span>
                <strong>{r.name}</strong> · <span className="num">{r.qty}</span> packs
              </span>
              <StatusBadge status={r.status} />
            </div>
          ))}
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Only verified deliveries count. Community Kitchen C joins the total once recipient confirms PIN.
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{t('donationHistory')}</h2>
          {[
            { id: 'D-204', label: 'D-204 · Frozen steak (200 packs)' },
            { id: 'D-118', label: 'D-118 · Chilled yoghurt (120 cups)' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className="card-muted"
              style={{
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderColor: selectedId === item.id ? 'var(--brand-forest)' : 'var(--border-color)',
                borderWidth: selectedId === item.id ? 2 : 1,
              }}
            >
              <strong>{item.label}</strong>
              <span>›</span>
            </button>
          ))}
        </div>
      </div>

      {reportPreview && (
        <div className="card" role="dialog" aria-label="Impact report preview" style={{ borderWidth: 2, borderColor: 'var(--brand-forest)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileText size={18} aria-hidden="true" />
              <span>Exportable CSR Impact Report (Example)</span>
            </strong>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setReportPreview(false)}>
              <X size={15} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
          <pre
            style={{
              margin: 0,
              padding: 12,
              background: '#F4F1E7',
              borderRadius: 8,
              fontSize: '0.82rem',
              overflowX: 'auto',
            }}
          >
{`Sharewise Verified Impact Record
Donation ID: #D-204 (Frozen steak)
Listed: 200 | Allocated: 200 | Collected: 200 | Verified Delivered: ${verifiedTotal}
Estimated Meals (1:1 illustrative): ~${verifiedTotal}
Audit Trail: Two-stage PIN/QR verified · No recipient personal data included.`}
          </pre>
        </div>
      )}
    </div>
  );
}

export function GamificationScreen({ mode = 'donor', bonusPts = 0 }) {
  const { t } = useLanguage();
  const [view, setView] = useState(mode === 'volunteer' ? 'volunteer' : 'donor');
  const [showShareCard, setShowShareCard] = useState(false);

  const isDonor = view === 'donor';
  const points = isDonor ? 1240 : 620 + bonusPts;

  const donorBadges = [
    { name: 'First Rescue', status: 'Earned' },
    { name: 'Consistent Donor', status: 'Earned' },
    { name: 'Food Safety Champion', status: 'In progress' },
  ];

  const volunteerBadges = [
    { name: 'First Rescue', status: 'Earned' },
    { name: '10 Verified Missions', status: 'In progress' },
    { name: 'Community Hero', status: 'In progress' },
  ];

  const donorBoard = [
    { rank: 1, name: 'Metro Bakery', pts: '2,010' },
    { rank: 2, name: 'Fresh Mart (you)', pts: '1,240', me: true },
    { rank: 3, name: 'Green Hotel', pts: '990' },
    { rank: 4, name: 'Ocean Eatery', pts: '870' },
  ];

  const volunteerBoard = [
    { rank: 1, name: 'Nuwan K.', pts: '910' },
    { rank: 2, name: 'Kasun (you)', pts: String(620 + bonusPts), me: true },
    { rank: 3, name: 'Dilini R.', pts: '580' },
    { rank: 4, name: 'Sam T.', pts: '410' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
            {t('rewards')} · {isDonor ? t('role_donor') : t('role_volunteer')}
          </span>
          <h1 className="page-title">{isDonor ? t('rewardsTitleDonor') : t('rewardsTitleVol')}</h1>
          <p className="page-subtitle">
            {isDonor
              ? 'No raw-kilogram ranking · Recipients are never ranked or shown.'
              : 'Speed is never rewarded · Capped distance points avoid pointless travel.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${isDonor ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setView('donor')}
          >
            Donor view
          </button>
          <button
            type="button"
            className={`btn btn-sm ${!isDonor ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setView('volunteer')}
          >
            Volunteer view
          </button>
        </div>
      </div>

      <div className="grid-2">
        <div className="card-forest" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: '0.85rem', color: '#C9F0B8', fontWeight: 700 }}>
            {isDonor ? 'Donor points (verified only)' : 'Volunteer points (verified only)'}
          </span>
          <div className="num" style={{ fontSize: '2.4rem', fontWeight: 800 }}>
            {points.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.85)' }}>
            {isDonor ? 'Safe donations: 9/10' : 'Verified missions: 7/10'}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontWeight: 800 }}>Badges & progress</div>
          <div className="grid-3">
            {(isDonor ? donorBadges : volunteerBadges).map((b) => (
              <div
                key={b.name}
                className="card-muted"
                style={{
                  textAlign: 'center',
                  background: b.status === 'Earned' ? 'var(--status-accept-bg)' : 'var(--bg-surface-muted)',
                  borderColor: b.status === 'Earned' ? 'var(--status-accept-border)' : 'var(--border-color)',
                }}
              >
                <Award
                  size={20}
                  color={b.status === 'Earned' ? '#115133' : '#66756D'}
                  style={{ marginBottom: 4 }}
                  aria-hidden="true"
                />
                <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{b.name}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{b.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>
          {isDonor ? 'Donor leaderboard' : 'Volunteer leaderboard'}
        </h2>
        {(isDonor ? donorBoard : volunteerBoard).map((row) => (
          <div
            key={row.rank}
            className="card-muted"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: row.me ? '#E5EFE9' : 'var(--bg-surface-muted)',
              borderColor: row.me ? 'var(--brand-forest)' : 'var(--border-color)',
              fontWeight: row.me ? 800 : 600,
            }}
          >
            <span>{row.rank}. {row.name}</span>
            <span className="num">{row.pts}</span>
          </div>
        ))}
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Recipients are never ranked or shown. Volunteers appear with abbreviated names.
        </div>
      </div>

      <button type="button" className="btn btn-secondary" onClick={() => setShowShareCard(!showShareCard)}>
        <Share2 size={17} aria-hidden="true" />
        <span>Share achievement card (optional)</span>
      </button>

      {showShareCard && (
        <div className="card-forest" style={{ maxWidth: 460 }}>
          <div style={{ fontSize: '0.75rem', letterSpacing: '0.08em', color: '#C9F0B8', fontWeight: 700 }}>
            SHAREWISE VERIFIED MILESTONE
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, margin: '6px 0' }}>
            {isDonor ? 'Fresh Mart · Consistent Donor' : 'Kasun · Verified Food Rescuer'}
          </div>
          <div style={{ fontSize: '0.85rem', opacity: 0.85 }}>
            Verified safe food redistribution · Colombo MC · No recipient details included.
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminModerationScreen({ queues, onVerifyOrg, onTriggerRecall }) {
  const { t } = useLanguage();
  const [recalled, setRecalled] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
            {t('adminWsBadge')}
          </span>
          <h1 className="page-title">{t('adminTitle')}</h1>
          <p className="page-subtitle">
            {t('adminSub')}
          </p>
        </div>
      </div>

      {/* 6 Queue Metric Cards */}
      <div className="grid-3">
        <div className="card">
          <div className="num" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
            {queues.orgsToVerify.filter((o) => o.status === 'PENDING').length}
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Organisations to verify</div>
        </div>
        <div className="card">
          <div className="num" style={{ fontSize: '1.6rem', fontWeight: 800 }}>{queues.safetyReviews.length}</div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Food-safety reviews</div>
        </div>
        <div className="card">
          <div className="num" style={{ fontSize: '1.6rem', fontWeight: 800 }}>9</div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Active donations</div>
        </div>
        <div className="card">
          <div className="num" style={{ fontSize: '1.6rem', fontWeight: 800 }}>1</div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Allocation dispute</div>
        </div>
        <div className="card">
          <div className="num" style={{ fontSize: '1.6rem', fontWeight: 800 }}>2</div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Delayed missions</div>
        </div>
        <div className="card">
          <div className="num" style={{ fontSize: '1.6rem', fontWeight: 800 }}>1</div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Incident report</div>
        </div>
      </div>

      {/* Recall control */}
      <div
        className="card"
        style={{
          background: 'var(--status-reject-bg)',
          borderColor: 'var(--status-reject-border)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--status-reject-text)' }}>
            <ShieldAlert size={18} aria-hidden="true" />
            <span>Recall control (Staff only)</span>
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--status-reject-text)' }}>
            {recalled
              ? 'Recall triggered on D-117: holders notified and action logged.'
              : 'Pause a donation, notify holders, and record action in audit log.'}
          </div>
        </div>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          disabled={recalled}
          onClick={() => {
            setRecalled(true);
            onTriggerRecall();
          }}
        >
          {recalled ? 'Recall Active (Logged)' : 'Trigger Recall Drill'}
        </button>
      </div>

      <div className="grid-2">
        {/* Verification queue */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>Organisation verification queue</h2>
          {queues.orgsToVerify.map((org) => (
            <div
              key={org.id}
              className="card-muted"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}
            >
              <div>
                <strong>{org.name}</strong>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {org.rep} · {org.doc}
                </div>
              </div>
              {org.status === 'PENDING' ? (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onVerifyOrg(org.id)}>
                  Approve
                </button>
              ) : (
                <StatusBadge status="VERIFIED" />
              )}
            </div>
          ))}
        </div>

        {/* Audit history */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>Audit history</h2>
          {queues.auditLog.map((entry, idx) => (
            <div
              key={idx}
              className="card-muted"
              style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem' }}
            >
              <span>
                <strong className="num">{entry.time}</strong> · {entry.event}
              </span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>{entry.actor}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
