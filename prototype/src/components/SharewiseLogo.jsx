import React from 'react';
import logoImg from '../assets/sharewise-logo.png';

export function SharewiseLogo({ compact = false }) {
  const size = compact ? 34 : 42;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
      <img
        src={logoImg}
        alt="Sharewise logo"
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          borderRadius: 10,
          flexShrink: 0,
          display: 'block',
        }}
      />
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
