import React, { useState } from 'react';
import { 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  PhoneCall, 
  CheckSquare, 
  Square,
  Award,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';

export default function ApplicationGuidance({ scheme, partner, onNavigate, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const [milestones, setMilestones] = useState({
    1: true,
    2: true,
    3: false,
    4: false,
    5: false,
    6: false
  });

  const toggleMilestone = (stepNum) => {
    setMilestones(prev => ({ ...prev, [stepNum]: !prev[stepNum] }));
  };

  const steps = [
    {
      step: 1,
      num: '01',
      title: "Confirm Eligibility & Verified Rules",
      desc: "Verify that your annual family income is within ₹3.0 Lakhs (or applicable ceiling) and your social category certificate is active.",
      actionText: "Check Rule Engine",
      actionPage: "profile"
    },
    {
      step: 2,
      num: '02',
      title: "Review Scheme Financial Matrix & EMI",
      desc: "Ensure you understand your monthly repayment commitment, concessional interest subvention, and moratorium holiday period.",
      actionText: "Open Repayment Calculator",
      actionPage: "calculator"
    },
    {
      step: 3,
      num: '03',
      title: "Assemble Scheme-Specific Document Dossier",
      desc: "Collect Caste Certificate, Family Income Certificate, Aadhaar, Bank Statement, and a simple Project Report / Proforma Invoice.",
      actionText: "View Document Checklist",
      actionPage: "documents"
    },
    {
      step: 4,
      num: '04',
      title: "Find Authorized Channel Partner (SCA / Bank)",
      desc: "Do not visit unauthorized branches. Locate your designated State Channelizing Agency (SCA) district manager or nominated PSB/RRB branch.",
      actionText: "View Authorized Partners",
      actionPage: "partners"
    },
    {
      step: 5,
      num: '05',
      title: "Submit Application via Online Portal or District Office",
      desc: "Fill the prescribed single-window form. Request a signed acknowledgment receipt and provisional application tracking ID.",
      actionText: "Visit Portal / Branch",
      actionPage: null
    },
    {
      step: 6,
      num: '06',
      title: "Field Verification & Direct Benefit Subsidy Credit",
      desc: "District committee verifies business premises. Upon sanction, loan amount and government capital subsidy are directly credited via DBT to your linked bank account.",
      actionText: "Track Progress",
      actionPage: 'dashboard'
    }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ maxWidth: '840px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
        <span className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
          Step 06: Milestone Roadmap & Sanction Tracking
        </span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
          Your Path to Concessional Sanction
        </h1>
        <p style={{ fontSize: '1rem', color: '#9AA7B8' }}>
          Follow these structured milestones to successfully navigate application submission, branch appraisal, and direct subsidy credit (DBT).
        </p>
      </div>

      <div style={{
        maxWidth: '1020px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '2.5rem',
        alignItems: 'flex-start'
      }}>
        
        {/* Left: 6-Step Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
          {steps.map((s) => {
            const isDone = milestones[s.step];

            return (
              <div 
                key={s.step}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.25rem',
                  background: isDone ? 'rgba(53, 229, 140, 0.05)' : 'var(--bg-card)',
                  borderColor: isDone ? 'rgba(53, 229, 140, 0.4)' : 'var(--border-cyan-subtle)',
                  boxShadow: isDone ? '0 0 20px rgba(53, 229, 140, 0.08)' : 'none'
                }}
              >
                <div style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: isDone ? '#35E58C' : '#627285',
                  fontFamily: 'var(--font-mono)',
                  lineHeight: 1,
                  paddingTop: '0.2rem'
                }}>
                  {s.num}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <h3 style={{ fontSize: '1.1rem', color: isDone ? '#35E58C' : '#F5F7FA' }}>
                      {s.title}
                    </h3>
                    <button
                      onClick={() => toggleMilestone(s.step)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        color: isDone ? '#35E58C' : '#627285'
                      }}
                      title="Toggle milestone status"
                    >
                      {isDone ? <CheckSquare size={20} color="#35E58C" /> : <Square size={20} />}
                    </button>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: '#9AA7B8', marginBottom: '0.85rem', lineHeight: 1.5 }}>
                    {s.desc}
                  </p>

                  {s.actionPage && (
                    <button
                      onClick={() => onNavigate(s.actionPage)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#00E5FF',
                        fontSize: '0.825rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: 0
                      }}
                    >
                      {s.actionText} <ArrowRight size={13} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Advisory & Official Contacts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          
          <div className="card-glass" style={{
            padding: '2rem',
            border: '1.5px solid rgba(0, 229, 255, 0.25)'
          }}>
            <h3 style={{ color: '#F5F7FA', fontSize: '1.2rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <Award size={20} color="#00E5FF" />
              Essential Beneficiary Advisories
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem', color: '#9AA7B8' }}>
              <div>
                <strong style={{ color: '#00E5FF' }}>1. Zero Middlemen / Agents:</strong> All government welfare loans and subsidies are processed transparently and free of charge. Never pay any fee or commission.
              </div>
              <div>
                <strong style={{ color: '#00E5FF' }}>2. Direct Benefit Transfer:</strong> Ensure your savings account is seeded with Aadhaar to receive capital subsidies without delay.
              </div>
              <div>
                <strong style={{ color: '#00E5FF' }}>3. Free EDP Training:</strong> Most State SC Corporations provide 1-week free technical & management training upon loan sanction.
              </div>
            </div>
          </div>

          {/* Helpline */}
          <div className="card">
            <h4 style={{ fontSize: '1.05rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F5F7FA' }}>
              <PhoneCall size={18} color="#35E58C" />
              National SC Welfare Helpline
            </h4>
            <div style={{ fontSize: '0.85rem', color: '#9AA7B8', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div><strong>NSFDC Toll-Free:</strong> <span style={{ color: '#00E5FF' }}>1800 11 0396</span></div>
              <div><strong>National Portal:</strong> standupmitra.in</div>
              <div><strong>Email Support:</strong> support.nsfdc@nic.in</div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('dashboard')}
            className="btn btn-primary"
            style={{ padding: '0.85rem', fontSize: '0.95rem' }}
          >
            View Beneficiary Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}
