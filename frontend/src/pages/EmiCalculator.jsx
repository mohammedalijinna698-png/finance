import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Percent, 
  Clock, 
  ArrowRight, 
  TrendingDown, 
  Info,
  Layers,
  MapPin,
  Sparkles,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';
import { calculateLoanEmi } from '../services/api';

export default function EmiCalculator({ scheme, initialParams = {}, onNavigate, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const [principal, setPrincipal] = useState(
    initialParams.initialPrincipal || scheme?.minimumLoanAmount || 400000
  );
  const [annualRate, setAnnualRate] = useState(
    initialParams.initialRate || scheme?.interestRate || 6.0
  );
  const [tenureYears, setTenureYears] = useState(
    initialParams.initialTenure || scheme?.tenureYears || 5
  );
  const [moratoriumMonths, setMoratoriumMonths] = useState(
    initialParams.initialMoratorium || scheme?.moratorium || 6
  );

  const [calcResult, setCalcResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runCalculation = async () => {
    setLoading(true);
    try {
      const res = await calculateLoanEmi({
        principal: Number(principal),
        annualInterestRate: Number(annualRate),
        tenureYears: Number(tenureYears),
        moratoriumMonths: Number(moratoriumMonths)
      });
      if (res.success) {
        setCalcResult(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runCalculation();
  }, [principal, annualRate, tenureYears, moratoriumMonths]);

  const principalRatio = calcResult && calcResult.totalRepayment > 0 
    ? (calcResult.principal / calcResult.totalRepayment) * 100 
    : 80;
  const interestRatio = 100 - principalRatio;

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ maxWidth: '840px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
        <span className="badge badge-cyan" style={{ marginBottom: '0.75rem' }}>
          Step 03: Subsidized Repayment Simulator
        </span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
          Understand Your Financial Commitment
        </h1>
        <p style={{ fontSize: '1rem', color: '#9AA7B8' }}>
          Simulate subsidized monthly installments, moratorium benefits, and review your total interest savings compared to commercial bank rates.
        </p>
      </div>

      {scheme && (
        <div style={{
          maxWidth: '1080px',
          margin: '0 auto 2rem',
          background: 'rgba(0, 229, 255, 0.08)',
          border: '1px solid rgba(0, 229, 255, 0.25)',
          borderRadius: '12px',
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: '#00E5FF',
          fontSize: '0.875rem'
        }}>
          <Zap size={18} />
          <div>
            Preset parameters loaded for: <strong>{scheme.schemeName}</strong> ({scheme.interestRate}% interest, {scheme.tenureYears} yrs tenure)
          </div>
        </div>
      )}

      {/* Main Grid: Inputs vs Results Panel */}
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
        gap: '2.25rem',
        alignItems: 'flex-start'
      }}>
        
        {/* Left Side: Sliders & Controls */}
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.55rem', color: '#F5F7FA' }}>
            <Layers size={18} color="#00E5FF" />
            Financial Parameters
          </h3>

          {/* Principal Slider */}
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Required Loan Amount</label>
              <strong style={{ color: '#00E5FF', fontSize: '1.2rem', fontFamily: 'var(--font-mono)' }}>
                ₹{Number(principal).toLocaleString('en-IN')}
              </strong>
            </div>
            <input
              type="range"
              min="25000"
              max="5000000"
              step="25000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#627285', marginTop: '0.4rem' }}>
              <span>₹25,000</span>
              <span>₹25 Lakhs</span>
              <span>₹50 Lakhs</span>
            </div>
          </div>

          {/* Interest Rate Slider */}
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Concessional Rate (% p.a.)</label>
              <strong style={{ color: '#35E58C', fontSize: '1.2rem', fontFamily: 'var(--font-mono)' }}>
                {annualRate}%
              </strong>
            </div>
            <input
              type="range"
              min="3.0"
              max="12.0"
              step="0.5"
              value={annualRate}
              onChange={(e) => setAnnualRate(Number(e.target.value))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#627285', marginTop: '0.4rem' }}>
              <span>3.0% (Education/MSY)</span>
              <span>6.0% (Term Loan)</span>
              <span>12.0% (Commercial)</span>
            </div>
          </div>

          {/* Tenure Slider */}
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Repayment Tenure</label>
              <strong style={{ color: '#F5F7FA', fontSize: '1.15rem' }}>
                {tenureYears} Years ({tenureYears * 12} Mos)
              </strong>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#627285', marginTop: '0.4rem' }}>
              <span>1 Year</span>
              <span>5 Years</span>
              <span>10 Years</span>
            </div>
          </div>

          {/* Moratorium Slider */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Moratorium Holiday Period</label>
              <strong style={{ color: '#FFB84D', fontSize: '1.1rem' }}>
                {moratoriumMonths} Months
              </strong>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="3"
              value={moratoriumMonths}
              onChange={(e) => setMoratoriumMonths(Number(e.target.value))}
            />
            <div style={{ fontSize: '0.75rem', color: '#9AA7B8', marginTop: '0.4rem' }}>
              Zero principal repayment is due during the moratorium holiday window.
            </div>
          </div>
        </div>

        {/* Right Side: Large Result Display & Comparison */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          
          {/* Main EMI Result Panel */}
          <div className="card-glass" style={{
            padding: '2.25rem',
            position: 'relative',
            border: '1.5px solid rgba(0, 229, 255, 0.35)',
            boxShadow: '0 0 35px rgba(0, 229, 255, 0.15)'
          }}>
            <div style={{ fontSize: '0.8rem', color: '#00E5FF', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
              ESTIMATED MONTHLY EMI
            </div>

            <div style={{
              fontSize: '3rem',
              fontWeight: 900,
              color: '#35E58C',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '0.5rem',
              textShadow: '0 0 20px rgba(53, 229, 140, 0.4)'
            }}>
              ₹{calcResult ? calcResult.monthlyEMI.toLocaleString('en-IN') : '...'}
              <span style={{ fontSize: '1.1rem', color: '#9AA7B8', fontWeight: 500 }}> / month</span>
            </div>

            <div style={{ fontSize: '0.78rem', color: '#627285', fontStyle: 'italic' }}>
              Estimated calculation based on deterministic reducing-balance guidelines.
            </div>

            {/* Total Repayment & Total Interest */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.25rem',
              marginTop: '1.75rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#9AA7B8', textTransform: 'uppercase' }}>Total Interest</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFB84D' }}>
                  ₹{calcResult ? calcResult.totalInterest.toLocaleString('en-IN') : '...'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: '#9AA7B8', textTransform: 'uppercase' }}>Total Repayment</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F5F7FA' }}>
                  ₹{calcResult ? calcResult.totalRepayment.toLocaleString('en-IN') : '...'}
                </div>
              </div>
            </div>
          </div>

          {/* Welfare Concession Savings Card */}
          {calcResult && calcResult.concessionSavings > 0 && (
            <div className="card" style={{
              background: 'rgba(53, 229, 140, 0.08)',
              border: '1.5px solid rgba(53, 229, 140, 0.35)',
              boxShadow: '0 0 20px rgba(53, 229, 140, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <TrendingDown size={24} color="#35E58C" />
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#35E58C', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Welfare Concession Impact
                  </div>
                  <h4 style={{ color: '#F5F7FA', fontSize: '1.15rem' }}>
                    You save <span style={{ color: '#35E58C' }}>₹{calcResult.concessionSavings.toLocaleString('en-IN')}</span> in interest!
                  </h4>
                </div>
              </div>
              <p style={{ fontSize: '0.825rem', color: '#9AA7B8' }}>
                Compared to a standard 11.5% APR commercial bank loan, your repayment is substantially lower under this government scheme.
              </p>
            </div>
          )}

          {/* Visual Ratio Bar */}
          <div className="card">
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F5F7FA', marginBottom: '0.85rem' }}>
              Principal vs Interest Ratio
            </div>
            <div style={{
              height: '12px',
              borderRadius: '9999px',
              background: '#0B1220',
              border: '1px solid rgba(0, 229, 255, 0.2)',
              overflow: 'hidden',
              display: 'flex',
              marginBottom: '0.85rem'
            }}>
              <div style={{ width: `${principalRatio}%`, background: '#00E5FF', boxShadow: '0 0 10px #00E5FF' }} title="Principal"></div>
              <div style={{ width: `${interestRatio}%`, background: '#FFB84D', boxShadow: '0 0 10px #FFB84D' }} title="Interest"></div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E5FF' }}></span>
                <span style={{ color: '#F5F7FA' }}>Principal: <strong>{principalRatio.toFixed(1)}%</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FFB84D' }}></span>
                <span style={{ color: '#F5F7FA' }}>Interest: <strong>{interestRatio.toFixed(1)}%</strong></span>
              </div>
            </div>
          </div>

          {/* Next Step Action */}
          <button
            onClick={() => onNavigate('partners', { scheme })}
            className="btn btn-primary"
            style={{ padding: '0.9rem 1.5rem', fontSize: '0.95rem' }}
          >
            <MapPin size={18} />
            Find Authorized Partners for this Scheme (Step 04)
            <ArrowRight size={18} />
          </button>
        </div>

      </div>

      {/* Year-by-Year Amortization Schedule Table */}
      {calcResult && calcResult.yearlyBreakdown && (
        <div className="card" style={{ maxWidth: '1100px', margin: '3rem auto 0' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', color: '#F5F7FA' }}>
            Yearly Amortization & Repayment Schedule
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: '#0B1220', borderBottom: '1px solid rgba(0, 229, 255, 0.2)', textAlign: 'left' }}>
                  <th style={{ padding: '0.85rem 1rem', color: '#00E5FF' }}>Timeline</th>
                  <th style={{ padding: '0.85rem 1rem', color: '#00E5FF' }}>Principal Paid (₹)</th>
                  <th style={{ padding: '0.85rem 1rem', color: '#00E5FF' }}>Interest Paid (₹)</th>
                  <th style={{ padding: '0.85rem 1rem', color: '#00E5FF' }}>Total Annual Outflow (₹)</th>
                  <th style={{ padding: '0.85rem 1rem', color: '#00E5FF' }}>Ending Balance (₹)</th>
                </tr>
              </thead>
              <tbody>
                {calcResult.yearlyBreakdown.map((row) => (
                  <tr key={row.year} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: '#F5F7FA' }}>Year {row.year}</td>
                    <td style={{ padding: '0.85rem 1rem', color: '#00E5FF' }}>₹{row.principalPaid.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '0.85rem 1rem', color: '#FFB84D' }}>₹{row.interestPaid.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: '#F5F7FA' }}>₹{(row.principalPaid + row.interestPaid).toLocaleString('en-IN')}</td>
                    <td style={{ padding: '0.85rem 1rem', color: '#9AA7B8' }}>₹{row.remainingBalance.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
