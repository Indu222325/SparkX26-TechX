import React, { useState } from 'react';
import {
  Plus,
  Camera,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Clock,
  Sliders,
  ChevronLeft,
  ArrowRight,
  Info,
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { evaluateDonationSafety, recommendAllocationMode } from '../utils/safetyEngine';
import { DYNAMIC_RADIUS_DESTINATIONS } from '../data/mockData';

export function DonorDashboardScreen({ donation, allocationOpen, onNavigate, onCreateNew }) {
  const { t } = useLanguage();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
            {t('donorWsBadge')}
          </span>
          <h1 className="page-title">{t('donorGreeting')}</h1>
          <p className="page-subtitle">{t('donorSub')}</p>
        </div>
        <button type="button" className="btn btn-primary mobile-primary-action" onClick={onCreateNew}>
          <Plus size={18} aria-hidden="true" />
          <span>{t('createDonation')}</span>
        </button>
      </div>

      {/* Notification banner */}
      <div
        className="card"
        style={{
          background: '#FEF9EC',
          borderColor: '#F0B865',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '12px 16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            aria-hidden="true"
            style={{ width: 10, height: 10, borderRadius: '50%', background: '#D97706', flexShrink: 0 }}
          />
          <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>
            {t('donorNotifText', { id: donation.id })}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onNavigate('wf05')}
        >
          {t('viewMatchingReq')}
        </button>
      </div>

      <div className="grid-2">
        {/* Active donations */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{t('activeDonations')}</h2>
            <StatusBadge status="ALLOCATION OPEN" />
          </div>
          <div className="card-muted">
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>
              #{donation.id} · {donation.itemName} · {donation.quantity} {donation.unit}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              {donation.dateType} · {donation.dateLabel} · {allocationOpen ? t('reqWindowOpen') : t('readyForSafety')}
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('wf04')}>
              {t('jmSafetyReview')}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('wf05')}>
              {t('jmSmartMatching')}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('wf06')}>
              {t('jmAllocSettings')}
            </button>
          </div>
        </div>

        {/* Pending pickups */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{t('pendingPickups')}</h2>
            <StatusBadge status="DELIVERY ASSIGNED" />
          </div>
          <div className="card-muted">
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>Mission #0231 · 16:00</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Volunteer: Kasun (Cool bag ✓) · Pickup PIN: <strong className="num">4 7 2 1 5</strong>
            </div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('wf13')}>
            {t('openPickupHandover')}
          </button>
        </div>
      </div>

      {/* Completed & Verified Impact Summary */}
      <div className="grid-2">
        <div className="card">
          <h2 style={{ margin: '0 0 8px', fontSize: '1.05rem', fontWeight: 800 }}>{t('completedTitle')}</h2>
          <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
            {t('completedSummary')}
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{t('verifiedImpactTitle')}</h2>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('wf15')}>
              {t('fullImpact')}
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="card-muted">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{t('listed')}</div>
              <div className="num" style={{ fontSize: '1.4rem', fontWeight: 800 }}>1,480</div>
            </div>
            <div
              className="card-muted"
              style={{ background: 'var(--status-accept-bg)', borderColor: 'var(--status-accept-border)' }}
            >
              <div style={{ fontSize: '0.8rem', color: 'var(--status-accept-text)', fontWeight: 700 }}>
                {t('verifiedDelivered')}
              </div>
              <div className="num" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--status-accept-text)' }}>
                1,120
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CreateDonationScreen({ donation, onUpdateDonation, onBack, onContinue }) {
  const { t } = useLanguage();
  const [scanned, setScanned] = useState(donation.aiPrefilled);

  const handleScan = () => {
    setScanned(true);
    onUpdateDonation({
      ...donation,
      itemName: 'Chilled yoghurt cups',
      category: 'Chilled dairy',
      quantity: 120,
      unit: 'cups',
      dateType: 'USE-BY',
      dateLabel: 'Tomorrow 10:00',
      hoursRemaining: 20,
      storage: 'Keep refrigerated',
      condition: 'Sealed, intact',
      batchNumber: 'B-2049',
      aiPrefilled: true,
      aiConfidence: 92,
    });
  };

  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>{t('backToDonorDash')}</span>
          </button>
          <h1 className="page-title">{t('createDonationTitle')}</h1>
          <p className="page-subtitle">{t('createDonationSub')}</p>
        </div>
        <span className="badge badge-neutral">{t('targetUnder2Min')}</span>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* AI Label Scan Box */}
        <div
          className="card-muted"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            background: '#EEF6F0',
            borderColor: '#86C9A2',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={20} color="#115133" aria-hidden="true" />
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{t('scanLabelTitle')}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {t('scanLabelSub')}
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleScan}>
            <Camera size={16} aria-hidden="true" />
            <span>{scanned ? t('rescanLabel') : t('scanBtn')}</span>
          </button>
        </div>

        {scanned && (
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#115133', display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>{t('aiReadNotice', { pct: donation.aiConfidence })}</span>
          </div>
        )}

        <div className="grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="item-name">
              <span>{t('itemNameLabel')}</span>
              {scanned && <span className="ai-confidence-tag">AI 92%</span>}
            </label>
            <input
              id="item-name"
              className={`input ${scanned ? 'ai-prefilled' : ''}`}
              value={donation.itemName}
              onChange={(e) => onUpdateDonation({ ...donation, itemName: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="category">
              <span>{t('categoryLabel')}</span>
            </label>
            <select
              id="category"
              className="select"
              value={donation.category}
              onChange={(e) => onUpdateDonation({ ...donation, category: e.target.value })}
            >
              <option value="Chilled dairy">Chilled dairy</option>
              <option value="Bakery items">Bakery items</option>
              <option value="Frozen meat">Frozen meat</option>
              <option value="Fresh produce">Fresh produce</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="qty">
              <span>{t('quantityLabel', { unit: donation.unit })}</span>
              {scanned && <span className="ai-confidence-tag">AI 92%</span>}
            </label>
            <input
              id="qty"
              type="number"
              min="1"
              className={`input num ${scanned ? 'ai-prefilled' : ''}`}
              value={donation.quantity}
              onChange={(e) => onUpdateDonation({ ...donation, quantity: Math.max(1, Number(e.target.value) || 1) })}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="batch">
              <span>{t('batchLabel')}</span>
            </label>
            <input
              id="batch"
              className="input"
              placeholder={t('batchPlaceholder')}
              value={donation.batchNumber}
              onChange={(e) => onUpdateDonation({ ...donation, batchNumber: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="date-type">
              <span>{t('dateTypeLabel')}</span>
              {scanned && <span className="ai-confidence-tag">USE-BY ≠ BEST-BEFORE</span>}
            </label>
            <select
              id="date-type"
              className={`select ${scanned ? 'ai-prefilled' : ''}`}
              value={donation.dateType}
              onChange={(e) => onUpdateDonation({ ...donation, dateType: e.target.value })}
            >
              <option value="USE-BY">USE-BY (Safety deadline)</option>
              <option value="BEST-BEFORE">BEST-BEFORE (Quality guide)</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="hours-left">
              <span>{t('usableHoursLabel')}</span>
            </label>
            <input
              id="hours-left"
              type="number"
              min="0"
              max="120"
              className="input num"
              value={donation.hoursRemaining}
              onChange={(e) => onUpdateDonation({ ...donation, hoursRemaining: Math.max(0, Number(e.target.value) || 0) })}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="storage">
              <span>{t('storageReqLabel')}</span>
            </label>
            <select
              id="storage"
              className={`select ${scanned ? 'ai-prefilled' : ''}`}
              value={donation.storage}
              onChange={(e) => onUpdateDonation({ ...donation, storage: e.target.value })}
            >
              <option value="Keep refrigerated">Keep refrigerated (0–4°C)</option>
              <option value="Keep frozen">Keep frozen (-18°C)</option>
              <option value="Ambient / dry">Ambient / dry</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="condition">
              <span>{t('conditionLabel')}</span>
            </label>
            <select
              id="condition"
              className="select"
              value={donation.condition}
              onChange={(e) => onUpdateDonation({ ...donation, condition: e.target.value })}
            >
              <option value="Sealed, intact">Sealed, intact</option>
              <option value="Damaged / unsealed">Damaged / unsealed</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="pickup-window">
              <span>{t('pickupWindowLabel')}</span>
            </label>
            <input
              id="pickup-window"
              className="input"
              value={donation.pickupWindow}
              onChange={(e) => onUpdateDonation({ ...donation, pickupWindow: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="pickup-address">
              <span>{t('pickupAddressLabel')}</span>
            </label>
            <input
              id="pickup-address"
              className="input"
              value={donation.pickupAddress}
              onChange={(e) => onUpdateDonation({ ...donation, pickupAddress: e.target.value })}
            />
          </div>
        </div>

        <button type="button" className="btn btn-primary btn-full" onClick={onContinue}>
          <span>{t('continueSafetyReview')}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function FoodSafetyReviewScreen({ donation, onUpdateDonation, onEdit, onContinue }) {
  const { t } = useLanguage();
  const safety = evaluateDonationSafety(donation);

  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onEdit} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>{t('editDetails')}</span>
          </button>
          <h1 className="page-title">{t('safetyReviewTitle')}</h1>
          <p className="page-subtitle">#{donation.id} · {t('safetyReviewSub')}</p>
        </div>
        <StatusBadge status={safety.outcome} />
      </div>

      {/* Interactive outcome tester for judges */}
      <div className="card-muted" style={{ marginBottom: 16 }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8, color: 'var(--text-secondary)' }}>
          Interactive Safety Gate Tester (test the 4 deterministic outcomes):
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onUpdateDonation({ ...donation, batchNumber: 'B-2049', hoursRemaining: 20, condition: 'Sealed, intact' })}
          >
            Valid Chilled Dairy → ACCEPT
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onUpdateDonation({ ...donation, batchNumber: 'B-2049', hoursRemaining: 2, condition: 'Sealed, intact' })}
          >
            Tight 2h Window → RESTRICT
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onUpdateDonation({ ...donation, batchNumber: '', hoursRemaining: 20, condition: 'Sealed, intact' })}
          >
            Missing Batch → REVIEW
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onUpdateDonation({ ...donation, hoursRemaining: 0 })}
          >
            Past Use-By → REJECT
          </button>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Donation summary */}
        <div>
          <h2 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 800 }}>Donation summary</h2>
          <div className="card-muted" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Item</div>
              <strong>{donation.itemName} · {donation.quantity}</strong>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Date marking</div>
              <strong>{donation.dateType} · {donation.hoursRemaining}h left</strong>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Storage</div>
              <strong>{donation.storage}</strong>
            </div>
          </div>
        </div>

        {/* Missing info alert */}
        {!donation.batchNumber && (
          <div
            className="card"
            style={{ background: 'var(--status-restrict-bg)', borderColor: 'var(--status-restrict-border)' }}
          >
            <div style={{ fontWeight: 800, color: 'var(--status-restrict-text)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertTriangle size={16} aria-hidden="true" />
              <span>Missing information</span>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '0.88rem' }}>
              Batch number not found. Add it in Edit Details, or continue and the result stays REVIEW for trained staff.
            </p>
          </div>
        )}

        {/* Required handling */}
        <div className="card-muted">
          <div style={{ fontWeight: 800, marginBottom: 4 }}>Required handling</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{safety.requiredHandling}</div>
        </div>

        {/* Suitability result */}
        <div
          className="card"
          style={{
            borderWidth: 2,
            borderColor:
              safety.outcome === 'ACCEPT'
                ? 'var(--status-accept-border)'
                : safety.outcome === 'RESTRICT'
                  ? 'var(--status-restrict-border)'
                  : safety.outcome === 'REJECT'
                    ? 'var(--status-reject-border)'
                    : 'var(--status-review-border)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>Suitability result</span>
            <StatusBadge status={safety.outcome} />
          </div>
          <p style={{ margin: '0 0 6px', fontSize: '0.92rem' }}>{safety.reason}</p>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-forest)' }}>
            Next: {safety.nextStep}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: '1 1 220px' }}
            disabled={['REJECT', 'REVIEW'].includes(safety.outcome)}
            onClick={onContinue}
          >
            <span>{safety.outcome === 'REJECT' ? 'Blocked by Safety Gate' : 'Find recipients'}</span>
            {safety.outcome !== 'REJECT' && <ArrowRight size={18} aria-hidden="true" />}
          </button>
          <button type="button" className="btn btn-secondary" style={{ flex: '1 1 160px' }} onClick={onEdit}>
            {t('editDetails')}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SmartMatchingScreen({ donation, onBack, onContinue }) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState('dest-a');
  const selectedDest = DYNAMIC_RADIUS_DESTINATIONS.find((d) => d.id === selectedId);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>{t('backToSafetyReview')}</span>
          </button>
          <h1 className="page-title">{t('smartMatchingTitle')}</h1>
          <p className="page-subtitle">
            #{donation.id} · {t('smartMatchingSub')}
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <span className="badge badge-neutral">{donation.quantity} dairy</span>
          <span className="badge badge-restrict">{donation.hoursRemaining} h usable</span>
          <span className="badge badge-accept">Needs cool bag</span>
        </div>
      </div>

      <div className="grid-2">
        {/* Interactive Dynamic Radius SVG Map */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>
            Route feasibility map (schematic, Colombo MC)
          </div>
          <svg
            viewBox="0 0 340 230"
            role="img"
            aria-label="Dynamic distribution radius map showing feasible corridors versus a fixed 5 km circle"
            style={{ width: '100%', height: 'auto', background: '#F4F1E7', borderRadius: 12, border: '1px solid var(--border-color)' }}
          >
            {/* Subtle road grid */}
            <path d="M0 115 L340 115 M120 0 L120 230 M220 0 L220 230" stroke="#E2DEC9" strokeWidth="6" />
            {/* Fixed 5 km dotted circle (NOT the decision) */}
            <circle cx="95" cy="115" r="78" fill="none" stroke="#8C968E" strokeWidth="1.5" strokeDasharray="5 5" />
            <text x="20" y="26" fontSize="9" fill="#5B675F" fontWeight="600">
              Dotted circle = fixed 5 km (NOT the safety decision)
            </text>

            {/* Corridors */}
            <line x1="95" y1="115" x2="270" y2="78" stroke="#115133" strokeWidth="3.5" />
            <line x1="95" y1="115" x2="232" y2="142" stroke="#D97706" strokeWidth="2.5" strokeDasharray="6 3" />
            <line x1="95" y1="115" x2="185" y2="58" stroke="#1E4287" strokeWidth="2.5" strokeDasharray="4 4" />
            <line x1="95" y1="115" x2="278" y2="190" stroke="#961F1F" strokeWidth="2" strokeDasharray="3 4" />
            <line x1="95" y1="115" x2="56" y2="170" stroke="#961F1F" strokeWidth="2" strokeDasharray="3 4" />

            {/* Donor node */}
            <circle cx="95" cy="115" r="12" fill="#113B2B" />
            <text x="95" y="119" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">D</text>
            <text x="48" y="138" fill="#113B2B" fontSize="9" fontWeight="700">Fresh Mart</text>

            {/* Destination nodes */}
            {DYNAMIC_RADIUS_DESTINATIONS.map((dest) => {
              const fill =
                dest.status === 'ACCEPT'
                  ? '#115133'
                  : dest.status === 'RESTRICT'
                    ? '#D97706'
                    : dest.status === 'REVIEW'
                      ? '#1E4287'
                      : '#961F1F';
              const isSelected = selectedId === dest.id;
              return (
                <g
                  key={dest.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedId(dest.id)}
                >
                  <circle
                    cx={dest.coords.x}
                    cy={dest.coords.y}
                    r={isSelected ? 14 : 11}
                    fill={fill}
                    stroke="#fff"
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <text
                    x={dest.coords.x}
                    y={dest.coords.y + 3.5}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="10"
                    fontWeight="800"
                  >
                    {dest.code}
                  </text>
                </g>
              );
            })}
          </svg>

          {selectedDest && (
            <div className="card-muted">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <strong>
                  {selectedDest.code} · {selectedDest.name}
                </strong>
                <StatusBadge status={selectedDest.status} />
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Route: {selectedDest.distanceKm} km ({selectedDest.etaMin} min) · Transport: {selectedDest.transport} ·
                Storage: {selectedDest.storage}
              </div>
            </div>
          )}
        </div>

        {/* Ranked candidates list */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: 4 }}>
            Candidate destinations (Tap to inspect on map)
          </div>
          {DYNAMIC_RADIUS_DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => setSelectedId(dest.id)}
              className="card-muted"
              style={{
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                borderColor: selectedId === dest.id ? 'var(--brand-forest)' : 'var(--border-color)',
                borderWidth: selectedId === dest.id ? 2 : 1,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                  {dest.code} · {dest.name}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{dest.reason}</div>
              </div>
              <StatusBadge status={dest.status} />
            </button>
          ))}

          <button type="button" className="btn btn-primary btn-full" style={{ marginTop: 8 }} onClick={onContinue}>
            <span>{t('continueAllocationSettings')}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AllocationModeScreen({ donation, onBack, onOpenWindow }) {
  const { t } = useLanguage();
  const rec = recommendAllocationMode(donation.category, donation.hoursRemaining);
  const [selectedMode, setSelectedMode] = useState(rec.recommended);
  const [windowHours, setWindowHours] = useState(1);

  const modes = [
    {
      id: 'timed',
      title: 'Timed priority',
      desc: 'Enough time for a request window. Weighs need, fit, capacity, distance, fairness.',
    },
    {
      id: 'fcfs',
      title: 'FCFS with quotas',
      desc: 'Very short windows. Capped, time-stamped requests so no single recipient takes all.',
    },
    {
      id: 'hybrid',
      title: 'Hybrid',
      desc: 'Large donations or uncertain demand. Reserve 50% + release remaining near deadline.',
    },
  ];

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>{t('backToSmartMatching')}</span>
          </button>
          <h1 className="page-title">{t('allocModeTitle')}</h1>
          <p className="page-subtitle">#{donation.id} · {t('allocModeSub')}</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card-muted" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Category</div>
            <strong>{donation.category}</strong>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Remaining usable time</div>
            <strong className="num">{donation.hoursRemaining} h</strong>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {modes.map((m) => {
            const active = selectedMode === m.id;
            const isRec = rec.recommended === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMode(m.id)}
                className="card-muted"
                style={{
                  textAlign: 'left',
                  borderWidth: active ? 2 : 1,
                  borderColor: active ? 'var(--brand-forest)' : 'var(--border-color)',
                  background: active ? '#EEF6F0' : 'var(--bg-surface-muted)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <strong style={{ fontSize: '1rem' }}>{m.title}</strong>
                  {isRec && <StatusBadge status="ACCEPT" label="RECOMMENDED" />}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{m.desc}</div>
              </button>
            );
          })}
        </div>

        <div className="card-muted" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800 }}>
            <Sliders size={16} aria-hidden="true" />
            <span>Settings</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Request window</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Closes before safe delivery margin</div>
            </div>
            <div className="qty-stepper">
              <button type="button" onClick={() => setWindowHours(Math.max(1, windowHours - 1))} aria-label="Decrease hours">
                −
              </button>
              <span>{windowHours} hr</span>
              <button type="button" onClick={() => setWindowHours(Math.min(6, windowHours + 1))} aria-label="Increase hours">
                +
              </button>
            </div>
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <strong>Priority factors:</strong> Need · Fit · Capacity · Distance · Fairness
          </div>
        </div>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Info size={14} aria-hidden="true" />
          <span>Logged for audit: mode ({selectedMode}), reason, settings ({windowHours}h), time, user.</span>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-full"
          onClick={() => onOpenWindow(selectedMode, windowHours)}
        >
          {t('openRequestWindow')}
        </button>
      </div>
    </div>
  );
}
