/**
 * SC FINANCE NAVIGATOR - SCHEME REPOSITORY & SERVICE
 * 
 * DISCLAIMER / NOTICE:
 * DEMO DATA — NOT OFFICIAL
 * This dataset contains realistic parameters modelled on NSFDC, NSKFDC, and Central/State 
 * Scheduled Caste welfare guidelines for prototype demonstration purposes.
 */

const DEMO_SCHEMES = [
  {
    id: "NSFDC-TL-01",
    schemeName: "NSFDC Term Loan Scheme (Direct Concessional Credit)",
    shortName: "Term Loan Scheme",
    organization: "National Scheduled Castes Finance and Development Corporation (NSFDC)",
    description: "Concessional credit assistance provided to Scheduled Caste beneficiaries for setting up viable micro, small, and medium self-employment ventures in services, manufacturing, retail, and agricultural sectors.",
    dataSourceNotice: "DEMO DATA — NOT OFFICIAL",
    purpose: ["business", "manufacturing", "services", "retail", "agriculture", "trade"],
    eligibleCategory: ["SC"],
    minimumIncome: 0,
    maximumIncome: 300000, // Up to 3.0 Lakhs annual family income
    minimumLoanAmount: 50000,
    maximumLoanAmount: 5000000, // Up to 50 Lakhs
    interestRate: 6.0, // 6% p.a.
    tenureYears: 5,
    moratorium: 6, // 6 months moratorium
    subsidyPercentage: 15,
    genderCondition: "ALL",
    minAge: 18,
    maxAge: 60,
    educationConditions: [],
    authorizedPartnerTypes: ["SCA", "PSB", "RRB"],
    requiredDocuments: [
      { id: "doc-caste", name: "Caste Certificate (SC)", mandatory: true, description: "Issued by competent revenue authority (Tehsildar/SDM)" },
      { id: "doc-income", name: "Annual Family Income Certificate", mandatory: true, description: "Income not exceeding ₹3,00,000 p.a." },
      { id: "doc-id", name: "Aadhaar Card / Voter ID", mandatory: true, description: "Primary Identity Proof" },
      { id: "doc-residence", name: "Proof of Residence / Domicile", mandatory: true, description: "Electricity bill / Ration Card / Domicile Certificate" },
      { id: "doc-project", name: "Detailed Project Report (DPR)", mandatory: true, description: "Project profile showing machinery, capital expenditure & estimated revenue" },
      { id: "doc-bank", name: "Bank Account Passbook / Statement (6 Months)", mandatory: true, description: "Active Aadhaar-linked savings account" }
    ],
    applicationSteps: [
      "Obtain Income and Caste Certificate from the local Tehsil/e-District portal.",
      "Prepare simple project feasibility statement or DPR for the proposed trade/business.",
      "Locate the authorized State Channelizing Agency (SCA) district office or partner bank branch.",
      "Submit physical application or apply via SCA portal with documents.",
      "SCA appraisal and recommendation to National Corporation.",
      "Loan sanction and direct subsidy disbursement into bank account."
    ],
    lastUpdated: "2026-03-01",
    status: "ACTIVE"
  },
  {
    id: "NSFDC-MSY-02",
    schemeName: "NSFDC Mahila Samriddhi Yojana (Concessional Micro-Credit for Women)",
    shortName: "Mahila Samriddhi Yojana",
    organization: "National Scheduled Castes Finance and Development Corporation (NSFDC)",
    description: "Exclusive micro-credit financing at a highly subsidized interest rate of 4% per annum for Scheduled Caste women entrepreneurs and Self-Help Groups (SHGs) for income-generating micro-enterprises.",
    dataSourceNotice: "DEMO DATA — NOT OFFICIAL",
    purpose: ["business", "micro-enterprise", "handicrafts", "tailoring", "dairy", "retail", "services"],
    eligibleCategory: ["SC"],
    minimumIncome: 0,
    maximumIncome: 300000,
    minimumLoanAmount: 25000,
    maximumLoanAmount: 140000, // Up to 1.40 Lakhs
    interestRate: 4.0, // 4% p.a.
    tenureYears: 3,
    moratorium: 3, // 3 months
    subsidyPercentage: 25,
    genderCondition: "FEMALE",
    minAge: 18,
    maxAge: 55,
    educationConditions: [],
    authorizedPartnerTypes: ["SCA", "RRB", "MFI"],
    requiredDocuments: [
      { id: "doc-caste", name: "Caste Certificate (SC)", mandatory: true, description: "Applicant must be an SC female" },
      { id: "doc-income", name: "Family Income Certificate", mandatory: true, description: "Income within ₹3 Lakh p.a." },
      { id: "doc-id", name: "Aadhaar Card", mandatory: true, description: "Identity & Age Proof" },
      { id: "doc-bank", name: "Bank Passbook with Aadhaar Linkage", mandatory: true, description: "For DBT subsidy credit" },
      { id: "doc-shg", name: "SHG Recommendation Letter (If applying via group)", mandatory: false, description: "Optional for SHG members" }
    ],
    applicationSteps: [
      "Gather Aadhaar, SC certificate, and family income verification.",
      "Contact the local Mahila Vikas Nigam / State SC Finance Corporation or accredited MFI.",
      "Fill out the single-page Mahila Samriddhi application form.",
      "Micro-credit disbursed within 15-21 working days after verification."
    ],
    lastUpdated: "2026-02-15",
    status: "ACTIVE"
  },
  {
    id: "NSFDC-EDU-03",
    schemeName: "NSFDC Educational Loan Scheme (Higher & Technical Education)",
    shortName: "Educational Loan Scheme",
    organization: "National Scheduled Castes Finance and Development Corporation (NSFDC)",
    description: "Low-interest educational credit assistance for meritorious Scheduled Caste students pursuing professional, doctoral, engineering, medical, and postgraduate management degrees in India and Abroad.",
    dataSourceNotice: "DEMO DATA — NOT OFFICIAL",
    purpose: ["education", "higher-education", "professional-courses", "overseas-studies"],
    eligibleCategory: ["SC"],
    minimumIncome: 0,
    maximumIncome: 450000, // Up to 4.50 Lakhs for full interest subsidy
    minimumLoanAmount: 100000,
    maximumLoanAmount: 3000000, // Up to 30 Lakhs (India: 10L, Abroad: 30L)
    interestRate: 3.5, // 3.5% (Women: 3.5%, Men: 4.0%)
    tenureYears: 8,
    moratorium: 12, // Course period + 1 year (e.g. 12 months post completion)
    subsidyPercentage: 0,
    genderCondition: "ALL",
    minAge: 17,
    maxAge: 35,
    educationConditions: ["12th Pass / Undergraduate Degree / Secured Admission"],
    authorizedPartnerTypes: ["SCA", "PSB"],
    requiredDocuments: [
      { id: "doc-caste", name: "SC Community Certificate", mandatory: true, description: "Applicant's caste certificate" },
      { id: "doc-admission", name: "Letter of Admission / Offer Letter", mandatory: true, description: "From recognized college/university in India or abroad" },
      { id: "doc-fee", name: "Schedule of Tuition Fees & Expenses", mandatory: true, description: "Official fee breakdown from university" },
      { id: "doc-marks", name: "Mark Sheets of 10th, 12th & Graduation", mandatory: true, description: "Academic merit verification" },
      { id: "doc-income", name: "Parental / Family Income Certificate", mandatory: true, description: "Not exceeding ceiling" },
      { id: "doc-pan-aadhaar", name: "Aadhaar & PAN Card (Student & Co-borrower)", mandatory: true, description: "KYC records" }
    ],
    applicationSteps: [
      "Secure confirmed admission offer or entrance score card.",
      "Obtain college official fee estimate covering tuition, hostel, and books.",
      "Apply through the State SC Finance Corporation or Vidya Lakshmi portal mapped to authorized PSBs.",
      "Submit joint undertaking with parent/guardian.",
      "Direct tuition fee remitted to institution and living stipend to student."
    ],
    lastUpdated: "2026-03-10",
    status: "ACTIVE"
  },
  {
    id: "STANDUP-INDIA-04",
    schemeName: "Stand-Up India Scheme for SC/ST Greenfield Enterprises",
    shortName: "Stand-Up India Scheme",
    organization: "Department of Financial Services (DFS), Govt of India & SIDBI",
    description: "Bank loans between ₹10 Lakh and ₹1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower per bank branch for setting up a greenfield enterprise in manufacturing, services, or trading sectors.",
    dataSourceNotice: "DEMO DATA — NOT OFFICIAL",
    purpose: ["business", "manufacturing", "services", "trade", "greenfield"],
    eligibleCategory: ["SC", "ST"],
    minimumIncome: 0,
    maximumIncome: Infinity, // No family income ceiling
    minimumLoanAmount: 1000000, // Min 10 Lakhs
    maximumLoanAmount: 10000000, // Max 1 Crore
    interestRate: 7.5, // Lowest applicable bank rate (MCLR + 3% + tenor premium)
    tenureYears: 7,
    moratorium: 18, // Up to 18 months moratorium
    subsidyPercentage: 15, // Margin money support up to 15% via state schemes
    genderCondition: "ALL",
    minAge: 18,
    maxAge: 65,
    educationConditions: [],
    authorizedPartnerTypes: ["PSB", "RRB"],
    requiredDocuments: [
      { id: "doc-caste", name: "Caste Certificate (SC/ST)", mandatory: true, description: "Original certificate from Tehsildar" },
      { id: "doc-pan", name: "PAN Card & Aadhaar", mandatory: true, description: "KYC Documents" },
      { id: "doc-project", name: "Comprehensive Project Appraisal Report", mandatory: true, description: "Greenfield enterprise project outline" },
      { id: "doc-rent-land", name: "Proof of Business Premises / Land Allotment", mandatory: true, description: "Lease agreement or ownership deed" },
      { id: "doc-udyam", name: "Udyam MSME Registration Certificate", mandatory: true, description: "Free MSME registration" }
    ],
    applicationSteps: [
      "Register on the Stand-Up India portal (standupmitra.in) or visit nearest PSB branch.",
      "Select Lead District Manager (LDM) or preferred commercial bank branch.",
      "Provide greenfield project proposal and 15% promoter contribution plan.",
      "Bank conducts credit appraisal and issues sanction letter.",
      "Access Credit Guarantee Fund for Micro Units (CGFMU) coverage."
    ],
    lastUpdated: "2026-01-20",
    status: "ACTIVE"
  },
  {
    id: "NSKFDC-SAN-05",
    schemeName: "NSKFDC Concessional Sanitation & Mechanized Cleaning Scheme (Swachhta Udyami)",
    shortName: "Swachhta Udyami Yojana",
    organization: "National Safai Karamcharis Finance & Development Corporation (NSKFDC)",
    description: "Specialized financial assistance for Scheduled Castes and Safai Karamchari beneficiaries for purchasing mechanized cleaning equipment, vacuum suction units, and eco-friendly waste management machinery.",
    dataSourceNotice: "DEMO DATA — NOT OFFICIAL",
    purpose: ["business", "sanitation", "waste-management", "transport", "mechanized-cleaning"],
    eligibleCategory: ["SC"],
    minimumIncome: 0,
    maximumIncome: 350000,
    minimumLoanAmount: 100000,
    maximumLoanAmount: 1500000, // Up to 15 Lakhs
    interestRate: 4.0, // 4% p.a.
    tenureYears: 5,
    moratorium: 6,
    subsidyPercentage: 33, // Up to 33% capital subsidy
    genderCondition: "ALL",
    minAge: 18,
    maxAge: 58,
    educationConditions: [],
    authorizedPartnerTypes: ["SCA", "PSB", "RRB"],
    requiredDocuments: [
      { id: "doc-caste", name: "SC / Beneficiary Category Certificate", mandatory: true, description: "Issued by competent district authority" },
      { id: "doc-quotation", name: "Proforma Invoice / Machinery Quotation", mandatory: true, description: "Quotation from authorized equipment manufacturer" },
      { id: "doc-income", name: "Annual Income Verification", mandatory: true, description: "Tehsil income certificate" },
      { id: "doc-license", name: "Driving License / Trade License (if applicable)", mandatory: false, description: "For mechanized transport units" }
    ],
    applicationSteps: [
      "Select compliant mechanized sanitation equipment from certified vendors.",
      "Submit application to District SCA or municipal nodal officer.",
      "Capital subsidy credited upfront to reduce total loan burden.",
      "Technical operational training provided free of cost."
    ],
    lastUpdated: "2026-02-28",
    status: "ACTIVE"
  },
  {
    id: "NSFDC-GREEN-06",
    schemeName: "NSFDC Green Business Concessional Scheme (Solar & E-Mobility)",
    shortName: "Green Business Scheme",
    organization: "National Scheduled Castes Finance and Development Corporation (NSFDC)",
    description: "Concessional loans to promote climate-friendly enterprises such as E-Rickshaws, Solar Photovoltaic home lighting/water pumps, and Bio-fertilizer units among SC entrepreneurs.",
    dataSourceNotice: "DEMO DATA — NOT OFFICIAL",
    purpose: ["business", "transport", "solar", "agriculture", "green-energy", "e-rickshaw"],
    eligibleCategory: ["SC"],
    minimumIncome: 0,
    maximumIncome: 300000,
    minimumLoanAmount: 50000,
    maximumLoanAmount: 2000000, // Up to 20 Lakhs
    interestRate: 5.0, // 5% p.a.
    tenureYears: 5,
    moratorium: 6,
    subsidyPercentage: 20,
    genderCondition: "ALL",
    minAge: 18,
    maxAge: 55,
    educationConditions: [],
    authorizedPartnerTypes: ["SCA", "RRB", "PSB"],
    requiredDocuments: [
      { id: "doc-caste", name: "SC Caste Certificate", mandatory: true, description: "Valid SC certification" },
      { id: "doc-income", name: "Income Certificate (Below ₹3.0 Lakhs)", mandatory: true, description: "Issued by Revenue Inspector/Tehsildar" },
      { id: "doc-quote", name: "Vehicle / Equipment Quotation", mandatory: true, description: "From approved OEM dealer" },
      { id: "doc-id", name: "Aadhaar Card and Bank Account", mandatory: true, description: "Identity and DBT verification" }
    ],
    applicationSteps: [
      "Choose green energy equipment or electric commercial vehicle model.",
      "Submit quotation with application to State SC Development Corporation.",
      "Direct settlement of invoice to OEM upon sanction."
    ],
    lastUpdated: "2026-03-05",
    status: "ACTIVE"
  }
];

function getAllSchemes() {
  return DEMO_SCHEMES;
}

function getSchemeById(id) {
  return DEMO_SCHEMES.find(s => s.id === id) || null;
}

function getSchemeDocuments(id) {
  const scheme = getSchemeById(id);
  return scheme ? scheme.requiredDocuments : [];
}

module.exports = {
  getAllSchemes,
  getSchemeById,
  getSchemeDocuments,
  DEMO_SCHEMES
};
