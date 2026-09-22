import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Calculator, 
  MapPin, 
  FileCheck, 
  Info, 
  RotateCcw,
  Percent,
  Clock,
  ShieldCheck,
  Building2,
  Sparkles
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';

export default function SchemeResults({ 
  profile, 
  matchData, 
  onSelectScheme, 
  onNavigate, 
  language = 'en' 
}) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [filter, setFilter] = useState('ELIGIBLE'); // 'ALL', 'ELIGIBLE', 'NOT_ELIGIBLE'

  const allEvaluations = matchData?.allEvaluations || [];
  const eligibleSchemes = matchData?.eligibleSchemes || [];
  const nonEligibleSchemes = matchData?.nonEligibleSchemes || [];

  const displayedList = filter === 'ALL' 
    ? allEvaluations 
    : filter === 'ELIGIBLE' 
      ? eligibleSchemes 
      : nonEligibleSchemes;

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Header & Meta Summary */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '2.5rem',
        flexWrap: 'wrap',
        gap: '1.25rem'
      }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: '0.65rem' }}>
            <ShieldCheck size={14} />
            Step 02: Verified Rule Engine Results
          </span>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem', color: '#263238' }}>
            Scheme Matching & Eligibility Verification
          </h1>
          <p style={{ fontSize: '0.925rem', color: '#687078' }}>
            Computed by deterministic rules for profile: 
            <strong style={{ color: '#0B8FA3' }}> {profile?.category} Category</strong>, 
            <strong style={{ color: '#263238' }}> ₹{(Number(profile?.annualIncome) / 100000).toFixed(1)} Lakh Income</strong>, 
            <strong style={{ color: '#263238' }}> {profile?.location}</strong>.
          </p>
        </div>

        <button
          onClick={() => onNavigate('profile')}
          className="btn btn-secondary"
          style={{ fontSize: '0.85rem' }}
        >
          <RotateCcw size={15} /> Modify Profile
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: '0.75rem',
        borderBottom: '1px solid #E5DCCF',
        paddingBottom: '0.85rem',
        marginBottom: '2.25rem',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => setFilter('ELIGIBLE')}
          style={{
            background: filter === 'ELIGIBLE' ? 'linear-gradient(135deg, #0B8FA3, #19A7B8)' : '#FFFDF9',
            color: filter === 'ELIGIBLE' ? '#FFFFFF' : '#687078',
            border: filter === 'ELIGIBLE' ? '1px solid #0B8FA3' : '1px solid #E5DCCF',
            boxShadow: filter === 'ELIGIBLE' ? '0 2px 8px rgba(11, 143, 163, 0.25)' : 'none',
            padding: '0.55rem 1.4rem',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.875rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s'
          }}
        >
          Eligible Schemes ({eligibleSchemes.length})
        </button>

        <button
          onClick={() => setFilter('ALL')}
          style={{
            background: filter === 'ALL' ? 'linear-gradient(135deg, #0B8FA3, #19A7B8)' : '#FFFDF9',
            color: filter === 'ALL' ? '#FFFFFF' : '#687078',
            border: filter === 'ALL' ? '1px solid #0B8FA3' : '1px solid #E5DCCF',
            padding: '0.55rem 1.4rem',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          All Evaluated Schemes ({allEvaluations.length})
        </button>

        <button
          onClick={() => setFilter('NOT_ELIGIBLE')}
          style={{
            background: filter === 'NOT_ELIGIBLE' ? 'linear-gradient(135deg, #0B8FA3, #19A7B8)' : '#FFFDF9',
            color: filter === 'NOT_ELIGIBLE' ? '#FFFFFF' : '#687078',
            border: filter === 'NOT_ELIGIBLE' ? '1px solid #0B8FA3' : '1px solid #E5DCCF',
            padding: '0.55rem 1.4rem',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Not Eligible ({nonEligibleSchemes.length})
        </button>
      </div>

      {/* Results List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        {displayedList.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3.5rem', background: '#FFFDF9', border: '1px solid #E5DCCF' }}>
            <Info size={40} color="#687078" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ color: '#263238' }}>No schemes match the selected filter</h3>
            <p style={{ color: '#687078' }}>Try modifying your income or loan requirement in the profile builder.</p>
          </div>
        ) : (
          displayedList.map(({ scheme, eligibility }) => {
            const isEligible = eligibility.isEligible;
            const criteria = eligibility.criteriaBreakdown || {};

            return (
              <div 
                key={scheme.id}
                className="card"
                style={{
                  background: '#FFFDF9',
                  border: '1px solid #E5DCCF',
                  borderLeft: isEligible 
                    ? '5px solid #2E9B68' 
                    : '5px solid #C95C5C',
                  padding: '2rem',
                  boxShadow: isEligible ? '0 2px 12px rgba(46, 155, 104, 0.08)' : '0 2px 8px rgba(38, 50, 56, 0.04)'
                }}
              >
                {/* Scheme Top Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                      <span className={`badge ${isEligible ? 'badge-success' : 'badge-danger'}`}>
                        {isEligible ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                        {eligibility.status}
                      </span>
                      <span className="badge badge-cyan">
                        {scheme.organization}
                      </span>
                      <span className="badge badge-blue">
                        Match Score: {eligibility.matchScore}%
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.45rem', color: '#263238', marginBottom: '0.25rem' }}>
                      {scheme.schemeName}
                    </h2>
                  </div>

                  {/* Financial Glance */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    background: '#FBF8F2',
                    border: '1px solid #E5DCCF',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '12px'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.7rem', color: '#687078', textTransform: 'uppercase', fontWeight: 600 }}>Subsidized Rate</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#2E9B68' }}>
                        {scheme.interestRate}% p.a.
                      </div>
                    </div>
                    <div style={{ width: '1px', height: '32px', background: '#E5DCCF' }}></div>
                    <div>
                      <div style={{ fontSize: '0.7rem', color: '#687078', textTransform: 'uppercase', fontWeight: 600 }}>Max Limit</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0B8FA3' }}>
                        ₹{(scheme.maximumLoanAmount / 100000).toFixed(1)} L
                      </div>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.925rem', color: '#687078', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {scheme.description}
                </p>

                {/* Verified Rule Checks Grid (The 'WHY') */}
                <div style={{
                  background: isEligible ? 'rgba(46, 155, 104, 0.05)' : 'rgba(201, 92, 92, 0.05)',
                  border: isEligible ? '1px solid rgba(46, 155, 104, 0.25)' : '1px solid rgba(201, 92, 92, 0.25)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  marginBottom: '1.75rem'
                }}>
                  <div style={{
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: isEligible ? '#2E9B68' : '#C95C5C',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <ShieldCheck size={16} />
                    Verified Rule Engine Breakdown:
                  </div>

                  {/* 4 Core Deterministic Rule Checks */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '0.75rem',
                    marginBottom: '0.75rem'
                  }}>
                    <div style={{ background: '#FFFFFF', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #E5DCCF', fontSize: '0.8rem' }}>
                      <span style={{ color: '#687078' }}>Income: </span>
                      <strong style={{ color: criteria.incomeLimit?.status === 'PASS' ? '#2E9B68' : '#C95C5C' }}>
                        {criteria.incomeLimit?.status === 'PASS' ? '✓ Within permitted range' : '✗ Exceeds ceiling'}
                      </strong>
                    </div>

                    <div style={{ background: '#FFFFFF', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #E5DCCF', fontSize: '0.8rem' }}>
                      <span style={{ color: '#687078' }}>Purpose: </span>
                      <strong style={{ color: criteria.purposeMatch?.status === 'PASS' ? '#2E9B68' : '#C95C5C' }}>
                        {criteria.purposeMatch?.status === 'PASS' ? '✓ Supported' : '✗ Mismatch'}
                      </strong>
                    </div>

                    <div style={{ background: '#FFFFFF', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #E5DCCF', fontSize: '0.8rem' }}>
                      <span style={{ color: '#687078' }}>Project Cost: </span>
                      <strong style={{ color: criteria.projectCost?.status === 'PASS' ? '#2E9B68' : '#C58A32' }}>
                        {criteria.projectCost?.status === 'PASS' ? '✓ Within limit' : '⚠ Verified'}
                      </strong>
                    </div>

                    <div style={{ background: '#FFFFFF', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #E5DCCF', fontSize: '0.8rem' }}>
                      <span style={{ color: '#687078' }}>Category: </span>
                      <strong style={{ color: criteria.casteCategory?.status === 'PASS' ? '#2E9B68' : '#C95C5C' }}>
                        {criteria.casteCategory?.status === 'PASS' ? '✓ Applicable (SC)' : '✗ Not Applicable'}
                      </strong>
                    </div>
                  </div>

                  {/* Summary list */}
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.825rem', color: isEligible ? '#2E9B68' : '#C95C5C', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {(isEligible ? eligibility.reasons : eligibility.failures).map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

                {/* Scheme Specs Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '0.75rem',
                  fontSize: '0.825rem',
                  marginBottom: '1.5rem',
                  background: '#FBF8F2',
                  border: '1px solid #E5DCCF',
                  padding: '1rem',
                  borderRadius: '10px'
                }}>
                  <div>
                    <span style={{ color: '#687078' }}>Income Ceiling: </span>
                    <strong style={{ color: '#263238' }}>{scheme.maximumIncome === Infinity ? 'No Ceiling' : `Up to ₹${(scheme.maximumIncome / 100000).toFixed(1)} L/yr`}</strong>
                  </div>
                  <div>
                    <span style={{ color: '#687078' }}>Max Tenure: </span>
                    <strong style={{ color: '#263238' }}>{scheme.tenureYears} Years</strong>
                  </div>
                  <div>
                    <span style={{ color: '#687078' }}>Moratorium: </span>
                    <strong style={{ color: '#0B8FA3' }}>{scheme.moratorium} Months</strong>
                  </div>
                  <div>
                    <span style={{ color: '#687078' }}>Authorized Channels: </span>
                    <strong style={{ color: '#2E9B68' }}>{scheme.authorizedPartnerTypes.join(', ')}</strong>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                  borderTop: '1px solid #E5DCCF',
                  paddingTop: '1.5rem'
                }}>
                  <button
                    onClick={() => {
                      onSelectScheme(scheme);
                      onNavigate('details', { scheme, eligibility });
                    }}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.85rem' }}
                  >
                    View Scheme Details
                  </button>

                  <button
                    onClick={() => {
                      onSelectScheme(scheme);
                      onNavigate('calculator', { 
                        scheme,
                        initialPrincipal: profile?.projectCost || scheme.minimumLoanAmount,
                        initialRate: scheme.interestRate,
                        initialTenure: scheme.tenureYears,
                        initialMoratorium: scheme.moratorium
                      });
                    }}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.85rem' }}
                  >
                    <Calculator size={15} color="#0B8FA3" />
                    Calculate Subsidized EMI (Step 03)
                  </button>

                  <button
                    onClick={() => {
                      onSelectScheme(scheme);
                      onNavigate('partners', { 
                        scheme, 
                        userLocation: {
                          state: profile?.state || 'Uttar Pradesh',
                          district: profile?.district || 'Lucknow',
                          lat: 26.8467,
                          lng: 80.9462
                        }
                      });
                    }}
                    className="btn btn-primary"
                    style={{ fontSize: '0.85rem' }}
                  >
                    <MapPin size={15} />
                    Route Authorized Partners (Step 04)
                  </button>

                  <button
                    onClick={() => {
                      onSelectScheme(scheme);
                      onNavigate('documents', { scheme });
                    }}
                    className="btn btn-outline-cyan"
                    style={{ fontSize: '0.85rem' }}
                  >
                    <FileCheck size={15} />
                    Checklist (Step 05)
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
