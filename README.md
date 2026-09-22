# SC Finance Navigator (SIH26092)

### Intelligent Multilingual Platform for Concessional Financial Assistance and Educational Loan Schemes for Scheduled Caste Beneficiaries

---

## 📌 1. Project Overview & SIH Problem Statement

The **SC Finance Navigator** is a specialized full-stack platform engineered for **Smart India Hackathon 2026 (Problem Statement: SIH26092)**.

### Core Problem
Scheduled Caste (SC) beneficiaries often struggle with:
1. Finding which government concessional welfare schemes match their socioeconomic profile.
2. Knowing whether they satisfy strict government eligibility guidelines.
3. Calculating real subsidized repayment schedules (EMIs) with moratorium holidays.
4. Locating the **correct authorized Channel Partner** (State Channelizing Agency, Public Sector Bank, Regional Rural Bank, or NBFC-MFI) — rather than just visiting any arbitrary nearby commercial bank branch.
5. Preparing the exact scheme-specific mandatory document dossier.

---

## 🏛️ 2. Core Architectural Principle

> **"AI assists understanding and multilingual interaction; verified deterministic rules determine eligibility."**

- **Natural Language Parsing:** AI/NLP extracts user requirements from phrases like *"I need ₹4 lakh to start a dairy farm in Lucknow, family income 2.5 lakh"* into structured parameters.
- **Deterministic Rule Engine:** All eligibility decisions are 100% rule-based and transparent, with zero hallucination.
- **Geodesic Channel Partner Router:** Utilizes the **Haversine formula** combined with **Scheme Authorization Verification** so beneficiaries are never directed to an unauthorized financial branch.

---

## 🚀 3. Complete 6-Stage User Lifecycle

```
   DISCOVER (Profile Builder / AI NLP)
                   ↓
   CHECK ELIGIBILITY (Deterministic Rule Engine)
                   ↓
   UNDERSTAND FINANCIAL COMMITMENT (Subsidized EMI & Amortization)
                   ↓
   FIND AUTHORIZED CHANNEL PARTNER (Haversine Geodesic Router)
                   ↓
   DOCUMENT CHECKLIST (Scheme-Specific Dossier)
                   ↓
   APPLICATION GUIDANCE (6-Step Roadmap & DBT Tracking)
```

---

## 🛠️ 4. Technology Stack

- **Frontend:** React.js (Vite), Lucide Icons, Plus Jakarta Sans, Custom Government/Fintech Design System.
- **Backend:** Node.js, Express.js REST API.
- **Database / Cloud:** Firebase Firestore (with fallback local verified datasets & full security rules).
- **Languages Supported:** English, Hindi (हिन्दी), Tamil (தமிழ்), Telugu (తెలుగు), Marathi (मराठी), Bengali (বাংলা).

---

## 💻 5. How to Run Locally (Beginner-Friendly Step-by-Step)

### Prerequisites
- Node.js installed (v18+ or v24+).

### Step 1: Start the Backend Server (Terminal 1)
```powershell
cd C:\Users\moham\.gemini\antigravity-ide\scratch\SC-Finance-Navigator\backend
npm start
```
*Backend runs on: `http://localhost:5000` (Health Check: `http://localhost:5000/api/health`)*

### Step 2: Start the React Frontend (Terminal 2)
```powershell
cd C:\Users\moham\.gemini\antigravity-ide\scratch\SC-Finance-Navigator\frontend
npm run dev
```
*Frontend runs on: `http://localhost:3000`*

---

## 📂 6. Repository Folder Structure

```
SC-Finance-Navigator/
├── backend/
│   ├── rules/
│   │   ├── eligibilityEngine.js   # Deterministic SC scheme rule evaluator
│   │   ├── emiEngine.js           # Subsidized reducing balance EMI & amortization
│   │   └── routerEngine.js        # Haversine distance & authorization validator
│   ├── services/
│   │   ├── schemeService.js       # Verified DEMO scheme repository
│   │   ├── partnerService.js      # SCAs, PSBs, RRBs, and MFIs directory
│   │   └── aiService.js           # Natural language requirement parser
│   ├── routes/
│   │   └── apiRoutes.js           # Express API endpoints
│   ├── server.js                  # Express backend entry point
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── StepProgress.jsx   # 6-step lifecycle visualizer
│   │   │   ├── DisclaimerBanner.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── ProfileBuilder.jsx # AI Prompt + Structured Form
│   │   │   ├── SchemeResults.jsx  # Rule-matched schemes with 'WHY' badges
│   │   │   ├── SchemeDetails.jsx
│   │   │   ├── EmiCalculator.jsx  # Interactive repayment simulator
│   │   │   ├── PartnerFinder.jsx  # Channel Partner router
│   │   │   ├── DocumentChecklist.jsx # Dynamic scheme checklist & PDF print
│   │   │   └── ApplicationGuidance.jsx # Milestone roadmap
│   │   ├── services/
│   │   │   └── api.js             # API connector
│   │   ├── utils/
│   │   │   └── translations.js    # Multilingual dictionary
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── firebase/
│   ├── firestore.rules            # Firestore security rules
│   └── firestore.indexes.json     # Firestore compound query indexes
│
└── README.md
```

---

## ⚖️ 7. Demo Data Notice
All scheme information in this prototype is designated as **DEMO DATA — NOT OFFICIAL** and modeled after NSFDC, NSKFDC, and Stand-Up India guidelines for hackathon validation.
