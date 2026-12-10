import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Eye, Clock, Truck } from 'lucide-react';

const BADGE_MAP = {
  ACCEPT: { cls: 'badge-accept', Icon: CheckCircle2, text: 'ACCEPT' },
  VERIFIED: { cls: 'badge-accept', Icon: CheckCircle2, text: 'VERIFIED' },
  DELIVERED_VERIFIED: { cls: 'badge-accept', Icon: CheckCircle2, text: 'DELIVERED_VERIFIED' },
  RECEIVED: { cls: 'badge-accept', Icon: CheckCircle2, text: 'RECEIVED' },
  ALLOCATED: { cls: 'badge-accept', Icon: CheckCircle2, text: 'ALLOCATED' },
  'ALLOCATION OPEN': { cls: 'badge-accept', Icon: CheckCircle2, text: 'ALLOCATION OPEN' },

  RESTRICT: { cls: 'badge-restrict', Icon: AlertTriangle, text: 'RESTRICT' },
  URGENT: { cls: 'badge-restrict', Icon: AlertTriangle, text: 'URGENT' },
  PARTIAL: { cls: 'badge-restrict', Icon: AlertTriangle, text: 'PARTIAL' },
  PARTIALLY_DELIVERED: { cls: 'badge-restrict', Icon: AlertTriangle, text: 'PARTIALLY_DELIVERED' },
  'DELIVERY ASSIGNED': { cls: 'badge-restrict', Icon: Truck, text: 'DELIVERY ASSIGNED' },
  'IN TRANSIT': { cls: 'badge-restrict', Icon: Truck, text: 'IN TRANSIT' },
  PENDING: { cls: 'badge-restrict', Icon: Clock, text: 'PENDING REVIEW' },

  REJECT: { cls: 'badge-reject', Icon: XCircle, text: 'REJECT' },
  RECALLED: { cls: 'badge-reject', Icon: XCircle, text: 'RECALLED' },

  REVIEW: { cls: 'badge-review', Icon: Eye, text: 'REVIEW' },
};

export function StatusBadge({ status, label }) {
  const cfg = BADGE_MAP[status] || { cls: 'badge-neutral', Icon: Clock, text: status };
  const Icon = cfg.Icon;
  return (
    <span className={`badge ${cfg.cls}`}>
      <Icon size={13} aria-hidden="true" />
      <span>{label || cfg.text}</span>
    </span>
  );
}
