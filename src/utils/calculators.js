/**
 * SIP Calculator
 * Monthly investment with compound growth
 */
export const calculateSIPReturns = (monthlyInvestment, annualRate, years) => {
  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;

  if (monthlyRate === 0) {
    return monthlyInvestment * months;
  }

  const futureValue =
    monthlyInvestment *
    (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate));

  const totalInvested = monthlyInvestment * months;
  const gains = futureValue - totalInvested;

  return {
    futureValue: Math.round(futureValue),
    totalInvested: Math.round(totalInvested),
    gains: Math.round(gains),
  };
};

/**
 * Lumpsum Calculator
 * One-time investment with compound growth
 */
export const calculateLumsumReturns = (principal, annualRate, years) => {
  const rateDecimal = annualRate / 100;
  const futureValue = principal * Math.pow(1 + rateDecimal, years);
  const gains = futureValue - principal;

  return {
    futureValue: Math.round(futureValue),
    totalInvested: principal,
    gains: Math.round(gains),
  };
};

/**
 * EMI Calculator
 * Loan EMI calculation
 */
export const calculateEMI = (principal, annualRate, loanTenureYears) => {
  const monthlyRate = annualRate / 12 / 100;
  const months = loanTenureYears * 12;

  if (monthlyRate === 0) {
    return {
      emi: Math.round(principal / months),
      totalPayment: principal,
      totalInterest: 0,
    };
  }

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return {
    emi: Math.round(emi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
  };
};

/**
 * Compound Interest Calculator
 */
export const calculateCompoundInterest = (
  principal,
  annualRate,
  years,
  frequency = 12
) => {
  const rateDecimal = annualRate / 100;
  const futureValue = principal * Math.pow(1 + rateDecimal / frequency, frequency * years);
  const interest = futureValue - principal;

  return {
    futureValue: Math.round(futureValue),
    principal: principal,
    interest: Math.round(interest),
  };
};

/**
 * Retirement Calculator
 * Calculate corpus needed for retirement
 */
export const calculateRetirementCorpus = (
  currentAge,
  retirementAge,
  monthlyExpense,
  inflationRate,
  returnRate
) => {
  const yearsToRetirement = retirementAge - currentAge;
  const lifeExpectancy = 80;
  const retirementYears = lifeExpectancy - retirementAge;

  // Inflate monthly expense to retirement age
  const inflatedMonthlyExpense =
    monthlyExpense * Math.pow(1 + inflationRate / 100, yearsToRetirement);

  const annualExpense = inflatedMonthlyExpense * 12;

  // Calculate corpus using Present Value of Annuity formula
  const monthlyReturn = returnRate / 12 / 100;
  const retirementMonths = retirementYears * 12;

  if (monthlyReturn === 0) {
    return {
      corpus: Math.round(annualExpense * retirementYears),
      monthlyExpense: Math.round(inflatedMonthlyExpense),
    };
  }

  const corpus =
    (annualExpense *
      (Math.pow(1 + monthlyReturn, retirementMonths) - 1)) /
    (monthlyReturn * Math.pow(1 + monthlyReturn, retirementMonths));

  return {
    corpus: Math.round(corpus),
    monthlyExpense: Math.round(inflatedMonthlyExpense),
  };
};

/**
 * SWP Calculator
 * Systematic Withdrawal Plan
 */
export const calculateSWP = (
  corpus,
  monthlyWithdrawal,
  annualReturn,
  yearsToWithdraw
) => {
  let remainingCorpus = corpus;
  const monthlyReturn = annualReturn / 12 / 100;
  const months = yearsToWithdraw * 12;
  let totalWithdrawn = 0;

  for (let i = 0; i < months; i++) {
    if (remainingCorpus <= 0) break;

    remainingCorpus = remainingCorpus * (1 + monthlyReturn) - monthlyWithdrawal;
    totalWithdrawn += monthlyWithdrawal;
  }

  return {
    remainingCorpus: Math.max(0, Math.round(remainingCorpus)),
    totalWithdrawn: Math.round(totalWithdrawn),
    sustainablePeriod: remainingCorpus > 0 ? yearsToWithdraw : Math.floor(totalWithdrawn / (monthlyWithdrawal * 12)),
  };
};

/**
 * Investment Goal Calculator
 * Calculate required monthly/lumpsum for a goal
 */
export const calculateInvestmentForGoal = (
  targetAmount,
  years,
  annualRate,
  investmentType = "sip"
) => {
  if (investmentType === "sip") {
    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    if (monthlyRate === 0) {
      return Math.round(targetAmount / months);
    }

    const monthlyInvestment =
      targetAmount /
      (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate));

    return Math.round(monthlyInvestment);
  } else {
    // Lumpsum
    const rateDecimal = annualRate / 100;
    const lumpsumRequired = targetAmount / Math.pow(1 + rateDecimal, years);
    return Math.round(lumpsumRequired);
  }
};

/**
 * Break Even Analysis
 * Calculate break-even point
 */
export const calculateBreakEven = (
  investment,
  monthlyReturn,
  breakEvenTarget
) => {
  let totalReturn = investment;
  let months = 0;

  while (totalReturn < breakEvenTarget && months < 1200) {
    totalReturn = totalReturn * (1 + monthlyReturn / 100) + monthlyReturn;
    months++;
  }

  return {
    months: months,
    years: (months / 12).toFixed(1),
    totalReturn: Math.round(totalReturn),
  };
};
