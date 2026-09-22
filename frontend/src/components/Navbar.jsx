import React, { useState } from 'react';
import { 
  Compass, 
  Globe, 
  Sparkles, 
  Landmark, 
  ShieldCheck, 
  Calculator, 
  FileCheck, 
  LayoutDashboard, 
  User, 
  Zap,
  CheckCircle2
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';

export default function Navbar({ activePage, setActivePage, language, setLanguage }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [showProfileModal, setShowProfileModal] = useState(false);

  const navItems = [
    { id: 'home', label: t.navHome, icon: Landmark },
    { id: 'profile', label: 'Find Schemes', icon: Sparkles },
    { id: 'results', label: 'Eligibility', icon: ShieldCheck },
    { id: 'calculator', label: 'EMI Calculator', icon: Calculator },
    { id: 'partners', label: 'Partners', icon: Compass },
    { id: 'guidance', label: 'Guidance', icon: FileCheck },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
  ];

  return (
    <>
      <header style={{
        background: 'rgba(255, 253, 249, 0.94)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid #E5DCCF',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 14px rgba(38, 50, 56, 0.05)'
      }}>
        {/* Top Micro Government / SIH Banner */}
        <div style={{
          background: '#FBF8F2',
          padding: '0.3rem 1.5rem',
          fontSize: '0.74rem',
          color: '#687078',
          borderBottom: '1px solid #E5DCCF',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#0B8FA3',
              boxShadow: '0 0 6px rgba(11, 143, 163, 0.4)',
              display: 'inline-block'
            }}></span>
            <span>SIH 2026 Problem Statement: SIH26092 — Scheduled Caste Welfare Lending Infrastructure</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <span style={{ color: '#0B8FA3', fontWeight: 600 }}>
              Deterministic Rule Engine v2.0
            </span>
            <span style={{ color: '#E5DCCF' }}>|</span>
            <span style={{ color: '#2E9B68', fontWeight: 600 }}>● System Active</span>
          </div>
        </div>

        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4.75rem' }}>
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActivePage('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer' }}
          >
            {/* Geometric Softer Teal Icon */}
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '10px',
              background: 'rgba(11, 143, 163, 0.1)',
              border: '1.5px solid rgba(11, 143, 163, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(11, 143, 163, 0.15)'
            }}>
              <Compass size={24} color="#0B8FA3" />
            </div>

            {/* Brand Text */}
            <div>
              <div style={{
                fontSize: '0.95rem',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '0.08em',
                color: '#263238',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <span style={{ color: '#0B8FA3', fontSize: '0.8rem', letterSpacing: '0.12em' }}>SC</span>
                <span>FINANCE</span>
                <span style={{ fontSize: '0.75rem', color: '#687078', letterSpacing: '0.18em' }}>NAVIGATOR</span>
              </div>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  style={{
                    background: isActive ? 'rgba(11, 143, 163, 0.1)' : 'transparent',
                    color: isActive ? '#0B8FA3' : '#687078',
                    border: isActive ? '1px solid rgba(11, 143, 163, 0.3)' : '1px solid transparent',
                    boxShadow: isActive ? '0 1px 4px rgba(11, 143, 163, 0.12)' : 'none',
                    padding: '0.5rem 0.85rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? 700 : 600,
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <Icon size={15} color={isActive ? '#0B8FA3' : '#687078'} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Selector & Beneficiary Profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            
            {/* Language Selector */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: '#FFFFFF',
              border: '1.5px solid #E5DCCF',
              padding: '0.4rem 0.75rem',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(38, 50, 56, 0.04)'
            }}>
              <Globe size={14} color="#0B8FA3" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#263238',
                  fontFamily: 'inherit',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="en" style={{ background: '#FFFFFF', color: '#263238' }}>English (EN)</option>
                <option value="hi" style={{ background: '#FFFFFF', color: '#263238' }}>हिन्दी (Hindi)</option>
                <option value="ta" style={{ background: '#FFFFFF', color: '#263238' }}>தமிழ் (Tamil)</option>
                <option value="te" style={{ background: '#FFFFFF', color: '#263238' }}>తెలుగు (Telugu)</option>
                <option value="mr" style={{ background: '#FFFFFF', color: '#263238' }}>मराठी (Marathi)</option>
                <option value="bn" style={{ background: '#FFFFFF', color: '#263238' }}>বাংলা (Bengali)</option>
              </select>
            </div>

            {/* Profile Trigger */}
            <button
              onClick={() => setShowProfileModal(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(11, 143, 163, 0.09)',
                border: '1.5px solid rgba(11, 143, 163, 0.28)',
                color: '#0B8FA3',
                padding: '0.45rem 0.85rem',
                borderRadius: '8px',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 1px 4px rgba(11, 143, 163, 0.12)',
                transition: 'all 0.2s'
              }}
            >
              <User size={15} color="#0B8FA3" />
              <span>Beneficiary Portal</span>
            </button>
          </div>

        </div>
      </header>

      {/* Beneficiary Portal Modal */}
      {showProfileModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(38, 50, 56, 0.45)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '1.5rem'
        }}>
          <div className="card-glass" style={{ maxWidth: '460px', width: '100%', padding: '2.25rem', background: '#FFFDF9', border: '1.5px solid #E5DCCF', boxShadow: '0 12px 36px rgba(38, 50, 56, 0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#263238', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={20} color="#0B8FA3" /> Beneficiary Session
              </h3>
              <button 
                onClick={() => setShowProfileModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#687078', fontSize: '1.25rem', cursor: 'pointer', padding: '0.2rem' }}
              >
                ✕
              </button>
            </div>

            <p style={{ fontSize: '0.875rem', color: '#687078', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              Direct access to verified application tracking and digital locker integration for SC beneficiaries.
            </p>

            <div style={{
              background: '#FBF8F2',
              padding: '1.15rem',
              borderRadius: '10px',
              border: '1px solid #E5DCCF',
              marginBottom: '1.5rem',
              fontSize: '0.825rem'
            }}>
              <div style={{ color: '#0B8FA3', fontWeight: 700, marginBottom: '0.35rem' }}>
                Active Verification Mode: Anonymous / Guest
              </div>
              <div style={{ color: '#687078', lineHeight: 1.5 }}>
                Your data stays local during rule matching. No private Aadhaar credentials are transmitted without encrypted consent.
              </div>
            </div>

            <button
              onClick={() => {
                setShowProfileModal(false);
                setActivePage('dashboard');
              }}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.8rem' }}
            >
              Open Beneficiary Dashboard
            </button>
          </div>
        </div>
      )}
    </>
  );
}
