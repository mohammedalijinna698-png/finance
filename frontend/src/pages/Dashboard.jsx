import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  FileCheck, 
  Percent, 
  TrendingUp, 
  ArrowRight, 
  ShieldCheck, 
  User, 
  Building2, 
  Calculator,
  Bookmark,
  Clock
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';
import { fetchSchemes, fetchPartners } from '../services/api';

export default function Dashboard({ userProfile, matchData, onNavigate, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [schemes, setSchemes] = useState([]);
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    fetchSchemes().then(res => {
      if (res.success) setSchemes(res.data);
    });
    fetchPartners().then(res => {
      if (res.success) setPartners(res.data);
    });
  }, []);

  const eligibleCount = matchData?.eligibleCount || 4;
  const totalEvaluated = matchData?.totalEvaluated || 6;
  const profilePercent = 85;

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Dashboard Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.25rem' }}>
        <div>
          <span className="badge badge-cyan" style={{ marginBottom: '0.65rem' }}>
            <LayoutDashboard size={14} /> Beneficiary Workspace
          </span>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.4rem' }}>
            Beneficiary Control Dashboard
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#9AA7B8' }}>
            Real-time status of your verified profile, matched concessional schemes, and partner routing.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={() => onNavigate('profile')}
            className="btn btn-primary"
            style={{ fontSize: '0.85rem' }}
          >
            <Sparkles size={16} /> Update Need Profile
          </button>
        </div>
      </div>

      {/* Top 4 Glowing Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2.5rem'
      }}>
        
        {/* Stat 1: Profile Completion */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#9AA7B8', textTransform: 'uppercase', fontWeight: 700 }}>
              Profile Completion
            </span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(0, 229, 255, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={16} color="#00E5FF" />
            </div>
          </div>
          <div style={{ fontSize: '2.25rem', fontWeight: 900, color: '#00E5FF', fontFamily: 'var(--font-mono)', lineHeight: 1.1 }}>
            {profilePercent}%
          </div>
          <div style={{ fontSize: '0.75rem', color: '#35E58C', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <CheckCircle2 size={13} /> Caste & Income parameters verified
          </div>
        </div>

        {/* Stat 2: Eligible Schemes */}
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #35E58C' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#9AA7B8', textTransform: 'uppercase', fontWeight: 700 }}>
              Eligible Schemes
            </span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(53, 229, 140, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={16} color="#35E58C" />
            </div>
          </div>
          <div style={{ fontSize: '2.25rem', fontWeight: 900, color: '#35E58C', fontFamily: 'var(--font-mono)', lineHeight: 1.1 }}>
            {eligibleCount}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#9AA7B8', marginTop: '0.5rem' }}>
            Out of {totalEvaluated} government schemes tested
          </div>
        </div>

        {/* Stat 3: Authorized Partners */}
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #00A8FF' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#9AA7B8', textTransform: 'uppercase', fontWeight: 700 }}>
              Authorized Partners
            </span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(0, 168, 255, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Compass size={16} color="#00A8FF" />
            </div>
          </div>
          <div style={{ fontSize: '2.25rem', fontWeight: 900, color: '#00E5FF', fontFamily: 'var(--font-mono)', lineHeight: 1.1 }}>
            {partners.length || 4}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#9AA7B8', marginTop: '0.5rem' }}>
            Within active state jurisdiction
          </div>
        </div>

        {/* Stat 4: Application Readiness */}
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #FFB84D' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#9AA7B8', textTransform: 'uppercase', fontWeight: 700 }}>
              Dossier Readiness
            </span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255, 184, 77, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileCheck size={16} color="#FFB84D" />
            </div>
          </div>
          <div style={{ fontSize: '2.25rem', fontWeight: 900, color: '#FFB84D', fontFamily: 'var(--font-mono)', lineHeight: 1.1 }}>
            Step 3 of 6
          </div>
          <div style={{ fontSize: '0.75rem', color: '#9AA7B8', marginTop: '0.5rem' }}>
            Document collection stage
          </div>
        </div>

      </div>

      {/* Main Grid: Matched Schemes vs Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
        
        {/* Left: Matched & Eligible Concessional Schemes */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#F5F7FA' }}>
              Verified Matched Schemes
            </h3>
            <button
              onClick={() => onNavigate('results')}
              style={{ background: 'transparent', border: 'none', color: '#00E5FF', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
            >
              View All ({schemes.length}) →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {schemes.slice(0, 3).map(s => (
              <div key={s.id} style={{
                background: '#0B1220',
                border: '1px solid rgba(0, 229, 255, 0.18)',
                borderRadius: '12px',
                padding: '1.15rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.25rem' }}>
                    <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>
                      {s.interestRate}% Interest
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#9AA7B8' }}>{s.shortName}</span>
                  </div>
                  <h4 style={{ fontSize: '0.95rem', color: '#F5F7FA', marginBottom: '0.25rem' }}>
                    {s.schemeName}
                  </h4>
                  <div style={{ fontSize: '0.78rem', color: '#00E5FF' }}>
                    Max: ₹{(s.maximumLoanAmount / 100000).toFixed(1)} Lakhs • {s.tenureYears} yrs tenure
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('calculator', { scheme: s })}
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 0.85rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                >
                  <Calculator size={14} color="#00E5FF" /> Calculate EMI
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: User Profile Status & Roadmap */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Active Profile Summary */}
          <div className="card-glass" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', color: '#F5F7FA', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={18} color="#00E5FF" /> Active Profile Parameters
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <span style={{ color: '#9AA7B8' }}>Social Category</span>
                <strong style={{ color: '#35E58C' }}>Scheduled Caste (SC)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <span style={{ color: '#9AA7B8' }}>Family Income</span>
                <strong style={{ color: '#F5F7FA' }}>₹{(Number(userProfile?.annualIncome || 250000) / 100000).toFixed(2)} Lakhs p.a.</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <span style={{ color: '#9AA7B8' }}>Loan Requirement</span>
                <strong style={{ color: '#00E5FF' }}>₹{(Number(userProfile?.projectCost || 400000) / 100000).toFixed(2)} Lakhs</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#9AA7B8' }}>Location Hub</span>
                <strong style={{ color: '#F5F7FA' }}>{userProfile?.location || 'Lucknow, Uttar Pradesh'}</strong>
              </div>
            </div>
          </div>

          {/* Quick Launch Actions */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              onClick={() => onNavigate('partners')}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Compass size={16} /> Route Authorized Partners
              </span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onNavigate('documents')}
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileCheck size={16} color="#35E58C" /> Prepare Document Dossier
              </span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onNavigate('guidance')}
              className="btn btn-outline-cyan"
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={16} /> View Sanction Milestones
              </span>
              <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
