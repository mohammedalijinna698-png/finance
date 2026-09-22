/**
 * SC FINANCE NAVIGATOR - DETERMINISTIC EMI & REPAYMENT ENGINE
 * 
 * Computes monthly EMI, total interest, total repayment,
 * concession savings compared to commercial bank rates (e.g. 11.5%),
 * and amortization schedules.
 */

function calculateEMI({ principal, annualInterestRate, tenureYears, moratoriumMonths = 0 }) {
  const P = Number(principal) || 0;
  const annualRate = Number(annualInterestRate) || 0;
  const years = Number(tenureYears) || 5;
  const moratorium = Number(moratoriumMonths) || 0;

  if (P <= 0 || years <= 0) {
    return {
      monthlyEMI: 0,
      totalPrincipal: P,
      totalInterest: 0,
      totalRepayment: P,
      effectiveTenureMonths: years * 12,
      moratoriumMonths: moratorium,
      yearlyBreakdown: [],
      monthlyBreakdown: [],
      concessionSavings: 0
    };
  }

  const totalTenureMonths = years * 12;
  const repaymentMonths = Math.max(1, totalTenureMonths - moratorium);
  const monthlyRate = (annualRate / 100) / 12;

  let monthlyEMI = 0;
  let totalInterest = 0;

  if (monthlyRate === 0) {
    monthlyEMI = P / repaymentMonths;
    totalInterest = 0;
  } else {
    // Standard Reducing Balance EMI Formula: E = P * r * (1+r)^n / ((1+r)^n - 1)
    const factor = Math.pow(1 + monthlyRate, repaymentMonths);
    monthlyEMI = (P * monthlyRate * factor) / (factor - 1);
  }

  // Moratorium simple interest calculation during non-repayment window
  const moratoriumInterest = (P * (annualRate / 100) * (moratorium / 12));

  totalInterest = (monthlyEMI * repaymentMonths) - P + moratoriumInterest;
  const totalRepayment = P + totalInterest;

  // Calculate comparison with standard commercial rate (assume 11.5% APR)
  const commercialRate = 11.5;
  const commMonthlyRate = (commercialRate / 100) / 12;
  const commFactor = Math.pow(1 + commMonthlyRate, repaymentMonths);
  const commercialEMI = (P * commMonthlyRate * commFactor) / (commFactor - 1);
  const commercialTotalInterest = (commercialEMI * repaymentMonths) - P + (P * (commercialRate / 100) * (moratorium / 12));
  const concessionSavings = Math.max(0, commercialTotalInterest - totalInterest);

  // Generate Year-by-Year Schedule
  let remainingBalance = P;
  const yearlyBreakdown = [];
  const monthlyBreakdown = [];

  let currentYearPrincipal = 0;
  let currentYearInterest = 0;

  // Moratorium months tracking
  for (let m = 1; m <= moratorium; m++) {
    const interestForMonth = (remainingBalance * annualRate / 100) / 12;
    monthlyBreakdown.push({
      month: m,
      isMoratorium: true,
      emiPaid: 0,
      principalPaid: 0,
      interestPaid: Math.round(interestForMonth),
      remainingBalance: Math.round(remainingBalance)
    });
    currentYearInterest += interestForMonth;

    if (m % 12 === 0 || m === moratorium) {
      yearlyBreakdown.push({
        year: Math.ceil(m / 12),
        principalPaid: Math.round(currentYearPrincipal),
        interestPaid: Math.round(currentYearInterest),
        remainingBalance: Math.round(remainingBalance)
      });
      currentYearPrincipal = 0;
      currentYearInterest = 0;
    }
  }

  // Amortization repayment phase
  for (let m = 1; m <= repaymentMonths; m++) {
    const interestForMonth = remainingBalance * monthlyRate;
    const principalForMonth = monthlyEMI - interestForMonth;
    remainingBalance = Math.max(0, remainingBalance - principalForMonth);

    const actualMonthIndex = moratorium + m;
    monthlyBreakdown.push({
      month: actualMonthIndex,
      isMoratorium: false,
      emiPaid: Math.round(monthlyEMI),
      principalPaid: Math.round(principalForMonth),
      interestPaid: Math.round(interestForMonth),
      remainingBalance: Math.round(remainingBalance)
    });

    currentYearPrincipal += principalForMonth;
    currentYearInterest += interestForMonth;

    if (actualMonthIndex % 12 === 0 || m === repaymentMonths) {
      yearlyBreakdown.push({
        year: Math.ceil(actualMonthIndex / 12),
        principalPaid: Math.round(currentYearPrincipal),
        interestPaid: Math.round(currentYearInterest),
        remainingBalance: Math.round(remainingBalance)
      });
      currentYearPrincipal = 0;
      currentYearInterest = 0;
    }
  }

  return {
    principal: Math.round(P),
    annualInterestRate: annualRate,
    tenureYears: years,
    moratoriumMonths: moratorium,
    repaymentMonths,
    monthlyEMI: Math.round(monthlyEMI),
    totalInterest: Math.round(totalInterest),
    totalRepayment: Math.round(totalRepayment),
    concessionSavings: Math.round(concessionSavings),
    commercialRateComparison: {
      commercialInterestRate: commercialRate,
      commercialEMI: Math.round(commercialEMI),
      commercialTotalInterest: Math.round(commercialTotalInterest),
      commercialTotalRepayment: Math.round(P + commercialTotalInterest)
    },
    yearlyBreakdown,
    monthlyBreakdown: monthlyBreakdown.slice(0, 36) // first 3 years detailed preview
  };
}

module.exports = {
  calculateEMI
};
