import React, { useState } from 'react';
import {
  Snowflake,
  Clock,
  CheckCircle2,
  MessageSquare,
  ChevronLeft,
  ArrowRight,
  Truck,
  Bike,
  UserCheck,
  Lock,
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { calculateAllocationCap } from '../utils/safetyEngine';

export function RecipientDashboardScreen({ donation, isHousehold, onOpenRequest, onOpenResult }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
            {isHousehold ? 'Household workspace' : 'Recipient workspace'}
          </span>
          <h1 className="page-title">
            {isHousehold ? 'Hello, Perera Family' : 'Hello, Hope Shelter'}
          </h1>
          <p className="page-subtitle">
            {isHousehold
              ? 'Lighter recipient profile · Family of 4 · Realistic limits & discreet notifications'
              : 'Shalini · Welfare centre coordinator · 40 residents (aggregates only)'}
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenResult}>
          View latest allocation
        </button>
      </div>

      {/* Storage & receiving card */}
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: '#E3F3EA',
              color: '#115133',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Snowflake size={20} aria-hidden="true" />
          </span>
          <div>
            <div style={{ fontWeight: 800 }}>Storage & receiving</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              {isHousehold
                ? 'Home fridge available (cap: 10 portions) · Collection 15:00–18:00'
                : 'Fridge space free (60 cups) · Receiving 14:00–17:00'}
            </div>
          </div>
        </div>
        <StatusBadge status="ACCEPT" label="Verified Storage" />
      </div>

      {/* Recommended for you */}
      <div className="card-forest" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#C9F0B8' }}>Recommended for you</span>
          <StatusBadge status="URGENT" />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800 }}>
            {donation.itemName} · {donation.quantity} available
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)' }}>
            {donation.dateType} in {donation.hoursRemaining} h · 6.4 km · request by 14:30
          </p>
        </div>
        <button
          type="button"
          className="btn"
          style={{ background: '#FFFFFF', color: 'var(--brand-forest)', alignSelf: 'flex-start' }}
          onClick={onOpenRequest}
        >
          <span>View & request</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="grid-2">
        {/* Other available food */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>Other available food</h3>
          <div className="card-muted" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Bakery buns</strong>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Kollupitiya Bakehouse · 40 buns</div>
            </div>
            <span className="badge badge-restrict">3 h</span>
          </div>
          <div className="card-muted" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Fresh vegetables</strong>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pettah Partner · 15 kg</div>
            </div>
            <span className="badge badge-accept">2 days</span>
          </div>
        </div>

        {/* Request history */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>Request history</h3>
          <div className="card-muted" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span><strong>Yoghurt</strong> · 40 cups</span>
            <StatusBadge status="RECEIVED" />
          </div>
          <div className="card-muted" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span><strong>Rice</strong> · 20 packs</span>
            <StatusBadge status="PARTIAL" />
          </div>
        </div>
      </div>

      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <Lock size={14} aria-hidden="true" />
        <span>Only your organisation name is shown to donors and volunteers. No resident details are shared.</span>
      </div>
    </div>
  );
}

export function RecipientRequestFormScreen({ donation, isHousehold, onBack, onSubmitRequest }) {
  const { estimatedDemand, maxAllocatable } = calculateAllocationCap({
    peopleServed: isHousehold ? 4 : 40,
    portionsPerMeal: 1,
    mealsBeforeDeadline: 2,
    storageCapacity: isHousehold ? 10 : 60,
    availableQty: donation.quantity,
  });

  const [requestedQty, setRequestedQty] = useState(maxAllocatable);
  const [collectMethod, setCollectMethod] = useState('Volunteer');
  const [timeSlot, setTimeSlot] = useState('15:00–17:00');
  const [coolTransport, setCoolTransport] = useState(true);
  const [fridgeFree, setFridgeFree] = useState(true);
  const [dietaryOk, setDietaryOk] = useState(true);
  const [beforeDeadline, setBeforeDeadline] = useState(true);

  const isChilledOrFrozen = donation.category === 'Chilled dairy' || donation.category === 'Frozen meat';
  const canSubmit = dietaryOk && beforeDeadline && (!isChilledOrFrozen || (coolTransport && fridgeFree));

  return (
    <div style={{ maxWidth: 740, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="page-title">Request food</h1>
          <p className="page-subtitle">
            Donation #{donation.id} · {donation.itemName} · {donation.dateType} in {donation.hoursRemaining} h
          </p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* 3 quantities side by side */}
        <div className="grid-3">
          <div className="card-muted" style={{ textAlign: 'center' }}>
            <div className="num" style={{ fontSize: '1.5rem', fontWeight: 800 }}>{donation.quantity}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Available</div>
          </div>
          <div className="card-muted" style={{ textAlign: 'center' }}>
            <div className="num" style={{ fontSize: '1.5rem', fontWeight: 800 }}>{estimatedDemand}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Recommended</div>
          </div>
          <div
            className="card-muted"
            style={{ textAlign: 'center', background: 'var(--status-accept-bg)', borderColor: 'var(--status-accept-border)' }}
          >
            <div className="num" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--status-accept-text)' }}>
              {maxAllocatable}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--status-accept-text)', fontWeight: 700 }}>Max allowed</div>
          </div>
        </div>

        <div className="card-muted" style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          <strong>Why {estimatedDemand}?</strong>{' '}
          {isHousehold
            ? `4 people × 1 cup × 2 meals = ${estimatedDemand}. Max ${maxAllocatable} (household cap). Example values.`
            : `40 people × 1 cup × 2 meals = ${estimatedDemand}. Max ${maxAllocatable} because fridge space is 60. Example values.`}
        </div>

        {/* Requested quantity stepper */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ fontWeight: 800 }}>Requested quantity (you may ask for less)</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Capped at {maxAllocatable} {donation.unit}
            </div>
          </div>
          <div className="qty-stepper">
            <button
              type="button"
              onClick={() => setRequestedQty(Math.max(1, requestedQty - 5))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span>{requestedQty}</span>
            <button
              type="button"
              onClick={() => setRequestedQty(Math.min(maxAllocatable, requestedQty + 5))}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <div className="grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="collect-method">Collect / deliver</label>
            <select
              id="collect-method"
              className="select"
              value={collectMethod}
              onChange={(e) => setCollectMethod(e.target.value)}
            >
              <option value="Volunteer">Volunteer delivery</option>
              <option value="Vendor">Vendor delivery</option>
              <option value="Self-collection">Self-collection</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="receive-time">Preferred window</label>
            <input
              id="receive-time"
              className="input"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
            />
          </div>
        </div>

        {/* Conditional chilled food questions */}
        {isChilledOrFrozen && (
          <div className="card-muted" style={{ background: '#EFF6F2', borderColor: '#86C9A2' }}>
            <div style={{ fontWeight: 800, fontSize: '0.9rem', marginBottom: 8 }}>
              Because this is {donation.category.toLowerCase()} (adaptive form):
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', minHeight: 32 }}>
                <input type="checkbox" checked={coolTransport} onChange={(e) => setCoolTransport(e.target.checked)} />
                <span>Cool transport available?</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', minHeight: 32 }}>
                <input type="checkbox" checked={fridgeFree} onChange={(e) => setFridgeFree(e.target.checked)} />
                <span>Fridge space free?</span>
              </label>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', minHeight: 32 }}>
            <input type="checkbox" checked={dietaryOk} onChange={(e) => setDietaryOk(e.target.checked)} />
            <span>Suitable for our dietary needs</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', minHeight: 32 }}>
            <input type="checkbox" checked={beforeDeadline} onChange={(e) => setBeforeDeadline(e.target.checked)} />
            <span>We can use it before the {donation.dateType} deadline</span>
          </label>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-full"
          disabled={!canSubmit}
          onClick={() => onSubmitRequest(requestedQty)}
        >
          {canSubmit ? 'Submit request' : 'Confirm safety & dietary checks to submit'}
        </button>
      </div>
    </div>
  );
}

export function AllocationResultScreen({ donation, requestedQty, onConfirmWindow, onChooseDelivery }) {
  const approvedQty = Math.min(requestedQty, 40);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [questionSent, setQuestionSent] = useState(false);

  const steps = [
    { label: 'Requested', done: true },
    { label: 'Allocated', done: true },
    { label: 'Delivery assigned', done: false },
    { label: 'Delivered', done: false },
  ];

  return (
    <div style={{ maxWidth: 740, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
            Allocation result
          </span>
          <h1 className="page-title">Allocation result</h1>
          <p className="page-subtitle">Donation #{donation.id} · {donation.itemName}</p>
        </div>
        <StatusBadge status="ALLOCATED" />
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="grid-2">
          <div className="card-muted">
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Requested</div>
            <div className="num" style={{ fontSize: '1.5rem', fontWeight: 800 }}>{requestedQty} {donation.unit}</div>
          </div>
          <div className="card-muted" style={{ background: 'var(--status-accept-bg)', borderColor: 'var(--status-accept-border)' }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--status-accept-text)', fontWeight: 700 }}>Approved</div>
            <div className="num" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--status-accept-text)' }}>
              {approvedQty} {donation.unit}
            </div>
          </div>
        </div>

        {approvedQty < requestedQty && (
          <div className="card-muted" style={{ background: 'var(--status-restrict-bg)', borderColor: 'var(--status-restrict-border)' }}>
            <div style={{ fontWeight: 800, color: 'var(--status-restrict-text)', marginBottom: 4 }}>
              You received less than you asked
            </div>
            <div style={{ fontSize: '0.88rem' }}>
              Several shelters needed dairy. Need, capacity and fairness were weighed; the rest went to others.
            </div>
          </div>
        )}

        <div className="card-muted">
          <div style={{ fontWeight: 800, marginBottom: 4 }}>Why this amount</div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Based on your storage (60 cap), people served (40), and the other requests in the 1-hour window.
          </div>
        </div>

        <div className="card-muted" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <div style={{ fontWeight: 800 }}>Pickup / delivery window</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Volunteer delivery · 15:30–16:30</div>
          </div>
          <Clock size={20} color="var(--brand-forest)" aria-hidden="true" />
        </div>

        {/* Progress tracker */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {steps.map((s) => (
            <div
              key={s.label}
              style={{
                padding: '8px 6px',
                borderRadius: 8,
                textAlign: 'center',
                fontSize: '0.78rem',
                fontWeight: 700,
                background: s.done ? 'var(--brand-forest)' : 'var(--bg-surface-muted)',
                color: s.done ? '#fff' : 'var(--text-muted)',
              }}
            >
              {s.done ? '✓ ' : ''}{s.label}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-primary" style={{ flex: '1 1 220px' }} onClick={onConfirmWindow}>
            Confirm receiving window
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ flex: '1 1 180px' }}
            onClick={() => setQuestionOpen(!questionOpen)}
          >
            <MessageSquare size={16} aria-hidden="true" />
            <span>Ask about this decision</span>
          </button>
        </div>

        {questionOpen && (
          <div className="card-muted" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label className="field-label" htmlFor="ask-decision">Send a question to allocation review</label>
            <input
              id="ask-decision"
              className="input"
              defaultValue="Can we be considered if another shelter cancels?"
            />
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setQuestionSent(true)}>
              {questionSent ? 'Question sent to coordinator ✓' : 'Send question'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function DeliveryMethodScreen({ donation, onBack, onConfirmMethod }) {
  const [method, setMethod] = useState('volunteer');

  const options = [
    {
      id: 'volunteer',
      title: 'Volunteer delivery',
      subtitle: 'Route 6.4 km · ETA 18 min · free · kit matched',
      Icon: Bike,
      extra: null,
    },
    {
      id: 'vendor',
      title: 'Vendor delivery',
      subtitle: 'Route 6.4 km · ETA 25 min · Base + distance × rate + handling',
      Icon: Truck,
      extra: (
        <div
          style={{
            marginTop: 8,
            padding: 10,
            borderRadius: 8,
            background: '#fff',
            border: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            fontSize: '0.86rem',
          }}
        >
          <span>Suggested (estimate): <strong>Rs 600</strong></span>
          <span style={{ color: 'var(--status-accept-text)', fontWeight: 800 }}>Vendor final charge: Rs 500</span>
        </div>
      ),
    },
    {
      id: 'self',
      title: 'Self-collection',
      subtitle: 'You collect within 14:00–16:00. Bring cool bag.',
      Icon: UserCheck,
      extra: null,
    },
  ];

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 8 }}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Back to Allocation Result</span>
          </button>
          <h1 className="page-title">Delivery method</h1>
          <p className="page-subtitle">Donation #{donation.id} · Three delivery options, one verified handover</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {options.map(({ id, title, subtitle, Icon, extra }) => {
          const active = method === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setMethod(id)}
              className="card-muted"
              style={{
                textAlign: 'left',
                borderWidth: active ? 2 : 1,
                borderColor: active ? 'var(--brand-forest)' : 'var(--border-color)',
                background: active ? '#EEF6F0' : 'var(--bg-surface-muted)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon size={20} color="var(--brand-forest)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 800 }}>{title}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{subtitle}</div>
                </div>
              </div>
              {extra}
            </button>
          );
        })}

        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Delivery times and charges are estimates and may change. Example values.
        </div>

        <button type="button" className="btn btn-primary btn-full" onClick={() => onConfirmMethod(method)}>
          <span>Confirm delivery method</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
