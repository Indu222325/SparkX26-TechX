import React, { useState } from 'react';
import {
  Bike,
  MapPin,
  QrCode,
  CheckCircle2,
  ChevronLeft,
  ArrowRight,
  ShieldAlert,
  WifiOff,
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { useLanguage } from '../context/LanguageContext';

export function VolunteerDashboardScreen({ missions, onSelectMission, verifiedCount }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('All');

  const filterLabels = {
    All: t('filterAll'),
    Nearby: t('filterNearby'),
    Urgent: t('filterUrgent'),
    'Matches my kit': t('filterMatchesKit'),
  };

  const filtered = missions.filter((m) => {
    if (filter === 'Nearby') return m.distanceKm <= 6.5;
    if (filter === 'Urgent') return m.urgency === 'URGENT' || m.urgency === '2 h';
    if (filter === 'Matches my kit') return m.kitMatched;
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
            {t('volunteerWsBadge')}
          </span>
          <h1 className="page-title">{t('hiKasun', { count: filtered.length })}</h1>
          <p className="page-subtitle">{t('volunteerSub')}</p>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Mission filters">
        {['All', 'Nearby', 'Urgent', 'Matches my kit'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
            aria-pressed={filter === f}
          >
            {filterLabels[f]}
          </button>
        ))}
      </div>

      {/* Mission cards */}
      <div className="grid-3">
        {filtered.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelectMission(m.id)}
            className="card"
            style={{
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <strong style={{ fontSize: '1rem' }}>#{m.id} · {m.title}</strong>
                <StatusBadge status={m.urgency === 'URGENT' ? 'URGENT' : 'ACCEPT'} label={m.urgency} />
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {m.distanceKm} km · ETA {m.etaMin} min
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--status-accept-text)', fontWeight: 600, marginTop: 4 }}>
                {m.kitNeeded} {m.kitMatched ? t('youHaveIt') : ''}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 8,
                borderTop: '1px solid var(--border-color)',
                fontSize: '0.85rem',
                fontWeight: 800,
                color: 'var(--brand-forest)',
              }}
            >
              <span>+{m.rewardPts} pts</span>
              <span>{m.status === 'AVAILABLE' ? t('inspectArrow') : m.status}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Your kit & weekly goal */}
      <div className="grid-2">
        <div className="card">
          <div style={{ fontWeight: 800, marginBottom: 4 }}>{t('yourKit')}</div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t('yourKitDesc')}
          </div>
        </div>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div style={{ fontWeight: 800 }}>{t('thisWeek')}</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{t('weeklyGoal')}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="num" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--brand-forest)' }}>
              {t('verifiedCountLabel', { count: verifiedCount })}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t('missionHistory')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MissionDetailsScreen({ mission, onBack, onAccept, onDecline, onProceedPickup }) {
  const { t } = useLanguage();
  const isAccepted = mission.status !== 'AVAILABLE';

  return (
    <div style={{ maxWidth: 740, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>{t('backToMissions')}</span>
          </button>
          <h1 className="page-title">{t('missionTitle', { id: mission.id })}</h1>
          <p className="page-subtitle">{t('missionSub', { title: mission.title })}</p>
        </div>
        <StatusBadge status={isAccepted ? 'DELIVERY ASSIGNED' : 'URGENT'} label={isAccepted ? mission.status : mission.urgency} />
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Route preview SVG */}
        <svg
          viewBox="0 0 400 110"
          role="img"
          aria-label="Route preview between pickup and destination"
          style={{ width: '100%', height: 'auto', background: '#F2EFE6', borderRadius: 12, border: '1px solid var(--border-color)' }}
        >
          <path d="M55 55 Q 200 18, 345 55" fill="none" stroke="#113B2B" strokeWidth="3.5" strokeDasharray="6 4" />
          <circle cx="55" cy="55" r="10" fill="#113B2B" />
          <text x="55" y="59" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">P</text>
          <text x="55" y="82" textAnchor="middle" fill="#113B2B" fontSize="10" fontWeight="700">Fresh Mart</text>

          <circle cx="345" cy="55" r="10" fill="#6AB04C" />
          <text x="345" y="59" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">D</text>
          <text x="345" y="82" textAnchor="middle" fill="#113B2B" fontSize="10" fontWeight="700">
            {isAccepted ? 'Hope Shelter (Exact)' : 'Hope Shelter (Area)'}
          </text>
        </svg>

        <div className="card-muted" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Pickup</span>
            <strong>{mission.pickup}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Destination</span>
            <strong>{isAccepted ? mission.destinationExact : mission.destinationArea}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Journey / wait</span>
            <strong className="num">{mission.etaMin} min + ~{mission.waitMin} min</strong>
          </div>
        </div>

        <div className="card-muted" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Food</span>
            <strong>{mission.foodSummary}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Needs</span>
            <strong style={{ color: 'var(--status-accept-text)' }}>{mission.kitNeeded} ✓</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Collect</span>
            <strong className="num">{mission.collectWindow}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--text-muted)' }}>Deliver by</span>
            <strong className="num">{mission.deliverBy}</strong>
          </div>
        </div>

        <div className="card-muted" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700 }}>Estimated reward (verified completion only)</span>
          <strong style={{ color: 'var(--brand-forest)', fontSize: '1.05rem' }}>+{mission.rewardPts} pts</strong>
        </div>

        {!isAccepted && (
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={14} aria-hidden="true" />
            <span>Exact destination address is revealed only after you accept.</span>
          </div>
        )}

        {!isAccepted ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-primary" style={{ flex: '1 1 200px' }} onClick={onAccept}>
              {t('acceptMission')}
            </button>
            <button type="button" className="btn btn-secondary" style={{ flex: '1 1 140px' }} onClick={onDecline}>
              {t('declineMission')}
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-primary btn-full" onClick={onProceedPickup}>
            <span>{t('proceedPickup')}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export function PickupVerificationScreen({ mission, onBack, onConfirmPickup }) {
  const { t } = useLanguage();
  const [qtyPickedUp, setQtyPickedUp] = useState(60);
  const [packagingOk, setPackagingOk] = useState(true);
  const [chilledOk, setChilledOk] = useState(true);
  const [pinEntered, setPinEntered] = useState(mission.pickupPin);

  const canConfirm = packagingOk && chilledOk && pinEntered.trim() === mission.pickupPin;

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Back to Mission Details</span>
          </button>
          <h1 className="page-title">{t('pickupVerifyTitle')}</h1>
          <p className="page-subtitle">{t('pickupVerifySub')} · #{mission.id}</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card-muted">
          <strong>Mission #{mission.id} · Pickup</strong>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {mission.pickup} · {mission.foodSummary} expected
          </div>
        </div>

        {/* QR Scanner + One-time PIN */}
        <div
          className="card-muted"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: 18 }}
        >
          <QrCode size={48} color="var(--brand-forest)" aria-hidden="true" />
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Scan donor QR or enter single-use 5-digit PIN shown on donor device
          </div>
          <div className="pin-row" aria-label="One-time pickup PIN">
            {pinEntered.split('').slice(0, 5).map((digit, idx) => (
              <div key={idx} className="pin-box">
                {digit}
              </div>
            ))}
          </div>
          <input
            type="text"
            maxLength={5}
            aria-label="Edit pickup PIN"
            className="input num"
            style={{ maxWidth: 180, textAlign: 'center', fontWeight: 700 }}
            value={pinEntered}
            onChange={(e) => setPinEntered(e.target.value)}
          />
        </div>

        {/* Actual quantity picked up */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ fontWeight: 800 }}>Actual quantity picked up</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Recorded after packaging & chill checks</div>
          </div>
          <div className="qty-stepper">
            <button type="button" onClick={() => setQtyPickedUp(Math.max(1, qtyPickedUp - 5))} aria-label="Decrease picked up">
              −
            </button>
            <span>{qtyPickedUp}</span>
            <button type="button" onClick={() => setQtyPickedUp(Math.min(60, qtyPickedUp + 5))} aria-label="Increase picked up">
              +
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <input type="checkbox" checked={packagingOk} onChange={(e) => setPackagingOk(e.target.checked)} />
            <span>Packaging intact</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <input type="checkbox" checked={chilledOk} onChange={(e) => setChilledOk(e.target.checked)} />
            <span>Chilled as required (cool bag ready)</span>
          </label>
        </div>

        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          On confirm: status becomes <strong>PICKED_UP</strong>, actual quantity recorded, donor & recipient notified.
        </div>

        <button
          type="button"
          className="btn btn-primary btn-full"
          disabled={!canConfirm}
          onClick={() => onConfirmPickup(qtyPickedUp)}
        >
          {t('confirmPickupBtn')}
        </button>
      </div>
    </div>
  );
}

export function DeliveryVerificationScreen({ mission, pickedUpQty, onBack, onConfirmDelivery }) {
  const { t } = useLanguage();
  const [receivedQty, setReceivedQty] = useState(pickedUpQty || 60);
  const [isPartial, setIsPartial] = useState(false);
  const [partialReason, setPartialReason] = useState('Short quantity');
  const [pinEntered, setPinEntered] = useState(mission.deliveryPin);

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Back to Pickup</span>
          </button>
          <h1 className="page-title">{t('deliveryVerifyTitle')}</h1>
          <p className="page-subtitle">{t('deliveryVerifySub')} · #{mission.id}</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card-muted">
          <strong>Mission #{mission.id} · Delivery</strong>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Hope Shelter · {pickedUpQty || 60} cups expected
          </div>
        </div>

        <div className="card-muted" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: 18 }}>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Ask the recipient to open their 6-digit code, then scan or enter it
          </div>
          <div className="pin-row" <input   type="text"   inputMode="numeric"   maxLength={6}   className="input num"   aria-label="Delivery verification PIN"   value={pinEntered}   onChange={(e) =>     setPinEntered(e.target.value.replace(/\D/g, ''))   } />  {pinEntered !== mission.deliveryPin && (   <p role="alert" style={{ color: "red" }}>     Incorrect PIN. Please try again.   </p> )}>
            {pinEntered.split('').slice(0, 6).map((digit, idx) => (
              <div key={idx} className="pin-box">
                {digit}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ fontWeight: 800 }}>Quantity actually received</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Only verified received quantity counts as impact</div>
          </div>
          <div className="qty-stepper">
            <button
              type="button"
              onClick={() => {
                const next = Math.max(0, receivedQty - 5);
                setReceivedQty(next);
                if (next < (pickedUpQty || 60)) setIsPartial(true);
              }}
              aria-label="Decrease received"
            >
              −
            </button>
            <span>{receivedQty}</span>
            <button
              type="button"
              onClick={() => {
                const next = Math.min(pickedUpQty || 60, receivedQty + 5);
                setReceivedQty(next);
                if (next === (pickedUpQty || 60)) setIsPartial(false);
              }}
              aria-label="Increase received"
            >
              +
            </button>
          </div>
        </div>

        {/* Partial / problem delivery */}
        <div className="card-muted" style={{ background: isPartial ? 'var(--status-restrict-bg)' : 'var(--bg-surface-muted)' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontWeight: 700 }}>
            <input type="checkbox" checked={isPartial} onChange={(e) => setIsPartial(e.target.checked)} />
            <span>Not everything delivered? (Report partial delivery or problem)</span>
          </label>
          {isPartial && (
            <div style={{ marginTop: 10 }}>
              <label className="field-label" htmlFor="partial-reason">Reason</label>
              <select
                id="partial-reason"
                className="select"
                value={partialReason}
                onChange={(e) => setPartialReason(e.target.value)}
              >
                <option value="Short quantity">Short quantity</option>
                <option value="Condition issue">Condition issue (temperature / packaging)</option>
                <option value="Storage unavailable">Storage unavailable at destination</option>
              </select>
            </div>
          )}
        </div>

        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <WifiOff size={14} aria-hidden="true" />
          <span>No signal? Codes can be checked offline and synced later.</span>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-full"
          disabled={   pinEntered.trim() !== mission.deliveryPin ||   receivedQty > pickedUpQty ||   (receivedQty < pickedUpQty && !isPartial) } onClick={() => onConfirmDelivery(receivedQty, isPartial ? partialReason : null)}
        >
          {t('confirmDeliveryBtn')}
        </button>
      </div>
    </div>
  );
}
