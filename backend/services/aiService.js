/**
 * SC FINANCE NAVIGATOR - AI / NLP PROFILE PARSER SERVICE
 * 
 * CORE PRINCIPLE:
 * "AI assists understanding and multilingual interaction; 
 * verified deterministic rules determine eligibility."
 * 
 * Extracts structured parameters from natural language user input.
 */

function parseNaturalLanguageProfile(userText) {
  const text = (userText || '').toLowerCase();
  
  const extracted = {
    purpose: '',
    projectCost: null,
    annualIncome: null,
    category: 'SC', // Default focus
    gender: 'ALL',
    education: '',
    businessType: '',
    location: '',
    confidence: 0.85,
    extractedEntities: []
  };

  // 1. Amount Extraction (₹, lakh, lac, k, thousand, crore)
  // Check for "5 lakh", "500000", "50k", "10 lac", "1.5 lakh"
  const lakhMatch = text.match(/(\d+(\.\d+)?)\s*(lakh|lakhs|lac|lacs)/i);
  const croreMatch = text.match(/(\d+(\.\d+)?)\s*(crore|cr)/i);
  const kMatch = text.match(/(\d+(\.\d+)?)\s*(k|thousand|hazaar)/i);
  const directNumMatch = text.match(/(?:rs\.?|inr|₹)?\s*(\d{4,8})/i);

  if (croreMatch) {
    extracted.projectCost = parseFloat(croreMatch[1]) * 10000000;
    extracted.extractedEntities.push({ entity: 'projectCost', value: extracted.projectCost, raw: croreMatch[0] });
  } else if (lakhMatch) {
    extracted.projectCost = parseFloat(lakhMatch[1]) * 100000;
    extracted.extractedEntities.push({ entity: 'projectCost', value: extracted.projectCost, raw: lakhMatch[0] });
  } else if (kMatch) {
    extracted.projectCost = parseFloat(kMatch[1]) * 1000;
    extracted.extractedEntities.push({ entity: 'projectCost', value: extracted.projectCost, raw: kMatch[0] });
  } else if (directNumMatch && parseInt(directNumMatch[1], 10) >= 10000) {
    extracted.projectCost = parseInt(directNumMatch[1], 10);
    extracted.extractedEntities.push({ entity: 'projectCost', value: extracted.projectCost, raw: directNumMatch[0] });
  }

  // 2. Income Extraction (e.g. "income 2 lakh", "earn 1.5 lpa", "salary 20000")
  const incomeLakhMatch = text.match(/(?:income|family income|earning|salary|kamai|aamdani)[^0-9]*(\d+(\.\d+)?)\s*(lakh|lakhs|lac|k|thousand)?/i);
  if (incomeLakhMatch) {
    const val = parseFloat(incomeLakhMatch[1]);
    const unit = (incomeLakhMatch[3] || '').toLowerCase();
    if (unit.includes('lakh') || unit.includes('lac')) {
      extracted.annualIncome = val * 100000;
    } else if (unit.includes('k') || unit.includes('thousand')) {
      extracted.annualIncome = val * 1000 * 12; // annualized if monthly
    } else if (val < 50) {
      extracted.annualIncome = val * 100000; // e.g. "income 2.5"
    } else {
      extracted.annualIncome = val;
    }
    extracted.extractedEntities.push({ entity: 'annualIncome', value: extracted.annualIncome, raw: incomeLakhMatch[0] });
  }

  // 3. Purpose Extraction
  if (text.includes('education') || text.includes('study') || text.includes('college') || text.includes('mtech') || text.includes('btech') || text.includes('degree') || text.includes('padhai')) {
    extracted.purpose = 'education';
    extracted.extractedEntities.push({ entity: 'purpose', value: 'education' });
  } else if (text.includes('women') || text.includes('mahila') || text.includes('tailor') || text.includes('silai') || text.includes('shg') || text.includes('boutique')) {
    extracted.purpose = 'business';
    extracted.gender = 'FEMALE';
    extracted.businessType = text.includes('tailor') || text.includes('silai') ? 'tailoring' : 'micro-enterprise';
    extracted.extractedEntities.push({ entity: 'purpose', value: 'business' }, { entity: 'gender', value: 'FEMALE' });
  } else if (text.includes('dairy') || text.includes('farming') || text.includes('agriculture') || text.includes('krishi') || text.includes('pashupalan') || text.includes('poultry')) {
    extracted.purpose = 'business';
    extracted.businessType = 'dairy_farming';
    extracted.extractedEntities.push({ entity: 'purpose', value: 'business' }, { entity: 'businessType', value: 'dairy_farming' });
  } else if (text.includes('rickshaw') || text.includes('e-rickshaw') || text.includes('solar') || text.includes('green') || text.includes('ev')) {
    extracted.purpose = 'business';
    extracted.businessType = 'e-rickshaw_green_energy';
    extracted.extractedEntities.push({ entity: 'purpose', value: 'business' }, { entity: 'businessType', 'value': 'green_energy' });
  } else if (text.includes('clean') || text.includes('sanitation') || text.includes('safai') || text.includes('swachh') || text.includes('waste')) {
    extracted.purpose = 'business';
    extracted.businessType = 'sanitation_equipment';
    extracted.extractedEntities.push({ entity: 'purpose', value: 'business' }, { entity: 'businessType', value: 'sanitation' });
  } else if (text.includes('business') || text.includes('shop') || text.includes('dukan') || text.includes('enterprise') || text.includes('startup') || text.includes('karobar')) {
    extracted.purpose = 'business';
    extracted.extractedEntities.push({ entity: 'purpose', value: 'business' });
  }

  // 4. Location Extraction
  const locations = [
    { name: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 },
    { name: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090 },
    { name: 'New Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090 },
    { name: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777 },
    { name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
    { name: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
    { name: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
    { name: 'Moradabad', state: 'Uttar Pradesh', lat: 28.8389, lng: 78.7768 },
    { name: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lng: 78.0081 },
    { name: 'Kanpur', state: 'Uttar Pradesh', lat: 26.4499, lng: 80.3319 },
    { name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lng: 82.9739 },
    { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
    { name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lng: 79.0882 },
    { name: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867 },
    { name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639 }
  ];

  for (const loc of locations) {
    if (text.includes(loc.name.toLowerCase())) {
      extracted.location = `${loc.name}, ${loc.state}`;
      extracted.coordinates = { lat: loc.lat, lng: loc.lng };
      extracted.state = loc.state;
      extracted.district = loc.name;
      extracted.extractedEntities.push({ entity: 'location', value: extracted.location });
      break;
    }
  }

  // 5. Gender Recognition
  if (text.includes('female') || text.includes('woman') || text.includes('women') || text.includes('mahila') || text.includes('ladki')) {
    extracted.gender = 'FEMALE';
  } else if (text.includes('male') || text.includes('man') || text.includes('purush') || text.includes('ladka')) {
    extracted.gender = 'MALE';
  }

  // 6. Caste Category
  if (text.includes('scheduled caste') || text.includes('sc') || text.includes('dalit') || text.includes('anusuchit jati')) {
    extracted.category = 'SC';
  } else if (text.includes('st') || text.includes('scheduled tribe')) {
    extracted.category = 'ST';
  }

  return {
    rawPrompt: userText,
    parsedProfile: extracted,
    summaryMessage: generateParsedSummary(extracted)
  };
}

function generateParsedSummary(profile) {
  const parts = [];
  if (profile.purpose) parts.push(`Purpose: ${profile.purpose.toUpperCase()}`);
  if (profile.projectCost) parts.push(`Requirement: ₹${profile.projectCost.toLocaleString('en-IN')}`);
  if (profile.annualIncome) parts.push(`Annual Income: ₹${profile.annualIncome.toLocaleString('en-IN')}`);
  if (profile.location) parts.push(`Location: ${profile.location}`);
  if (profile.gender && profile.gender !== 'ALL') parts.push(`Gender: ${profile.gender}`);
  return parts.length > 0 
    ? `Successfully extracted profile: ${parts.join(' | ')}`
    : 'Could not extract specific details. Please use the structured form or provide more details like loan amount and purpose.';
}

module.exports = {
  parseNaturalLanguageProfile
};
