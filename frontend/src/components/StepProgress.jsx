import React from 'react';
import { Search, CheckCircle2, Calculator, MapPin, FileCheck, HelpCircle } from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';

export default function StepProgress({ currentStep = 1, onStepClick, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const steps = [
    { id: 1, page: 'profile', num: '01', title: 'Profile', desc: 'Need & Criteria', icon: Search },
    { id: 2, page: 'results', num: '02', title: 'Eligibility', desc: 'Verified Rules', icon: CheckCircle2 },
    { id: 3, page: 'calculator', num: '03', title: 'Finance', desc: 'Subsidized EMI', icon: Calculator },
    { id: 4, page: 'partners', num: '04', title: 'Partner', desc: 'Authorized Router', icon: MapPin },
    { id: 5, page: 'documents', num: '05', title: 'Documents', desc: 'Dossier Checklist', icon: FileCheck },
    { id: 6, page: 'guidance', num: '06', title: 'Guidance', desc: 'Sanction Roadmap', icon: HelpCircle }
  ];

  return (
    <div style={{
      background: '#FBF8F2',
      borderBottom: '1px solid #E5DCCF',
      padding: '0.85rem 0',
      backdropFilter: 'blur(10px)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '0.75rem',
          alignItems: 'center'
        }}>
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = step.id < currentStep;
            const isCurrent = step.id === currentStep;

            return (
              <div
                key={step.id}
                onClick={() => onStepClick && onStepClick(step.page, step.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '10px',
                  background: isCurrent 
                    ? 'rgba(11, 143, 163, 0.09)' 
                    : isCompleted 
                      ? 'rgba(46, 155, 104, 0.08)' 
                      : '#FFFDF9',
                  border: isCurrent 
                    ? '1.5px solid #0B8FA3' 
                    : isCompleted 
                      ? '1px solid rgba(46, 155, 104, 0.35)' 
                      : '1px solid #E5DCCF',
                  boxShadow: isCurrent 
                    ? '0 2px 8px rgba(11, 143, 163, 0.12)' 
                    : isCompleted 
                      ? '0 1px 4px rgba(46, 155, 104, 0.08)' 
                      : '0 1px 3px rgba(38, 50, 56, 0.03)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  background: isCurrent 
                    ? 'linear-gradient(135deg, #0B8FA3, #19A7B8)' 
                    : isCompleted 
                      ? 'linear-gradient(135deg, #2E9B68, #36b077)' 
                      : '#F6F0E6',
                  color: isCurrent || isCompleted ? '#FFFFFF' : '#687078',
                  boxShadow: isCurrent ? '0 2px 6px rgba(11, 143, 163, 0.25)' : 'none'
                }}>
                  {isCompleted ? <CheckCircle2 size={16} color="#FFFFFF" /> : step.num}
                </div>

                <div style={{ overflow: 'hidden' }}>
                  <div style={{
                    fontSize: '0.825rem',
                    fontWeight: isCurrent ? 800 : 700,
                    color: isCurrent 
                      ? '#0B8FA3' 
                      : isCompleted 
                        ? '#2E9B68' 
                        : '#263238',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                    overflow: 'hidden'
                  }}>
                    {step.title}
                  </div>
                  <div style={{
                    fontSize: '0.7rem',
                    color: '#687078',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                    overflow: 'hidden'
                  }}>
                    {step.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
