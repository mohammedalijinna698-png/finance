import React from 'react';
import { ShieldAlert, Cpu, CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';

export default function DisclaimerBanner({ language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <div style={{
      background: '#FBF8F2',
      borderBottom: '1px solid #E5DCCF',
      padding: '0.65rem 1.5rem',
      fontSize: '0.8rem',
      color: '#687078',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '0.65rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
        <span className="badge badge-warning" style={{ fontSize: '0.68rem', padding: '0.2rem 0.55rem' }}>
          DEMO DATA — NOT OFFICIAL
        </span>
        <span style={{ color: '#263238', fontWeight: 500 }}>
          Structured for SIH 2026 prototype evaluation. Official schemes are subject to Ministry Gazette rules.
        </span>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.45rem',
        background: 'rgba(11, 143, 163, 0.08)',
        border: '1px solid rgba(11, 143, 163, 0.25)',
        padding: '0.25rem 0.65rem',
        borderRadius: '6px',
        color: '#0B8FA3',
        fontWeight: 600,
        fontSize: '0.75rem',
        boxShadow: '0 1px 3px rgba(11, 143, 163, 0.08)'
      }}>
        <Cpu size={13} color="#0B8FA3" />
        <span>Core Principle: AI assists understanding; verified rules determine eligibility.</span>
      </div>
    </div>
  );
}
