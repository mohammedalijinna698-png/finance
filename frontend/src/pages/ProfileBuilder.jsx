import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  CheckCircle2, 
  ArrowRight, 
  User, 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Layers, 
  ShieldAlert,
  HelpCircle,
  Cpu,
  Mic,
  Sliders,
  ShieldCheck
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';
import { parseAiProfile, matchAllSchemes } from '../services/api';

export default function ProfileBuilder({ onEligibilityChecked, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // AI Prompt State
  const [naturalPrompt, setNaturalPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState('');

  // Structured Profile State
  const [profile, setProfile] = useState({
    category: 'SC',
    annualIncome: '250000',
    purpose: 'business',
    projectCost: '400000',
    gender: 'ALL',
    education: 'graduate',
    businessType: 'services',
    location: 'Lucknow, Uttar Pradesh',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    age: '28'
  });

  const [submitting, setSubmitting] = useState(false);

  // Handle AI Natural Language Extraction
  const handleAiExtract = async () => {
    if (!naturalPrompt.trim()) return;
    setAiLoading(true);
    setAiMessage('');

    try {
      const res = await parseAiProfile(naturalPrompt);
      if (res.success && res.data.parsedProfile) {
        const parsed = res.data.parsedProfile;
        setProfile(prev => ({
          ...prev,
          purpose: parsed.purpose || prev.purpose,
          projectCost: parsed.projectCost ? String(parsed.projectCost) : prev.projectCost,
          annualIncome: parsed.annualIncome ? String(parsed.annualIncome) : prev.annualIncome,
          category: parsed.category || prev.category,
          gender: parsed.gender || prev.gender,
          location: parsed.location || prev.location,
          state: parsed.state || prev.state,
          district: parsed.district || prev.district,
          businessType: parsed.businessType || prev.businessType
        }));
        setAiMessage(res.data.summaryMessage);
      }
    } catch (err) {
      console.error(err);
      setAiMessage('Could not extract details automatically. You can fill the fields directly below.');
    } finally {
      setAiLoading(false);
    }
  };

  // Submit profile to Rule Engine
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setSubmitting(true);

    try {
      const res = await matchAllSchemes(profile);
      if (res.success) {
        onEligibilityChecked({
          profile,
          matchData: res.data
        });
      }
    } catch (err) {
      console.error(err);
      alert('Error running eligibility engine: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Page Header */}
      <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
        <span className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
          Step 01: Requirement Discovery
        </span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem', color: '#263238' }}>
          Tell Us What You Need
        </h1>
        <p style={{ fontSize: '1rem', color: '#687078' }}>
          Describe your requirement naturally or fine-tune the structured parameters. Our <strong style={{ color: '#263238' }}>Verified Rule Engine</strong> will evaluate your eligibility without subjective AI bias.
        </p>
      </div>

      <div style={{ maxWidth: '920px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Method 1: AI-assisted natural language understanding */}
        <div className="card-glass" style={{
          padding: '2rem',
          background: '#FFFDF9',
          border: '1.5px solid #E5DCCF',
          boxShadow: '0 4px 18px rgba(38, 50, 56, 0.05)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(11, 143, 163, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mic size={18} color="#0B8FA3" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', color: '#263238' }}>
                  Describe your requirement in your own words
                </h3>
                <div style={{ fontSize: '0.75rem', color: '#687078' }}>
                  Type in English, Hindi or regional terms (e.g. lakh, silai, dairy farm)
                </div>
              </div>
            </div>

            <span className="badge badge-blue" style={{ fontSize: '0.7rem' }}>
              <Cpu size={12} color="#0B8FA3" /> AI-assisted profile understanding
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={naturalPrompt}
              onChange={(e) => setNaturalPrompt(e.target.value)}
              placeholder="e.g., I need ₹4 lakh for a dairy farm in Lucknow, my family income is 2.5 lakhs per year"
              className="form-input"
              style={{ flex: 1, minWidth: '280px', fontSize: '0.95rem' }}
              onKeyDown={(e) => e.key === 'Enter' && handleAiExtract()}
            />
            <button
              onClick={handleAiExtract}
              disabled={aiLoading}
              className="btn btn-primary"
              style={{ whiteSpace: 'nowrap' }}
            >
              <Sparkles size={16} />
              {aiLoading ? 'Parsing Intent...' : 'Extract with AI'}
            </button>
          </div>

          {/* Prompt quick suggestions */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#687078', fontWeight: 600 }}>Quick Examples:</span>
            {[
              "₹4 lakh loan for dairy farm in Lucknow, income 2.5 lakh",
              "Need ₹15 lakh education loan for MTech abroad, SC student",
              "₹1.2 lakh micro-credit for women tailoring in Delhi, income 1.8L",
              "₹10 lakh Stand-Up India greenfield manufacturing in Mumbai"
            ].map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => { setNaturalPrompt(s); }}
                style={{
                  background: '#FBF8F2',
                  border: '1px solid #E5DCCF',
                  borderRadius: '6px',
                  padding: '0.3rem 0.65rem',
                  fontSize: '0.74rem',
                  color: '#0B8FA3',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = '#0B8FA3'; e.currentTarget.style.background = '#FFFFFF'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = '#E5DCCF'; e.currentTarget.style.background = '#FBF8F2'; }}
              >
                {s}
              </button>
            ))}
          </div>

          {aiMessage && (
            <div style={{
              marginTop: '1.25rem',
              padding: '0.85rem 1.15rem',
              borderRadius: '10px',
              background: 'rgba(46, 155, 104, 0.08)',
              border: '1px solid rgba(46, 155, 104, 0.3)',
              fontSize: '0.85rem',
              color: '#2E9B68',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem'
            }}>
              <CheckCircle2 size={16} color="#2E9B68" />
              <span>{aiMessage}</span>
            </div>
          )}
        </div>

        {/* Method 2: Structured Verified Profile Form */}
        <div className="card" style={{ padding: '2.25rem', background: '#FFFDF9', border: '1px solid #E5DCCF' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.75rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(11, 143, 163, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sliders size={18} color="#0B8FA3" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#263238' }}>
                Structured Beneficiary Parameters
              </h3>
              <div style={{ fontSize: '0.8rem', color: '#687078' }}>
                These exact figures are passed to the deterministic rule engine.
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              
              {/* Social Category */}
              <div className="form-group">
                <label className="form-label">Social Category / Caste Mandate</label>
                <select
                  value={profile.category}
                  onChange={(e) => setProfile({ ...profile, category: e.target.value })}
                  className="form-select"
                >
                  <option value="SC">Scheduled Caste (SC) — Eligible for Concessional Schemes</option>
                  <option value="ST">Scheduled Tribe (ST)</option>
                  <option value="OBC">Other Backward Class (OBC)</option>
                  <option value="GENERAL">General Category</option>
                </select>
              </div>

              {/* Purpose */}
              <div className="form-group">
                <label className="form-label">Purpose of Assistance</label>
                <select
                  value={profile.purpose}
                  onChange={(e) => setProfile({ ...profile, purpose: e.target.value })}
                  className="form-select"
                >
                  <option value="business">Start a Business / Self-Employment / Micro-Enterprise</option>
                  <option value="education">Higher Education / Professional Degrees</option>
                  <option value="agriculture">Agriculture / Dairy / Allied Activities</option>
                  <option value="sanitation">Sanitation / Mechanized Cleaning Machinery</option>
                  <option value="green-energy">Green Energy / E-Mobility / Solar</option>
                </select>
              </div>

              {/* Project Cost */}
              <div className="form-group">
                <label className="form-label">Project Cost / Loan Amount (₹)</label>
                <input
                  type="number"
                  value={profile.projectCost}
                  onChange={(e) => setProfile({ ...profile, projectCost: e.target.value })}
                  placeholder="e.g. 400000"
                  className="form-input"
                  required
                />
                <div style={{ fontSize: '0.75rem', color: '#0B8FA3', marginTop: '0.35rem', fontWeight: 700 }}>
                  ₹{(Number(profile.projectCost) / 100000 || 0).toFixed(2)} Lakhs
                </div>
              </div>

              {/* Annual Family Income */}
              <div className="form-group">
                <label className="form-label">Annual Family Income (₹)</label>
                <input
                  type="number"
                  value={profile.annualIncome}
                  onChange={(e) => setProfile({ ...profile, annualIncome: e.target.value })}
                  placeholder="e.g. 250000"
                  className="form-input"
                  required
                />
                <div style={{ fontSize: '0.75rem', color: '#687078', marginTop: '0.35rem' }}>
                  Ceiling limit for most concessional schemes is ₹3.0 Lakhs p.a.
                </div>
              </div>

              {/* Gender */}
              <div className="form-group">
                <label className="form-label">Beneficiary Gender</label>
                <select
                  value={profile.gender}
                  onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                  className="form-select"
                >
                  <option value="ALL">Any / Not Specified</option>
                  <option value="FEMALE">Female (Qualifies for Mahila Samriddhi at 4% p.a.)</option>
                  <option value="MALE">Male</option>
                </select>
              </div>

              {/* Education */}
              <div className="form-group">
                <label className="form-label">Education Status</label>
                <select
                  value={profile.education}
                  onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                  className="form-select"
                >
                  <option value="graduate">Graduate / Post Graduate</option>
                  <option value="12th">12th Standard Passed</option>
                  <option value="10th">10th Standard Passed</option>
                  <option value="vocational">ITI / Vocational Trained</option>
                  <option value="illiterate">Basic / No Formal Schooling</option>
                </select>
              </div>

              {/* Location */}
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Beneficiary Location (City & State)</label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => {
                    const val = e.target.value;
                    const stateMatch = val.includes('Uttar Pradesh') ? 'Uttar Pradesh' : val.includes('Delhi') ? 'Delhi' : val.includes('Tamil Nadu') ? 'Tamil Nadu' : val.includes('Maharashtra') ? 'Maharashtra' : val.includes('Karnataka') ? 'Karnataka' : 'Uttar Pradesh';
                    setProfile({ ...profile, location: val, state: stateMatch, district: val.split(',')[0].trim() });
                  }}
                  placeholder="e.g. Lucknow, Uttar Pradesh"
                  className="form-input"
                  required
                />
                <div style={{ fontSize: '0.75rem', color: '#687078', marginTop: '0.35rem' }}>
                  Used by the Haversine Channel Partner Router to check State Channelizing Agency jurisdiction.
                </div>
              </div>

            </div>

            {/* Deterministic Rule Engine Guarantee Notice */}
            <div style={{
              background: '#FBF8F2',
              border: '1px solid #E5DCCF',
              borderRadius: '10px',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              margin: '2rem 0 1.5rem'
            }}>
              <ShieldCheck size={22} color="#2E9B68" />
              <div style={{ fontSize: '0.825rem', color: '#263238' }}>
                <strong>Verified Rule Engine:</strong> Criteria are verified mathematically against official income ceilings, social category mandates, and project size caps.
              </div>
            </div>

            {/* Submit Action */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{ padding: '0.9rem 2.25rem', fontSize: '1rem' }}
              >
                {submitting ? 'Executing Verified Rules...' : 'Run Eligibility Rule Engine'}
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
