import React, { useState } from "react";

const RetirementCalculator = () => {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [monthlyExpenses, setMonthlyExpenses] = useState(50000);
  const [currentSavings, setCurrentSavings] = useState(500000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [inflationRate, setInflationRate] = useState(6);

  const calculateRetirement = () => {
    const yearsToRetirement = retirementAge - currentAge;
    const yearsAfterRetirement = 85 - retirementAge; // Assume life expectancy 85
    
    // Future monthly expenses considering inflation
    const futureMonthlyExpenses = monthlyExpenses * Math.pow(1 + inflationRate / 100, yearsToRetirement);
    
    // Corpus needed at retirement (considering post-retirement inflation)
    const postReturnRate = expectedReturn - inflationRate;
    const monthlyPostRate = postReturnRate / 12 / 100;
    const monthsAfterRetirement = yearsAfterRetirement * 12;
    
    let corpusNeeded;
    if (monthlyPostRate === 0) {
      corpusNeeded = futureMonthlyExpenses * monthsAfterRetirement;
    } else {
      corpusNeeded = futureMonthlyExpenses * ((1 - Math.pow(1 + monthlyPostRate, -monthsAfterRetirement)) / monthlyPostRate);
    }
    
    // Future value of current savings
    const futureValueOfSavings = currentSavings * Math.pow(1 + expectedReturn / 100, yearsToRetirement);
    
    // Additional corpus needed
    const additionalCorpusNeeded = Math.max(0, corpusNeeded - futureValueOfSavings);
    
    // Monthly SIP needed
    const monthlyRate = expectedReturn / 12 / 100;
    const months = yearsToRetirement * 12;
    let monthlySIPNeeded = 0;
    
    if (additionalCorpusNeeded > 0 && monthlyRate > 0) {
      monthlySIPNeeded = additionalCorpusNeeded * monthlyRate / ((Math.pow(1 + monthlyRate, months) - 1) * (1 + monthlyRate));
    }
    
    return {
      corpusNeeded: Math.round(corpusNeeded),
      futureMonthlyExpenses: Math.round(futureMonthlyExpenses),
      yearsToRetirement,
      yearsAfterRetirement,
      futureValueOfSavings: Math.round(futureValueOfSavings),
      monthlySIPNeeded: Math.round(monthlySIPNeeded)
    };
  };

  const results = calculateRetirement();

  return (
    <div className="bg-white rounded-3xl border-4 border-green-300 p-8 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Your Details</h3>
          
          {/* Current Age */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Current Age
            </label>
            <input
              type="range"
              min="18"
              max="60"
              step="1"
              value={currentAge}
              onChange={(e) => setCurrentAge(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">18 - 60 years</span>
            </div>
          </div>

          {/* Retirement Age */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Retirement Age
            </label>
            <input
              type="range"
              min={currentAge + 1}
              max="75"
              step="1"
              value={retirementAge}
              onChange={(e) => setRetirementAge(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">{currentAge + 1} - 75 years</span>
            </div>
          </div>

          {/* Monthly Expenses */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Current Monthly Expenses
            </label>
            <input
              type="range"
              min="10000"
              max="500000"
              step="5000"
              value={monthlyExpenses}
              onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={monthlyExpenses}
                onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
                className="w-40 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹10K - ₹5L</span>
            </div>
          </div>

          {/* Current Savings */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Current Savings
            </label>
            <input
              type="range"
              min="0"
              max="10000000"
              step="50000"
              value={currentSavings}
              onChange={(e) => setCurrentSavings(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={currentSavings}
                onChange={(e) => setCurrentSavings(Number(e.target.value))}
                className="w-40 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹0 - ₹1Cr</span>
            </div>
          </div>

          {/* Expected Return */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Expected Return (% p.a.)
            </label>
            <input
              type="range"
              min="6"
              max="20"
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">6% - 20%</span>
            </div>
          </div>

          {/* Inflation Rate */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Inflation Rate (% p.a.)
            </label>
            <input
              type="range"
              min="3"
              max="12"
              step="0.5"
              value={inflationRate}
              onChange={(e) => setInflationRate(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">3% - 12%</span>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Retirement Plan</h3>
          
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 border-2 border-green-200">
            <div className="space-y-4">
              <div className="text-center pb-4 border-b-2 border-green-200">
                <p className="text-sm text-slate-600 mb-1">Corpus Needed at Retirement</p>
                <p className="text-4xl font-bold text-green-600">
                  ₹{(results.corpusNeeded / 10000000).toFixed(2)}Cr
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  (₹{results.corpusNeeded.toLocaleString('en-IN')})
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Years to Retirement</p>
                <p className="text-xl font-bold text-blue-600">
                  {results.yearsToRetirement} years
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Future Monthly Expenses</p>
                <p className="text-xl font-bold text-slate-700">
                  ₹{results.futureMonthlyExpenses.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Current Savings Will Grow To</p>
                <p className="text-xl font-bold text-green-600">
                  ₹{results.futureValueOfSavings.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div className="pt-4 border-t-2 border-green-200 bg-yellow-50 rounded-xl p-4">
                <p className="text-sm text-slate-600 mb-1">Monthly SIP Needed</p>
                <p className="text-3xl font-bold text-orange-600">
                  ₹{results.monthlySIPNeeded.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-slate-600 mt-2">
                  Start investing this amount monthly to reach your retirement goal
                </p>
              </div>
            </div>
          </div>

          {/* Retirement Info */}
          <div className="bg-green-50 rounded-xl p-4 border-2 border-green-200">
            <p className="text-sm text-slate-700">
              <span className="font-bold">Retirement Duration:</span> Your retirement corpus should last for{" "}
              <span className="font-bold text-green-600">
                {results.yearsAfterRetirement} years
              </span>
              {" "}(till age 85)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetirementCalculator;
