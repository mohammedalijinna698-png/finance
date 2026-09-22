import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Building2, 
  ShieldCheck, 
  XCircle, 
  Phone, 
  Globe, 
  User, 
  Navigation, 
  Filter, 
  Info, 
  ArrowRight,
  CheckCircle2,
  FileCheck,
  AlertTriangle,
  Compass,
  Zap,
  Target
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';
import { routePartners, fetchSchemes } from '../services/api';

export default function PartnerFinder({ 
  scheme, 
  userLocation: propLocation, 
  onNavigate, 
  language = 'en' 
}) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // State
  const [allSchemes, setAllSchemes] = useState([]);
  const [selectedSchemeId, setSelectedSchemeId] = useState(scheme?.id || 'NSFDC-TL-01');
  
  const [selectedCity, setSelectedCity] = useState(propLocation?.district || 'Lucknow');
  const [selectedState, setSelectedState] = useState(propLocation?.state || 'Uttar Pradesh');
  const [partnerTypeFilter, setPartnerTypeFilter] = useState('ALL');

  const [routingResults, setRoutingResults] = useState(null);
  const [loading, setLoading] = useState(false);

  // Available locations
  const predefinedLocations = [
    { city: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 },
    { city: 'New Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090 },
    { city: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777 },
    { city: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
    { city: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
    { city: 'Moradabad', state: 'Uttar Pradesh', lat: 28.8389, lng: 78.7768 }
  ];

  useEffect(() => {
    fetchSchemes()
      .then(res => {
        if (res.success) setAllSchemes(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  const executeRouting = async () => {
    setLoading(true);
    const locObj = predefinedLocations.find(l => l.city === selectedCity) || {
      city: selectedCity,
      state: selectedState,
      lat: 26.8467,
      lng: 80.9462
    };

    try {
      const res = await routePartners({
        userLocation: {
          city: locObj.city,
          state: locObj.state,
          lat: locObj.lat,
          lng: locObj.lng
        },
        schemeId: selectedSchemeId,
        filterType: partnerTypeFilter,
        maxDistanceKm: 800
      });

      if (res.success) {
        setRoutingResults(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeRouting();
  }, [selectedSchemeId, selectedCity, partnerTypeFilter]);

  const currentSchemeObj = allSchemes.find(s => s.id === selectedSchemeId) || scheme;

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ maxWidth: '860px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
        <span className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
          Step 04: Geospatial Channel Partner Routing
        </span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
          Find an Authorized Channel Partner
        </h1>
        <p style={{ fontSize: '1rem', color: '#9AA7B8' }}>
          <strong>Authorization checked before proximity:</strong> We match your location against officially accredited State Channelizing Agencies (SCAs), Public Sector Banks, Regional Rural Banks, and MFIs.
        </p>
      </div>

      {/* Control Bar: Location & Scheme Selectors */}
      <div className="card-glass" style={{
        maxWidth: '1100px',
        margin: '0 auto 2rem',
        padding: '1.75rem',
        border: '1.5px solid rgba(0, 229, 255, 0.25)'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', alignItems: 'flex-end' }}>
          
          {/* Target Scheme Selector */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Selected Concessional Scheme</label>
            <select
              value={selectedSchemeId}
              onChange={(e) => setSelectedSchemeId(e.target.value)}
              className="form-select"
            >
              {allSchemes.map(s => (
                <option key={s.id} value={s.id}>
                  {s.shortName} ({s.id})
                </option>
              ))}
            </select>
          </div>

          {/* User Location Selector */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Beneficiary Location (City/District)</label>
            <select
              value={selectedCity}
              onChange={(e) => {
                const loc = predefinedLocations.find(l => l.city === e.target.value);
                if (loc) {
                  setSelectedCity(loc.city);
                  setSelectedState(loc.state);
                }
              }}
              className="form-select"
            >
              {predefinedLocations.map((loc, idx) => (
                <option key={idx} value={loc.city}>
                  {loc.city}, {loc.state}
                </option>
              ))}
            </select>
          </div>

          {/* Partner Type Filter */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Channel Partner Type</label>
            <select
              value={partnerTypeFilter}
              onChange={(e) => setPartnerTypeFilter(e.target.value)}
              className="form-select"
            >
              <option value="ALL">All Authorized Partner Types</option>
              <option value="SCA">State Channelizing Agencies (SCA)</option>
              <option value="PSB">Public Sector Banks (PSB)</option>
              <option value="RRB">Regional Rural Banks (RRB)</option>
              <option value="MFI">NBFC - Micro Finance Institutions (MFI)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Results Layout */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Tactical Dark Map Bar */}
        <div style={{
          background: '#0B1220',
          border: '1px solid rgba(0, 229, 255, 0.25)',
          borderRadius: '14px',
          padding: '1.25rem 1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          boxShadow: '0 0 25px rgba(0, 229, 255, 0.08)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(0, 229, 255, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Target size={20} color="#00E5FF" />
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#F5F7FA' }}>
                Found {routingResults?.totalAuthorizedCount || 0} Authorized Channel Partners
              </div>
              <div style={{ fontSize: '0.75rem', color: '#35E58C' }}>
                ✓ Scheme Authorization verified for {currentSchemeObj?.shortName || selectedSchemeId}
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(0, 229, 255, 0.1)',
            padding: '0.4rem 0.85rem',
            borderRadius: '8px',
            fontSize: '0.78rem',
            color: '#00E5FF',
            fontFamily: 'var(--font-mono)'
          }}>
            <Navigation size={14} /> Haversine Radar Active
          </div>
        </div>

        {/* List of Recommended Authorized Partners */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {loading ? (
            <p style={{ color: '#9AA7B8' }}>Executing geodesic routing matrix...</p>
          ) : routingResults && routingResults.recommendedPartners.length > 0 ? (
            routingResults.recommendedPartners.map((partner) => {
              return (
                <div 
                  key={partner.id}
                  className="card"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                    gap: '1.75rem',
                    alignItems: 'center',
                    borderLeft: '5px solid #35E58C'
                  }}
                >
                  {/* Partner Details */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="badge badge-success">
                        <CheckCircle2 size={12} />
                        ✓ Scheme Authorized
                      </span>
                      <span className="badge badge-cyan">
                        {partner.typeLabel}
                      </span>
                      {partner.hasOnlineApplication && (
                        <span className="badge badge-blue">
                          Online Application Active
                        </span>
                      )}
                    </div>

                    <h3 style={{ fontSize: '1.3rem', color: '#F5F7FA', marginBottom: '0.4rem' }}>
                      {partner.name}
                    </h3>

                    <p style={{ fontSize: '0.85rem', color: '#9AA7B8', marginBottom: '1rem', lineHeight: 1.5 }}>
                      {partner.address}
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.825rem', color: '#9AA7B8', flexWrap: 'wrap' }}>
                      {partner.phone && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Phone size={14} color="#00E5FF" />
                          <span>{partner.phone}</span>
                        </div>
                      )}
                      {partner.nodalOfficer && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <User size={14} color="#00A8FF" />
                          <span>Nodal: {partner.nodalOfficer}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Distance & Action Widget */}
                  <div style={{
                    background: '#0B1220',
                    border: '1px solid rgba(0, 229, 255, 0.2)',
                    padding: '1.5rem',
                    borderRadius: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.25rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '0.72rem', color: '#627285', textTransform: 'uppercase', fontWeight: 700 }}>
                          Distance from {selectedCity}
                        </div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#00E5FF', fontFamily: 'var(--font-mono)' }}>
                          {partner.distanceKm} <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>km</span>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.72rem', color: '#627285', textTransform: 'uppercase', fontWeight: 700 }}>
                          Coverage
                        </div>
                        <strong style={{ fontSize: '0.9rem', color: '#F5F7FA' }}>
                          {partner.state} ({partner.serviceCoverage})
                        </strong>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                      {partner.website && (
                        <a 
                          href={partner.website} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn btn-secondary"
                          style={{ flex: 1, fontSize: '0.8rem', padding: '0.55rem 0.75rem' }}
                        >
                          <Globe size={14} /> Official Portal
                        </a>
                      )}
                      <button
                        onClick={() => onNavigate('documents', { scheme: currentSchemeObj, partner })}
                        className="btn btn-primary"
                        style={{ flex: 1, fontSize: '0.8rem', padding: '0.55rem 0.75rem' }}
                      >
                        <FileCheck size={14} /> Prepare Checklist
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '3.5rem' }}>
              <Building2 size={40} color="#627285" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ color: '#F5F7FA' }}>No authorized channel partners found for this filter</h3>
              <p>Try switching partner types or selecting another nearby hub city.</p>
            </div>
          )}
        </div>

        {/* Rejection Notice: Nearby Branches Not Authorized */}
        {routingResults && routingResults.unauthorizedNearbyPartnersNotice && routingResults.unauthorizedNearbyPartnersNotice.length > 0 && (
          <div className="card" style={{
            background: 'rgba(255, 184, 77, 0.06)',
            border: '1.5px solid rgba(255, 184, 77, 0.3)',
            padding: '1.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <AlertTriangle size={20} color="#FFB84D" />
              <h4 style={{ color: '#FFB84D', fontSize: '1.1rem' }}>
                Transparency Notice: Nearby Branches Rejected by Router
              </h4>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#9AA7B8', marginBottom: '1.25rem' }}>
              The following bank branches are physically close, but our router <strong>rejected</strong> them because they lack official authorization for {currentSchemeObj?.shortName}. Visiting them would lead to procedural rejection:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {routingResults.unauthorizedNearbyPartnersNotice.map(p => (
                <div key={p.id} style={{
                  background: '#070B14',
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  fontSize: '0.825rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <strong style={{ color: '#F5F7FA' }}>{p.name}</strong> ({p.partnerType}) — {p.distanceKm} km away
                  </div>
                  <span className="badge badge-danger">
                    <XCircle size={12} /> Not Authorized for {selectedSchemeId}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
