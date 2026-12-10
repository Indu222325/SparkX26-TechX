import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Eye, Clock, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const BADGE_MAP = {
  ACCEPT: { cls: 'badge-accept', Icon: CheckCircle2, key: 'status_ACCEPT', text: 'ACCEPT' },
  VERIFIED: { cls: 'badge-accept', Icon: CheckCircle2, key: 'status_VERIFIED', text: 'VERIFIED' },
  DELIVERED_VERIFIED: { cls: 'badge-accept', Icon: CheckCircle2, key: 'status_DELIVERED_VERIFIED', text: 'DELIVERED_VERIFIED' },
  RECEIVED: { cls: 'badge-accept', Icon: CheckCircle2, key: 'status_RECEIVED', text: 'RECEIVED' },
  ALLOCATED: { cls: 'badge-accept', Icon: CheckCircle2, key: 'status_ALLOCATED', text: 'ALLOCATED' },
  'ALLOCATION OPEN': { cls: 'badge-accept', Icon: CheckCircle2, key: 'status_ALLOCATION_OPEN', text: 'ALLOCATION OPEN' },

  RESTRICT: { cls: 'badge-restrict', Icon: AlertTriangle, key: 'status_RESTRICT', text: 'RESTRICT' },
  URGENT: { cls: 'badge-restrict', Icon: AlertTriangle, key: 'status_URGENT', text: 'URGENT' },
  PARTIAL: { cls: 'badge-restrict', Icon: AlertTriangle, key: 'status_PARTIAL', text: 'PARTIAL' },
  PARTIALLY_DELIVERED: { cls: 'badge-restrict', Icon: AlertTriangle, key: 'status_PARTIALLY_DELIVERED', text: 'PARTIALLY_DELIVERED' },
  'DELIVERY ASSIGNED': { cls: 'badge-restrict', Icon: Truck, key: 'status_DELIVERY_ASSIGNED', text: 'DELIVERY ASSIGNED' },
  'IN TRANSIT': { cls: 'badge-restrict', Icon: Truck, key: 'status_IN_TRANSIT', text: 'IN TRANSIT' },
  PENDING: { cls: 'badge-restrict', Icon: Clock, key: 'status_PENDING', text: 'PENDING REVIEW' },

  REJECT: { cls: 'badge-reject', Icon: XCircle, key: 'status_REJECT', text: 'REJECT' },
  RECALLED: { cls: 'badge-reject', Icon: XCircle, key: 'status_RECALLED', text: 'RECALLED' },

  REVIEW: { cls: 'badge-review', Icon: Eye, key: 'status_REVIEW', text: 'REVIEW' },
};

export function StatusBadge({ status, label }) {
  const { t } = useLanguage();
  const cfg = BADGE_MAP[status] || { cls: 'badge-neutral', Icon: Clock, text: status };
  const Icon = cfg.Icon;
  const displayLabel = label || (cfg.key ? t(cfg.key) : cfg.text);
  return (
    <span className={`badge ${cfg.cls}`}>
      <Icon size={13} aria-hidden="true" />
      <span>{displayLabel}</span>
    </span>
  );
}
