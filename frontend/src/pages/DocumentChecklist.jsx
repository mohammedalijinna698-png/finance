import React, { useState, useEffect } from 'react';
import { 
  FileCheck, 
  CheckSquare, 
  Square, 
  Upload, 
  Printer, 
  ArrowRight, 
  CheckCircle2,
  FileText
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';
import { fetchSchemeDocuments, fetchSchemes } from '../services/api';

export default function DocumentChecklist({ scheme, partner, onNavigate, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const [allSchemes, setAllSchemes] = useState([]);
  const [selectedSchemeId, setSelectedSchemeId] = useState(scheme?.id || 'NSFDC-TL-01');
  const [documents, setDocuments] = useState([]);
  const [checkedDocs, setCheckedDocs] = useState({});
  const [uploadedDocs, setUploadedDocs] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSchemes().then(res => {
      if (res.success) setAllSchemes(res.data);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchSchemeDocuments(selectedSchemeId)
      .then(res => {
        if (res.success) {
          setDocuments(res.data);
          const initial = {};
          res.data.forEach(d => { initial[d.id] = false; });
          setCheckedDocs(initial);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedSchemeId]);

  const toggleCheck = (id) => {
    setCheckedDocs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSimulateUpload = (id) => {
    setUploadedDocs(prev => ({ ...prev, [id]: true }));
    setCheckedDocs(prev => ({ ...prev, [id]: true }));
  };

  const currentScheme = allSchemes.find(s => s.id === selectedSchemeId) || scheme;

  const totalMandatory = documents.filter(d => d.mandatory).length;
  const completedMandatory = documents.filter(d => d.mandatory && checkedDocs[d.id]).length;
  const progressPercent = totalMandatory > 0 ? Math.round((completedMandatory / totalMandatory) * 100) : 0;

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ maxWidth: '840px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
        <span className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
          Step 05: Document Verification Dossier
        </span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
          Your Application Checklist
        </h1>
        <p style={{ fontSize: '1rem', color: '#9AA7B8' }}>
          Verify the required certificates, project statements, and income proofs specific to your selected concessional scheme.
        </p>
      </div>

      <div style={{ maxWidth: '940px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Scheme Selector & Progress Bar */}
        <div className="card-glass" style={{
          padding: '2rem',
          border: '1.5px solid rgba(0, 229, 255, 0.25)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ flex: 1, minWidth: '260px' }}>
              <label className="form-label" style={{ marginBottom: '0.35rem' }}>Selected Target Scheme</label>
              <select
                value={selectedSchemeId}
                onChange={(e) => setSelectedSchemeId(e.target.value)}
                className="form-select"
                style={{ fontWeight: 600 }}
              >
                {allSchemes.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.schemeName} ({s.id})
                  </option>
                ))}
              </select>
            </div>

            {/* Print / Download Button */}
            <button
              onClick={() => window.print()}
              className="btn btn-secondary"
              style={{ fontSize: '0.85rem' }}
            >
              <Printer size={16} /> Print Checklist PDF
            </button>
          </div>

          {/* Progress Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <span style={{ color: '#F5F7FA' }}>Dossier Readiness Score</span>
              <span style={{ color: progressPercent === 100 ? '#35E58C' : '#00E5FF' }}>
                {completedMandatory} of {totalMandatory} Mandatory Proofs ({progressPercent}%)
              </span>
            </div>
            <div style={{ height: '10px', borderRadius: '9999px', background: '#0B1220', border: '1px solid rgba(0, 229, 255, 0.2)', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${progressPercent}%`,
                background: progressPercent === 100 ? '#35E58C' : 'linear-gradient(90deg, #0080ff, #00e5ff)',
                boxShadow: progressPercent === 100 ? '0 0 10px #35E58C' : '0 0 10px #00E5FF',
                transition: 'width 0.3s ease'
              }}></div>
            </div>
          </div>
        </div>

        {/* Dynamic Documents List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {loading ? (
            <p style={{ color: '#9AA7B8' }}>Loading document checklist...</p>
          ) : (
            documents.map((doc) => {
              const isChecked = checkedDocs[doc.id];
              const isUploaded = uploadedDocs[doc.id];

              return (
                <div 
                  key={doc.id}
                  className="card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.35rem',
                    gap: '1rem',
                    background: isChecked ? 'rgba(53, 229, 140, 0.06)' : 'var(--bg-card)',
                    borderColor: isChecked ? 'rgba(53, 229, 140, 0.4)' : 'var(--border-cyan-subtle)',
                    boxShadow: isChecked ? '0 0 20px rgba(53, 229, 140, 0.1)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', flex: 1 }}>
                    <button
                      onClick={() => toggleCheck(doc.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        color: isChecked ? '#35E58C' : '#627285',
                        marginTop: '0.15rem'
                      }}
                    >
                      {isChecked ? <CheckSquare size={22} color="#35E58C" /> : <Square size={22} />}
                    </button>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                        <strong style={{ fontSize: '1.05rem', color: isChecked ? '#35E58C' : '#F5F7FA' }}>
                          {doc.name}
                        </strong>
                        <span className={`badge ${doc.mandatory ? 'badge-danger' : 'badge-cyan'}`} style={{ fontSize: '0.65rem' }}>
                          {doc.mandatory ? 'Mandatory' : 'Optional'}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: '#9AA7B8', margin: 0 }}>
                        {doc.description}
                      </p>
                    </div>
                  </div>

                  {/* Upload Simulation Action */}
                  <div>
                    {isUploaded ? (
                      <span className="badge badge-success" style={{ fontSize: '0.75rem', padding: '0.45rem 0.85rem' }}>
                        <CheckCircle2 size={14} /> Attached (Simulated)
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSimulateUpload(doc.id)}
                        className="btn btn-secondary"
                        style={{ fontSize: '0.8rem', padding: '0.5rem 0.9rem' }}
                      >
                        <Upload size={14} /> Attach File
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Next Step Action */}
        <div className="card-glass" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          padding: '2.25rem'
        }}>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#F5F7FA', marginBottom: '0.35rem' }}>
              Dossier Ready for Submission?
            </div>
            <p style={{ fontSize: '0.875rem', color: '#9AA7B8', margin: 0 }}>
              Review the 6-stage sanction roadmap and direct benefit subsidy disbursement tracker.
            </p>
          </div>

          <button
            onClick={() => onNavigate('guidance', { scheme: currentScheme, partner })}
            className="btn btn-accent"
            style={{ padding: '0.9rem 1.85rem', fontSize: '0.95rem' }}
          >
            Go to Application Guidance (Step 06)
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}
