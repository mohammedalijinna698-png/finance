import React from 'react';
import { 
  Landmark, 
  Percent, 
  Clock, 
  Calendar, 
  ShieldCheck, 
  ArrowLeft, 
  Calculator, 
  MapPin, 
  FileCheck, 
  Building2, 
  ExternalLink,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';

export default function SchemeDetails({ scheme, onNavigate, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  if (!scheme) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2>No scheme selected</h2>
        <button onClick={() => onNavigate('results')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Scheme Results
        </button>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Back button */}
      <button
        onClick={() => onNavigate('results')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          background: 'transparent',
          border: 'none',
          color: '#00E5FF',
          fontWeight: 600,
          cursor: 'pointer',
          marginBottom: '2rem',
          fontSize: '0.875rem'
        }}
      >
        <ArrowLeft size={16} /> Back to Scheme Results
      </button>

      {/* Scheme Header Card */}
      <div className="card-glass" style={{
        padding: '2.75rem',
        borderRadius: '24px',
        marginBottom: '2.5rem',
        border: '1.5px solid rgba(0, 229, 255, 0.3)',
        boxShadow: '0 0 35px rgba(0, 229, 255, 0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <span className="badge badge-success" style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
              <Zap size={13} /> {scheme.interestRate}% Concessional Interest
            </span>
            <span className="badge badge-cyan" style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
              {scheme.id}
            </span>
          </div>

          <div style={{
            background: 'rgba(53, 229, 140, 0.1)',
            border: '1px solid rgba(53, 229, 140, 0.3)',
            padding: '0.4rem 0.85rem',
            borderRadius: '8px',
            fontSize: '0.8rem',
            color: '#35E58C',
            fontWeight: 700
          }}>
            ● ACTIVE SCHEME
          </div>
        </div>

        <h1 style={{ fontSize: '2.4rem', marginBottom: '0.65rem', color: '#F5F7FA' }}>
          {scheme.schemeName}
        </h1>
        <div style={{ fontSize: '1.05rem', color: '#00E5FF', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
          <Landmark size={18} /> {scheme.organization}
        </div>

        <p style={{ color: '#9AA7B8', fontSize: '1.05rem', lineHeight: 1.65, maxWidth: '960px' }}>
          {scheme.description}
        </p>
      </div>

      {/* Grid Layout: Financial Matrix & Verified Rules */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
        
        {/* Financial Specifications */}
        <div className="card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.55rem', color: '#F5F7FA' }}>
            <Percent size={18} color="#00E5FF" />
            Financial Scale & Concessions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Subsidized Interest Rate</span>
              <strong style={{ color: '#35E58C', fontSize: '1.1rem' }}>{scheme.interestRate}% per annum</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Assistance Bracket</span>
              <strong style={{ color: '#00E5FF' }}>₹{(scheme.minimumLoanAmount / 100000).toFixed(1)}L - ₹{(scheme.maximumLoanAmount / 100000).toFixed(1)} Lakhs</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Maximum Repayment Tenure</span>
              <strong style={{ color: '#F5F7FA' }}>{scheme.tenureYears} Years ({scheme.tenureYears * 12} Mos)</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Moratorium Holiday</span>
              <strong style={{ color: '#FFB84D' }}>{scheme.moratorium} Months</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#9AA7B8' }}>Capital Subsidy</span>
              <strong style={{ color: '#35E58C' }}>{scheme.subsidyPercentage ? `${scheme.subsidyPercentage}% (Upfront grant)` : 'Interest Subvention Basis'}</strong>
            </div>
          </div>
        </div>

        {/* Eligibility Conditions */}
        <div className="card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.55rem', color: '#F5F7FA' }}>
            <ShieldCheck size={18} color="#35E58C" />
            Verified Eligibility Conditions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Social Category Mandate</span>
              <strong style={{ color: '#00E5FF' }}>{scheme.eligibleCategory.join(', ')}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Annual Family Income Ceiling</span>
              <strong style={{ color: '#F5F7FA' }}>{scheme.maximumIncome === Infinity ? 'No ceiling limit' : `Up to ₹${(scheme.maximumIncome / 100000).toFixed(1)} Lakhs p.a.`}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Permissible Age Range</span>
              <strong style={{ color: '#F5F7FA' }}>{scheme.minAge || 18} to {scheme.maxAge || 60} Years</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span style={{ color: '#9AA7B8' }}>Gender Requirement</span>
              <strong style={{ color: scheme.genderCondition === 'FEMALE' ? '#FFB84D' : '#F5F7FA' }}>
                {scheme.genderCondition === 'FEMALE' ? 'Exclusively for SC Women' : 'All Genders (Men & Women)'}
              </strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#9AA7B8' }}>Permitted Sectors</span>
              <strong style={{ color: '#00E5FF' }}>{Array.isArray(scheme.purpose) ? scheme.purpose.join(', ') : scheme.purpose}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Official Application Procedure */}
      {scheme.applicationSteps && (
        <div className="card" style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#F5F7FA' }}>
            Official Application Procedure & Verification Roadmap
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {scheme.applicationSteps.map((step, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(0, 229, 255, 0.12)',
                  border: '1px solid rgba(0, 229, 255, 0.3)',
                  color: '#00E5FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  flexShrink: 0
                }}>
                  {idx + 1}
                </div>
                <div style={{ fontSize: '0.925rem', color: '#F5F7FA', paddingTop: '0.3rem' }}>
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Toolbar */}
      <div className="card-glass" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.25rem',
        padding: '2rem'
      }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#F5F7FA', marginBottom: '0.25rem' }}>
            Proceed with {scheme.shortName}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#9AA7B8' }}>
            Calculate your subsidized monthly repayment or find nearby authorized channelizing branches.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => onNavigate('calculator', { scheme })}
            className="btn btn-secondary"
          >
            <Calculator size={16} color="#00E5FF" />
            Calculate Subsidized EMI (Step 03)
          </button>

          <button
            onClick={() => onNavigate('partners', { scheme })}
            className="btn btn-primary"
          >
            <MapPin size={16} />
            Find Channel Partners (Step 04)
          </button>

          <button
            onClick={() => onNavigate('documents', { scheme })}
            className="btn btn-accent"
          >
            <FileCheck size={16} />
            Document Checklist (Step 05)
          </button>
        </div>
      </div>

    </div>
  );
}
