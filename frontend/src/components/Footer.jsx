import React from 'react';
import { Compass, ShieldCheck, ExternalLink, Cpu } from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';

export default function Footer({ language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <footer style={{
      background: '#FBF8F2',
      color: '#687078',
      padding: '3.5rem 0 1.5rem',
      borderTop: '1px solid #E5DCCF',
      marginTop: '5rem',
      position: 'relative'
    }}>
      {/* Top subtle warm dividing line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '10%',
        right: '10%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #E5DCCF, transparent)'
      }}></div>

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem'
        }}>
          {/* Brand & Mandate */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgba(11, 143, 163, 0.1)',
                border: '1px solid rgba(11, 143, 163, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 1px 4px rgba(11, 143, 163, 0.15)'
              }}>
                <Compass size={18} color="#0B8FA3" />
              </div>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#263238', letterSpacing: '-0.01em' }}>
                SC FINANCE NAVIGATOR
              </span>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#687078', lineHeight: 1.6 }}>
              Intelligent Concessional Financial Assistance & Educational Loan Navigation Engine for Scheduled Caste Beneficiaries.
            </p>

            <div style={{
              marginTop: '1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.75rem',
              background: 'rgba(11, 143, 163, 0.08)',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid rgba(11, 143, 163, 0.25)',
              color: '#0B8FA3',
              fontWeight: 600
            }}>
              <ShieldCheck size={13} color="#0B8FA3" />
              <span>Smart India Hackathon 2026</span>
            </div>
          </div>

          {/* Official Portals */}
          <div>
            <h4 style={{ color: '#263238', fontSize: '0.95rem', marginBottom: '1rem', fontWeight: 700 }}>
              Official National Corporations
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li>
                <a href="https://nsfdc.nic.in" target="_blank" rel="noreferrer" style={{ color: '#687078', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#0B8FA3'} onMouseOut={(e) => e.currentTarget.style.color = '#687078'}>
                  NSFDC Portal <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://nskfdc.nic.in" target="_blank" rel="noreferrer" style={{ color: '#687078', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#0B8FA3'} onMouseOut={(e) => e.currentTarget.style.color = '#687078'}>
                  NSKFDC Official Portal <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://standupmitra.in" target="_blank" rel="noreferrer" style={{ color: '#687078', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#0B8FA3'} onMouseOut={(e) => e.currentTarget.style.color = '#687078'}>
                  Stand-Up Mitra Portal <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://socialjustice.gov.in" target="_blank" rel="noreferrer" style={{ color: '#687078', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#0B8FA3'} onMouseOut={(e) => e.currentTarget.style.color = '#687078'}>
                  Ministry of Social Justice & Empowerment <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* System Integrity & Core Rule */}
          <div>
            <h4 style={{ color: '#263238', fontSize: '0.95rem', marginBottom: '1rem', fontWeight: 700 }}>
              Architecture Integrity
            </h4>
            <p style={{ fontSize: '0.825rem', color: '#687078', lineHeight: 1.6 }}>
              All eligibility evaluations are strictly deterministic and powered by verified rule engines. AI models assist in language extraction and accessibility, without overriding sanction rules.
            </p>
            <div style={{ marginTop: '0.85rem', color: '#2E9B68', fontSize: '0.78rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Cpu size={14} color="#2E9B68" /> Zero AI Hallucination Guarantee on Sanctions
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div style={{
          borderTop: '1px solid #E5DCCF',
          paddingTop: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.78rem',
          color: '#687078',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
          <div>
            © 2026 SC Finance Navigator — SIH26092 Prototype. For official guidelines, refer to Ministry Gazette.
          </div>
          <div style={{ color: '#0B8FA3', fontWeight: 600 }}>
            Powered by React, Express, and Firestore
          </div>
        </div>
      </div>
    </footer>
  );
}
