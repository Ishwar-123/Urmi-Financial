import { useState, useCallback } from "react";

const useCalculator = (initialState = {}) => {
  const [values, setValues] = useState({
    principal: 100000,
    rate: 12,
    tenure: 10,
    frequency: "monthly",
    result: 0,
    ...initialState,
  });

  const handleChange = useCallback((field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value === "" ? "" : Number(value),
    }));
  }, []);

  const handleReset = useCallback(() => {
    setValues((prev) => ({
      ...prev,
      principal: initialState.principal || 100000,
      rate: initialState.rate || 12,
      tenure: initialState.tenure || 10,
      result: 0,
    }));
  }, [initialState]);

  // SIP Calculator
  const calculateSIP = useCallback((principal, rate, tenure) => {
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    const monthlyInvestment = principal;

    if (monthlyRate === 0) {
      return monthlyInvestment * months;
    }

    const futureValue =
      monthlyInvestment *
      (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate));

    return futureValue;
  }, []);

  // Lumpsum Calculator
  const calculateLumpsum = useCallback((principal, rate, tenure) => {
    const rateDecimal = rate / 100;
    const years = tenure;
    return principal * Math.pow(1 + rateDecimal, years);
  }, []);

  // Compound Interest Calculator
  const calculateCompoundInterest = useCallback(
    (principal, rate, tenure, frequency = "yearly") => {
      const n =
        frequency === "yearly"
          ? 1
          : frequency === "half-yearly"
          ? 2
          : frequency === "quarterly"
          ? 4
          : 12;

      const rateDecimal = rate / 100;
      const years = tenure;

      return principal * Math.pow(1 + rateDecimal / n, n * years);
    },
    []
  );

  // EMI Calculator
  const calculateEMI = useCallback((principal, rate, tenure) => {
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;

    if (monthlyRate === 0) {
      return principal / months;
    }

    const emi =
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    return emi;
  }, []);

  // Retirement Calculator
  const calculateRetirement = useCallback(
    (currentAge, retirementAge, currentExpense, inflation, annualReturn) => {
      const yearsToRetirement = retirementAge - currentAge;
      const inflatedExpense =
        currentExpense * Math.pow(1 + inflation / 100, yearsToRetirement);
      const assumedRetirementYears = 30;

      const monthlyReturn = annualReturn / 12 / 100;
      const months = assumedRetirementYears * 12;

      if (monthlyReturn === 0) {
        return inflatedExpense * 12 * assumedRetirementYears;
      }

      const requiredCorpus =
        (inflatedExpense * 12 *
          (Math.pow(1 + monthlyReturn, months) - 1)) /
        (monthlyReturn * Math.pow(1 + monthlyReturn, months));

      return requiredCorpus;
    },
    []
  );

  // SWP Calculator
  const calculateSWP = useCallback((corpus, withdrawal, rate, duration) => {
    let remaining = corpus;
    const monthlyWithdrawal = withdrawal;
    const monthlyRate = rate / 12 / 100;

    for (let i = 0; i < duration * 12; i++) {
      remaining = remaining * (1 + monthlyRate) - monthlyWithdrawal;
      if (remaining <= 0) return 0;
    }

    return remaining;
  }, []);

  return {
    values,
    handleChange,
    handleReset,
    calculateSIP,
    calculateLumpsum,
    calculateCompoundInterest,
    calculateEMI,
    calculateRetirement,
    calculateSWP,
    setResult: (result) => setValues((prev) => ({ ...prev, result })),
  };
};

export default useCalculator;
