/**
 * SC FINANCE NAVIGATOR - DETERMINISTIC RULE-BASED ELIGIBILITY ENGINE
 * 
 * CORE PRINCIPLE:
 * "AI assists understanding; verified rules determine eligibility."
 * Deterministic rules check criteria and provide transparent reasons.
 */

function checkEligibility(profile, scheme) {
  const reasons = [];
  const failures = [];
  const warnings = [];

  // Default criteria breakdown
  const criteria = {
    casteCategory: { status: 'PASS', message: '' },
    incomeLimit: { status: 'PASS', message: '' },
    projectCost: { status: 'PASS', message: '' },
    purposeMatch: { status: 'PASS', message: '' },
    education: { status: 'PASS', message: '' },
    age: { status: 'PASS', message: '' },
    gender: { status: 'PASS', message: '' }
  };

  // 1. Social Category Check
  const userCategory = (profile.category || 'SC').toUpperCase();
  const eligibleCategories = (scheme.eligibleCategory || ['SC']).map(c => c.toUpperCase());
  
  if (eligibleCategories.includes('ALL') || eligibleCategories.includes(userCategory)) {
    criteria.casteCategory.status = 'PASS';
    criteria.casteCategory.message = `Applicant category (${userCategory}) matches the scheme mandate (${eligibleCategories.join(', ')}).`;
    reasons.push(`Target beneficiary category '${userCategory}' is eligible.`);
  } else {
    criteria.casteCategory.status = 'FAIL';
    criteria.casteCategory.message = `Applicant belongs to ${userCategory}, but scheme is dedicated to ${eligibleCategories.join(', ')}.`;
    failures.push(`Category mismatch: Requires ${eligibleCategories.join(', ')}.`);
  }

  // 2. Annual Family Income Check
  const userIncome = Number(profile.annualIncome) || 0;
  const maxIncome = scheme.maximumIncome !== undefined ? Number(scheme.maximumIncome) : Infinity;
  const minIncome = scheme.minimumIncome !== undefined ? Number(scheme.minimumIncome) : 0;

  if (maxIncome !== Infinity && userIncome > maxIncome) {
    criteria.incomeLimit.status = 'FAIL';
    criteria.incomeLimit.message = `Annual family income (₹${userIncome.toLocaleString('en-IN')}) exceeds ceiling limit of ₹${maxIncome.toLocaleString('en-IN')}.`;
    failures.push(`Income exceeds maximum permissible limit of ₹${maxIncome.toLocaleString('en-IN')}.`);
  } else if (userIncome < minIncome) {
    criteria.incomeLimit.status = 'FAIL';
    criteria.incomeLimit.message = `Annual family income (₹${userIncome.toLocaleString('en-IN')}) is below minimum threshold of ₹${minIncome.toLocaleString('en-IN')}.`;
    failures.push(`Income is below minimum requirement of ₹${minIncome.toLocaleString('en-IN')}.`);
  } else {
    criteria.incomeLimit.status = 'PASS';
    const limitText = maxIncome === Infinity ? 'No income ceiling' : `Within ₹${maxIncome.toLocaleString('en-IN')} limit`;
    criteria.incomeLimit.message = `Annual income (₹${userIncome.toLocaleString('en-IN')}) is verified within guidelines (${limitText}).`;
    reasons.push(`Income (₹${userIncome.toLocaleString('en-IN')}) satisfies income criteria.`);
  }

  // 3. Project Cost / Loan Requirement Check
  const requestedAmount = Number(profile.projectCost) || Number(profile.loanAmount) || 0;
  const maxLoan = scheme.maximumLoanAmount !== undefined ? Number(scheme.maximumLoanAmount) : Infinity;
  const minLoan = scheme.minimumLoanAmount !== undefined ? Number(scheme.minimumLoanAmount) : 0;

  if (requestedAmount > 0) {
    if (requestedAmount > maxLoan) {
      criteria.projectCost.status = 'FAIL';
      criteria.projectCost.message = `Requested project cost (₹${requestedAmount.toLocaleString('en-IN')}) exceeds scheme maximum of ₹${maxLoan.toLocaleString('en-IN')}.`;
      failures.push(`Loan requirement ₹${requestedAmount.toLocaleString('en-IN')} exceeds scheme maximum of ₹${maxLoan.toLocaleString('en-IN')}.`);
    } else if (requestedAmount < minLoan) {
      criteria.projectCost.status = 'FAIL';
      criteria.projectCost.message = `Requested project cost (₹${requestedAmount.toLocaleString('en-IN')}) is below minimum project size of ₹${minLoan.toLocaleString('en-IN')}.`;
      failures.push(`Loan requirement ₹${requestedAmount.toLocaleString('en-IN')} is below scheme minimum of ₹${minLoan.toLocaleString('en-IN')}.`);
    } else {
      criteria.projectCost.status = 'PASS';
      criteria.projectCost.message = `Project cost ₹${requestedAmount.toLocaleString('en-IN')} is within financial scale (₹${minLoan.toLocaleString('en-IN')} - ₹${maxLoan.toLocaleString('en-IN')}).`;
      reasons.push(`Project cost matches financial ceiling limits.`);
    }
  } else {
    criteria.projectCost.status = 'WARN';
    criteria.projectCost.message = 'Project cost not provided. Scheme eligibility assumes typical range.';
    warnings.push('Project cost not specified in profile.');
  }

  // 4. Purpose Match Check
  const userPurpose = (profile.purpose || '').toLowerCase();
  const schemePurposes = Array.isArray(scheme.purpose) 
    ? scheme.purpose.map(p => p.toLowerCase()) 
    : [String(scheme.purpose).toLowerCase()];

  const isPurposeMatch = schemePurposes.some(sp => 
    sp === 'all' || 
    sp === userPurpose || 
    userPurpose.includes(sp) || 
    sp.includes(userPurpose) ||
    (userPurpose === 'business' && ['entrepreneurship', 'self-employment', 'micro-enterprise', 'trade', 'services'].includes(sp)) ||
    (userPurpose === 'education' && ['higher-education', 'professional-courses', 'overseas-studies'].includes(sp)) ||
    (userPurpose === 'agriculture' && ['farming', 'allied-activities', 'dairy', 'poultry'].includes(sp))
  );

  if (isPurposeMatch || !userPurpose) {
    criteria.purposeMatch.status = 'PASS';
    criteria.purposeMatch.message = `Requested purpose '${userPurpose || 'General'}' aligns with scheme focus area: ${schemePurposes.join(', ')}.`;
    reasons.push(`Purpose '${userPurpose || 'All Purpose'}' is supported under this scheme.`);
  } else {
    criteria.purposeMatch.status = 'FAIL';
    criteria.purposeMatch.message = `Purpose '${userPurpose}' is not covered. Scheme covers: ${schemePurposes.join(', ')}.`;
    failures.push(`Purpose mismatch: Scheme specifically caters to ${schemePurposes.join(', ')}.`);
  }

  // 5. Gender Specific Requirements (e.g., Mahila Samriddhi Yojana)
  if (scheme.genderCondition && scheme.genderCondition.toUpperCase() === 'FEMALE') {
    const userGender = (profile.gender || '').toUpperCase();
    if (userGender && userGender !== 'FEMALE') {
      criteria.gender.status = 'FAIL';
      criteria.gender.message = 'This scheme is specifically dedicated to female beneficiaries.';
      failures.push('Exclusive women entrepreneurship scheme.');
    } else {
      criteria.gender.status = 'PASS';
      criteria.gender.message = 'Gender eligibility satisfied for Women Concessional Scheme.';
      reasons.push('Meets women entrepreneurship mandate.');
    }
  }

  // 6. Age Check
  const userAge = Number(profile.age) || 0;
  if (userAge > 0) {
    const minAge = scheme.minAge || 18;
    const maxAge = scheme.maxAge || 65;
    if (userAge < minAge || userAge > maxAge) {
      criteria.age.status = 'FAIL';
      criteria.age.message = `Applicant age (${userAge}) is outside the permitted bracket (${minAge} - ${maxAge} years).`;
      failures.push(`Age ${userAge} outside permitted bracket of ${minAge}-${maxAge} years.`);
    } else {
      criteria.age.status = 'PASS';
      criteria.age.message = `Age (${userAge} yrs) satisfies age guidelines (${minAge}-${maxAge} yrs).`;
      reasons.push(`Applicant age is within permissible range.`);
    }
  }

  // 7. Education Check (For Education Loans)
  if (scheme.educationConditions && scheme.educationConditions.length > 0) {
    const userEdu = (profile.education || '').toLowerCase();
    if (userEdu) {
      criteria.education.status = 'PASS';
      criteria.education.message = `Education status (${userEdu}) documented.`;
      reasons.push(`Academic credentials noted for educational financing.`);
    } else {
      criteria.education.status = 'WARN';
      criteria.education.message = 'Admission/Course admission letter required for final sanction.';
      warnings.push('Course admission proof needed.');
    }
  }

  // Final Eligibility Status Computation
  let status = 'ELIGIBLE';
  let isEligible = true;

  if (failures.length > 0) {
    status = 'NOT_ELIGIBLE';
    isEligible = false;
  } else if (warnings.length > 0 && reasons.length > 0) {
    status = 'MORE_INFO_REQUIRED';
    isEligible = true;
  }

  return {
    schemeId: scheme.id,
    schemeName: scheme.schemeName,
    status,
    isEligible,
    matchScore: calculateMatchScore(criteria, isEligible),
    reasons,
    failures,
    warnings,
    criteriaBreakdown: criteria,
    estimatedConcession: {
      interestRate: scheme.interestRate,
      moratorium: scheme.moratorium,
      maxTenureYears: scheme.tenureYears || 5,
      subsidyPercentage: scheme.subsidyPercentage || 0
    }
  };
}

function calculateMatchScore(criteria, isEligible) {
  if (!isEligible) return 20;
  let score = 70;
  if (criteria.casteCategory.status === 'PASS') score += 10;
  if (criteria.incomeLimit.status === 'PASS') score += 10;
  if (criteria.purposeMatch.status === 'PASS') score += 5;
  if (criteria.projectCost.status === 'PASS') score += 5;
  return Math.min(score, 100);
}

module.exports = {
  checkEligibility
};
