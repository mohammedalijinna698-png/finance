const express = require('express');
const router = express.Router();

const { getAllSchemes, getSchemeById, getSchemeDocuments } = require('../services/schemeService');
const { getAllPartners, getPartnerById } = require('../services/partnerService');
const { checkEligibility } = require('../rules/eligibilityEngine');
const { calculateEMI } = require('../rules/emiEngine');
const { routeChannelPartners } = require('../rules/routerEngine');
const { parseNaturalLanguageProfile } = require('../services/aiService');

// --- 1. SCHEMES ENDPOINTS ---

// GET /api/schemes - List all available schemes
router.get('/schemes', (req, res) => {
  try {
    const { purpose, category } = req.query;
    let schemes = getAllSchemes();

    if (purpose) {
      schemes = schemes.filter(s => s.purpose.includes(purpose.toLowerCase()));
    }
    if (category) {
      schemes = schemes.filter(s => s.eligibleCategory.includes(category.toUpperCase()));
    }

    res.json({
      success: true,
      count: schemes.length,
      dataSourceNotice: "DEMO DATA — NOT OFFICIAL",
      data: schemes
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/schemes/:id - Get specific scheme details
router.get('/schemes/:id', (req, res) => {
  try {
    const scheme = getSchemeById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ success: false, error: 'Scheme not found' });
    }
    res.json({ success: true, data: scheme });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/schemes/:id/documents - Get scheme-specific document checklist
router.get('/schemes/:id/documents', (req, res) => {
  try {
    const documents = getSchemeDocuments(req.params.id);
    res.json({ success: true, schemeId: req.params.id, data: documents });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- 2. RULE-BASED ELIGIBILITY & SCHEME MATCHING ---

// POST /api/eligibility/check - Check single scheme eligibility
router.post('/eligibility/check', (req, res) => {
  try {
    const { profile, schemeId } = req.body;
    if (!profile || !schemeId) {
      return res.status(400).json({ success: false, error: 'Profile and schemeId are required.' });
    }

    const scheme = getSchemeById(schemeId);
    if (!scheme) {
      return res.status(404).json({ success: false, error: 'Scheme not found' });
    }

    const result = checkEligibility(profile, scheme);
    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/schemes/match - Deterministic batch matching across all schemes
router.post('/schemes/match', (req, res) => {
  try {
    const profile = req.body;
    const allSchemes = getAllSchemes();

    const evaluations = allSchemes.map(scheme => {
      const eligibility = checkEligibility(profile, scheme);
      return {
        scheme,
        eligibility
      };
    });

    // Sort: Eligible first, then descending match score
    evaluations.sort((a, b) => {
      if (a.eligibility.isEligible && !b.eligibility.isEligible) return -1;
      if (!a.eligibility.isEligible && b.eligibility.isEligible) return 1;
      return b.eligibility.matchScore - a.eligibility.matchScore;
    });

    const eligibleList = evaluations.filter(e => e.eligibility.isEligible);
    const nonEligibleList = evaluations.filter(e => !e.eligibility.isEligible);

    res.json({
      success: true,
      totalEvaluated: evaluations.length,
      eligibleCount: eligibleList.length,
      data: {
        allEvaluations: evaluations,
        eligibleSchemes: eligibleList,
        nonEligibleSchemes: nonEligibleList
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- 3. EMI & REPAYMENT CALCULATOR ---

// POST /api/emi/calculate - Deterministic EMI engine
router.post('/emi/calculate', (req, res) => {
  try {
    const { principal, annualInterestRate, tenureYears, moratoriumMonths } = req.body;

    const calculation = calculateEMI({
      principal: Number(principal),
      annualInterestRate: Number(annualInterestRate),
      tenureYears: Number(tenureYears),
      moratoriumMonths: Number(moratoriumMonths || 0)
    });

    res.json({
      success: true,
      data: calculation
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- 4. CHANNEL PARTNER ROUTING ---

// GET /api/partners - Get all channel partners
router.get('/partners', (req, res) => {
  try {
    const partners = getAllPartners();
    res.json({ success: true, count: partners.length, data: partners });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/partners/route - Geo-spatial & scheme authorization routing
router.post('/partners/route', (req, res) => {
  try {
    const { userLocation, schemeId, filterType, maxDistanceKm } = req.body;
    const allPartners = getAllPartners();

    const routedResults = routeChannelPartners({
      userLocation: userLocation || { lat: 28.6139, lng: 77.2090, state: 'Delhi' },
      schemeId: schemeId || 'NSFDC-TL-01',
      allPartners,
      filterType: filterType || 'ALL',
      maxDistanceKm: maxDistanceKm || 1000
    });

    res.json({
      success: true,
      data: routedResults
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- 5. AI / NLP PROFILE PARSER ---

// POST /api/ai/parse-profile - Natural language requirement parser
router.post('/ai/parse-profile', (req, res) => {
  try {
    const { userPrompt } = req.body;
    if (!userPrompt) {
      return res.status(400).json({ success: false, error: 'userPrompt is required' });
    }

    const parsed = parseNaturalLanguageProfile(userPrompt);
    res.json({
      success: true,
      data: parsed
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
