import React from 'react';
import { Leaf } from 'lucide-react';

export function SharewiseLogo({ compact = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span
        aria-hidden="true"
        style={{
          width: compact ? 28 : 34,
          height: compact ? 28 : 34,
          borderRadius: 10,
          background: 'linear-gradient(135deg, #6AB04C 0%, #113B2B 100%)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          flexShrink: 0,
        }}
      >
        <Leaf size={compact ? 16 : 19} />
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span style={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: compact ? '0.98rem' : '1.15rem' }}>
          Sharewise
        </span>
        {!compact && (
          <span style={{ fontSize: 10.5, fontWeight: 600, opacity: 0.78 }}>
            Share more. Waste less.
          </span>
        )}
      </span>
    </span>
  );
}
