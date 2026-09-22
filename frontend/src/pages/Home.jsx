import React, { useEffect, useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Calculator, 
  MapPin, 
  ShieldCheck, 
  FileCheck, 
  HelpCircle, 
  Percent, 
  TrendingUp, 
  CheckCircle2,
  Building2,
  Cpu,
  Layers,
  Zap,
  ArrowDown,
  Lock,
  UserCheck
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';
import { fetchSchemes } from '../services/api';

export default function Home({ onNavigate, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [featuredSchemes, setFeaturedSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchemes()
      .then(res => {
        if (res.success) {
          setFeaturedSchemes(res.data.slice(0, 3));
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const journeySteps = [
    { num: '01', title: 'Profile & Need', desc: 'AI-assisted understanding or structured form', icon: Sparkles, page: 'profile' },
    { num: '02', title: 'Verified Rules', desc: 'Deterministic eligibility without AI bias', icon: CheckCircle2, page: 'profile' },
    { num: '03', title: 'Subsidized EMI', desc: 'Concessional interest & savings calculator', icon: Calculator, page: 'calculator' },
    { num: '04', title: 'Partner Router', desc: 'Authorization verified before distance', icon: MapPin, page: 'partners' },
    { num: '05', title: 'Dossier Checklist', desc: 'Scheme-specific mandatory documents', icon: FileCheck, page: 'guidance' },
    { num: '06', title: 'Sanction Roadmap', desc: 'Direct Benefit Transfer (DBT) milestones', icon: HelpCircle, page: 'guidance' }
  ];

  return (
    <div className="animate-fade-in">
      {/* Light Sandal Hero Section */}
      <section style={{
        position: 'relative',
        padding: '4.5rem 0 5.5rem',
        overflow: 'hidden'
      }}>
        {/* Subtle Ambient Background Warm Bloom */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          left: '25%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(11, 143, 163, 0.06) 0%, rgba(25, 167, 184, 0.02) 50%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 0
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center'
          }}>
            
            {/* Hero Left Column: Headline & Actions */}
            <div>
              {/* Badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(11, 143, 163, 0.09)',
                border: '1px solid rgba(11, 143, 163, 0.28)',
                boxShadow: '0 1px 4px rgba(11, 143, 163, 0.1)',
                padding: '0.35rem 0.85rem',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#0B8FA3',
                marginBottom: '1.5rem'
              }}>
                <Zap size={14} color="#0B8FA3" />
                <span>INTELLIGENT SC CONCESSIONAL LENDING PORTAL</span>
              </div>

              <h1 style={{ fontSize: '3rem', marginBottom: '1.25rem', lineHeight: 1.15, color: '#263238' }}>
                Navigate the <span style={{ color: '#0B8FA3' }}>Right Financial</span> Support.
              </h1>

              <p style={{ fontSize: '1.1rem', color: '#687078', lineHeight: 1.6, marginBottom: '2.25rem' }}>
                Discover suitable concessional finance schemes, verify eligibility, understand repayment, and find authorized Channel Partners — all in one place.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => onNavigate('profile')}
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '1rem' }}
                >
                  <Sparkles size={18} />
                  Find My Scheme
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => onNavigate('guidance')}
                  className="btn btn-secondary"
                  style={{ padding: '0.85rem 1.6rem', fontSize: '0.95rem' }}
                >
                  Explore How It Works
                </button>
              </div>

              {/* Core Principle Tagline */}
              <div style={{
                marginTop: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                fontSize: '0.825rem',
                color: '#687078'
              }}>
                <Cpu size={15} color="#2E9B68" />
                <span>Core Principle: <strong style={{ color: '#263238' }}>AI assists understanding; verified rules determine eligibility.</strong></span>
              </div>
            </div>

            {/* Hero Right Column: Clean Architectural Pipeline Visualization */}
            <div style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <div className="card-glass" style={{
                width: '100%',
                maxWidth: '460px',
                padding: '2rem',
                position: 'relative',
                background: '#FFFDF9',
                border: '1.5px solid #E5DCCF',
                boxShadow: '0 8px 24px rgba(38, 50, 56, 0.07)'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: '#0B8FA3',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>Autonomous Execution Pipeline</span>
                  <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>Live Simulation</span>
                </div>

                {/* Pipeline Flowchart Nodes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                  
                  {/* Node 1: User Profile */}
                  <div style={{
                    background: '#FBF8F2',
                    border: '1px solid #E5DCCF',
                    borderRadius: '12px',
                    padding: '0.85rem 1.15rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 1px 3px rgba(38, 50, 56, 0.04)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(11, 143, 163, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <UserCheck size={16} color="#0B8FA3" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#263238' }}>User Profile Builder</div>
                        <div style={{ fontSize: '0.72rem', color: '#687078' }}>AI / NLP Natural Language Parser</div>
                      </div>
                    </div>
                    <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>Input</span>
                  </div>

                  {/* Flow Arrow */}
                  <div style={{ display: 'flex', justifyContent: 'center', color: '#0B8FA3', margin: '-0.25rem 0' }}>
                    <ArrowDown size={16} />
                  </div>

                  {/* Node 2: Eligibility Rules Engine */}
                  <div style={{
                    background: '#FFFFFF',
                    border: '1.5px solid rgba(46, 155, 104, 0.4)',
                    borderRadius: '12px',
                    padding: '0.85rem 1.15rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 8px rgba(46, 155, 104, 0.08)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(46, 155, 104, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShieldCheck size={16} color="#2E9B68" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#263238' }}>Verified Rule Engine</div>
                        <div style={{ fontSize: '0.72rem', color: '#2E9B68', fontWeight: 600 }}>Income Ceiling & Category Match</div>
                      </div>
                    </div>
                    <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>Deterministic</span>
                  </div>

                  {/* Flow Arrow */}
                  <div style={{ display: 'flex', justifyContent: 'center', color: '#0B8FA3', margin: '-0.25rem 0' }}>
                    <ArrowDown size={16} />
                  </div>

                  {/* Node 3: Scheme Matrix */}
                  <div style={{
                    background: '#FBF8F2',
                    border: '1px solid #E5DCCF',
                    borderRadius: '12px',
                    padding: '0.85rem 1.15rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 1px 3px rgba(38, 50, 56, 0.04)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(11, 143, 163, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Percent size={16} color="#0B8FA3" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#263238' }}>Concessional Scheme</div>
                        <div style={{ fontSize: '0.72rem', color: '#687078' }}>NSFDC / Stand-Up India (3.5% - 6%)</div>
                      </div>
                    </div>
                    <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>Sanction Matrix</span>
                  </div>

                  {/* Flow Arrow */}
                  <div style={{ display: 'flex', justifyContent: 'center', color: '#0B8FA3', margin: '-0.25rem 0' }}>
                    <ArrowDown size={16} />
                  </div>

                  {/* Node 4: Authorized Channel Partner */}
                  <div style={{
                    background: '#FBF8F2',
                    border: '1.5px solid rgba(11, 143, 163, 0.35)',
                    borderRadius: '12px',
                    padding: '0.85rem 1.15rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 8px rgba(11, 143, 163, 0.08)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(11, 143, 163, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <MapPin size={16} color="#0B8FA3" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#263238' }}>Authorized Channel Partner</div>
                        <div style={{ fontSize: '0.72rem', color: '#0B8FA3', fontWeight: 600 }}>Haversine Geodesic Routing</div>
                      </div>
                    </div>
                    <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>Destination</span>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Professional Statistics Bar */}
      <section style={{
        background: '#FBF8F2',
        borderTop: '1px solid #E5DCCF',
        borderBottom: '1px solid #E5DCCF',
        padding: '2.25rem 0'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem'
          }}>
            <div className="card-elevated" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: '#FFFFFF', border: '1px solid #E5DCCF', boxShadow: '0 2px 8px rgba(38, 50, 56, 0.04)' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(46, 155, 104, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Percent size={22} color="#2E9B68" />
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#2E9B68' }}>
                  3.5% - 6% p.a.
                </div>
                <div style={{ fontSize: '0.78rem', color: '#687078' }}>
                  Subsidized Interest Rates
                </div>
              </div>
            </div>

            <div className="card-elevated" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: '#FFFFFF', border: '1px solid #E5DCCF', boxShadow: '0 2px 8px rgba(38, 50, 56, 0.04)' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(11, 143, 163, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TrendingUp size={22} color="#0B8FA3" />
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0B8FA3' }}>
                  Up to ₹50 Lakhs
                </div>
                <div style={{ fontSize: '0.78rem', color: '#687078' }}>
                  Concessional Term Assistance
                </div>
              </div>
            </div>

            <div className="card-elevated" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: '#FFFFFF', border: '1px solid #E5DCCF', boxShadow: '0 2px 8px rgba(38, 50, 56, 0.04)' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(197, 138, 50, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Building2 size={22} color="#C58A32" />
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#C58A32' }}>
                  4 Partner Types
                </div>
                <div style={{ fontSize: '0.78rem', color: '#687078' }}>
                  SCAs, PSBs, RRBs & MFIs
                </div>
              </div>
            </div>

            <div className="card-elevated" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: '#FFFFFF', border: '1px solid #E5DCCF', boxShadow: '0 2px 8px rgba(38, 50, 56, 0.04)' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(11, 143, 163, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={22} color="#0B8FA3" />
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#263238' }}>
                  100% Deterministic
                </div>
                <div style={{ fontSize: '0.78rem', color: '#687078' }}>
                  Zero-Hallucination Rules
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Stage User Journey Section */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem' }}>
            <span className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
              Complete Beneficiary Lifecycle
            </span>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '0.75rem', color: '#263238' }}>
              End-to-End Navigation Architecture
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#687078' }}>
              A structured, transparent roadmap from initial requirement parsing to authorized branch routing and dossier preparation.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem'
          }}>
            {journeySteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div 
                  key={idx}
                  onClick={() => onNavigate(step.page)}
                  className="card"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1.25rem',
                    cursor: 'pointer',
                    background: '#FFFDF9',
                    border: '1px solid #E5DCCF'
                  }}
                >
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 900,
                    color: 'rgba(11, 143, 163, 0.25)',
                    lineHeight: 1,
                    fontFamily: 'var(--font-mono)'
                  }}>
                    {step.num}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'inline-flex',
                      padding: '0.45rem',
                      borderRadius: '8px',
                      background: 'rgba(11, 143, 163, 0.08)',
                      color: '#0B8FA3',
                      marginBottom: '0.5rem'
                    }}>
                      <Icon size={18} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', color: '#263238', marginBottom: '0.35rem' }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#687078' }}>
                      {step.desc}
                    </p>
                  </div>
                  <ArrowRight size={18} color="#687078" style={{ alignSelf: 'center' }} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Verified Scheme Cards */}
      <section style={{
        background: '#FBF8F2',
        padding: '5rem 0',
        borderTop: '1px solid #E5DCCF',
        borderBottom: '1px solid #E5DCCF'
      }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>
                Verified Scheme Repository
              </span>
              <h2 style={{ fontSize: '2.25rem', color: '#263238' }}>Featured Concessional Assistance Schemes</h2>
            </div>
            <button
              onClick={() => onNavigate('profile')}
              className="btn btn-outline-cyan"
            >
              Explore All Schemes <ArrowRight size={16} />
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.75rem'
          }}>
            {loading ? (
              <p style={{ color: '#687078' }}>Loading verified schemes...</p>
            ) : (
              featuredSchemes.map((scheme) => (
                <div key={scheme.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFFDF9', border: '1px solid #E5DCCF' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span className="badge badge-success">
                        {scheme.interestRate}% Concessional Interest
                      </span>
                      <span className="badge badge-cyan">
                        {scheme.shortName}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#263238' }}>
                      {scheme.schemeName}
                    </h3>

                    <p style={{ fontSize: '0.85rem', color: '#687078', marginBottom: '1.25rem', lineClamp: 3, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {scheme.description}
                    </p>

                    <div style={{
                      background: '#FBF8F2',
                      border: '1px solid #E5DCCF',
                      padding: '0.85rem',
                      borderRadius: '10px',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.75rem',
                      fontSize: '0.8rem',
                      marginBottom: '1.5rem'
                    }}>
                      <div>
                        <div style={{ color: '#687078', fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 600 }}>Max Assistance</div>
                        <div style={{ fontWeight: 800, color: '#0B8FA3', fontSize: '1rem' }}>
                          ₹{(scheme.maximumLoanAmount / 100000).toFixed(1)} Lakhs
                        </div>
                      </div>
                      <div>
                        <div style={{ color: '#687078', fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 600 }}>Max Tenure</div>
                        <div style={{ fontWeight: 800, color: '#263238', fontSize: '1rem' }}>
                          {scheme.tenureYears} Years
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.65rem' }}>
                    <button
                      onClick={() => onNavigate('profile', { selectedSchemeId: scheme.id })}
                      className="btn btn-primary"
                      style={{ flex: 1, fontSize: '0.85rem' }}
                    >
                      Check Eligibility
                    </button>
                    <button
                      onClick={() => onNavigate('calculator', { scheme })}
                      className="btn btn-secondary"
                      style={{ padding: '0.65rem', fontSize: '0.85rem' }}
                      title="Calculate EMI"
                    >
                      <Calculator size={18} color="#0B8FA3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Key Innovation: Channel Partner Router Architecture */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="card-glass" style={{
            padding: '3.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
            background: '#FFFDF9',
            border: '1.5px solid #E5DCCF',
            boxShadow: '0 8px 28px rgba(38, 50, 56, 0.06)'
          }}>
            <div>
              <span className="badge badge-cyan" style={{ marginBottom: '1rem' }}>
                Key SIH Innovation
              </span>
              <h2 style={{ fontSize: '2.4rem', marginBottom: '1rem', lineHeight: 1.2, color: '#263238' }}>
                Intelligent Channel Partner Router
              </h2>
              <p style={{ color: '#687078', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                We do NOT simply recommend the nearest bank. A commercial branch 500 meters away that is <strong>not authorized</strong> for your selected SC scheme will only waste your time. Our router validates scheme authorization, partner type (SCA / PSB / RRB / MFI), and service coverage first, then computes geodesic Haversine distance.
              </p>

              <button
                onClick={() => onNavigate('partners')}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.75rem' }}
              >
                Test Partner Router <ArrowRight size={18} />
              </button>
            </div>

            {/* Tactical Pipeline Preview */}
            <div style={{
              background: '#FBF8F2',
              border: '1px solid #E5DCCF',
              borderRadius: '16px',
              padding: '1.75rem'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0B8FA3', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Geospatial Routing Architecture
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ background: '#FFFFFF', border: '1px solid #E5DCCF', padding: '0.65rem 0.9rem', borderRadius: '8px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#263238' }}>
                  <span style={{ color: '#0B8FA3', fontWeight: 800 }}>1.</span> User Location & Beneficiary District
                </div>
                <div style={{ background: '#FFFFFF', border: '1px solid #E5DCCF', padding: '0.65rem 0.9rem', borderRadius: '8px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#263238' }}>
                  <span style={{ color: '#0B8FA3', fontWeight: 800 }}>2.</span> Selected Scheme ID & Mandate
                </div>
                <div style={{ background: 'rgba(11, 143, 163, 0.08)', border: '1px solid rgba(11, 143, 163, 0.3)', padding: '0.65rem 0.9rem', borderRadius: '8px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#263238' }}>
                  <span style={{ color: '#0B8FA3', fontWeight: 800 }}>3.</span> Check Scheme Authorization (SCA / PSB / RRB / MFI)
                </div>
                <div style={{ background: '#FFFFFF', border: '1px solid #E5DCCF', padding: '0.65rem 0.9rem', borderRadius: '8px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#263238' }}>
                  <span style={{ color: '#0B8FA3', fontWeight: 800 }}>4.</span> Branch Active Status & State Coverage
                </div>
                <div style={{ background: 'rgba(46, 155, 104, 0.08)', border: '1px solid rgba(46, 155, 104, 0.3)', padding: '0.65rem 0.9rem', borderRadius: '8px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#263238' }}>
                  <span style={{ color: '#2E9B68', fontWeight: 800 }}>5.</span> Haversine Distance & Authorized Route Recommendation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
