import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DisclaimerBanner from './components/DisclaimerBanner';
import StepProgress from './components/StepProgress';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import ProfileBuilder from './pages/ProfileBuilder';
import SchemeResults from './pages/SchemeResults';
import SchemeDetails from './pages/SchemeDetails';
import EmiCalculator from './pages/EmiCalculator';
import PartnerFinder from './pages/PartnerFinder';
import DocumentChecklist from './pages/DocumentChecklist';
import ApplicationGuidance from './pages/ApplicationGuidance';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [currentStep, setCurrentStep] = useState(1);
  const [language, setLanguage] = useState('en');

  // Global Context / State across pages
  const [userProfile, setUserProfile] = useState({
    category: 'SC',
    annualIncome: '250000',
    purpose: 'business',
    projectCost: '400000',
    gender: 'ALL',
    education: 'graduate',
    location: 'Lucknow, Uttar Pradesh',
    state: 'Uttar Pradesh',
    district: 'Lucknow'
  });

  const [matchData, setMatchData] = useState(null);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [calculatorParams, setCalculatorParams] = useState({});

  // Navigation Handler with state injection
  const navigateTo = (page, params = {}) => {
    setActivePage(page);

    if (page === 'profile') setCurrentStep(1);
    else if (page === 'results') setCurrentStep(2);
    else if (page === 'calculator') setCurrentStep(3);
    else if (page === 'partners') setCurrentStep(4);
    else if (page === 'documents') setCurrentStep(5);
    else if (page === 'guidance') setCurrentStep(6);
    else if (page === 'dashboard') setCurrentStep(6);

    if (params.scheme) setSelectedScheme(params.scheme);
    if (params.partner) setSelectedPartner(params.partner);
    if (params.initialPrincipal || params.initialRate) {
      setCalculatorParams(params);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEligibilityChecked = ({ profile, matchData }) => {
    setUserProfile(profile);
    setMatchData(matchData);
    navigateTo('results');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Glassmorphic Navigation */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        language={language} 
        setLanguage={setLanguage} 
      />

      {/* Official & Demo Data Notice Banner */}
      <DisclaimerBanner language={language} />

      {/* 6-Stage Visual Journey Stepper (shown on discovery lifecycle pages) */}
      {['profile', 'results', 'details', 'calculator', 'partners', 'documents', 'guidance'].includes(activePage) && (
        <StepProgress 
          currentStep={currentStep} 
          onStepClick={(page, stepNum) => {
            setCurrentStep(stepNum);
            setActivePage(page);
          }} 
          language={language}
        />
      )}

      {/* Main Content Area */}
      <main style={{ flex: 1 }}>
        {activePage === 'home' && (
          <Home 
            onNavigate={navigateTo} 
            language={language} 
          />
        )}

        {activePage === 'profile' && (
          <ProfileBuilder 
            onEligibilityChecked={handleEligibilityChecked} 
            language={language} 
          />
        )}

        {activePage === 'results' && (
          <SchemeResults 
            profile={userProfile} 
            matchData={matchData} 
            onSelectScheme={setSelectedScheme}
            onNavigate={navigateTo} 
            language={language} 
          />
        )}

        {activePage === 'details' && (
          <SchemeDetails 
            scheme={selectedScheme} 
            onNavigate={navigateTo} 
            language={language} 
          />
        )}

        {activePage === 'calculator' && (
          <EmiCalculator 
            scheme={selectedScheme} 
            initialParams={calculatorParams}
            onNavigate={navigateTo} 
            language={language} 
          />
        )}

        {activePage === 'partners' && (
          <PartnerFinder 
            scheme={selectedScheme} 
            userLocation={{
              district: userProfile?.district || 'Lucknow',
              state: userProfile?.state || 'Uttar Pradesh',
              lat: 26.8467,
              lng: 80.9462
            }}
            onNavigate={navigateTo} 
            language={language} 
          />
        )}

        {activePage === 'documents' && (
          <DocumentChecklist 
            scheme={selectedScheme} 
            partner={selectedPartner}
            onNavigate={navigateTo} 
            language={language} 
          />
        )}

        {activePage === 'guidance' && (
          <ApplicationGuidance 
            scheme={selectedScheme} 
            partner={selectedPartner}
            onNavigate={navigateTo} 
            language={language} 
          />
        )}

        {activePage === 'dashboard' && (
          <Dashboard 
            userProfile={userProfile}
            matchData={matchData}
            onNavigate={navigateTo}
            language={language}
          />
        )}
      </main>

      {/* Footer */}
      <Footer language={language} />
    </div>
  );
}
