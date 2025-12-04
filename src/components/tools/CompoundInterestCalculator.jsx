import React, { useState } from "react";

const CompoundInterestCalculator = () => {
  const [principal, setPrincipal] = useState(100000);
  const [interestRate, setInterestRate] = useState(10);
  const [timePeriod, setTimePeriod] = useState(5);
  const [compoundFrequency, setCompoundFrequency] = useState(12); // Monthly by default

  const frequencies = [
    { value: 1, label: "Annually", times: 1 },
    { value: 2, label: "Semi-Annually", times: 2 },
    { value: 4, label: "Quarterly", times: 4 },
    { value: 12, label: "Monthly", times: 12 },
    { value: 365, label: "Daily", times: 365 }
  ];

  const calculateCompoundInterest = () => {
    const rate = interestRate / 100;
    const n = compoundFrequency;
    const t = timePeriod;
    
    // Compound Interest Formula: A = P(1 + r/n)^(nt)
    const amount = principal * Math.pow(1 + rate / n, n * t);
    const interest = amount - principal;
    
    return {
      finalAmount: Math.round(amount),
      totalInterest: Math.round(interest),
      principal: principal
    };
  };

  const results = calculateCompoundInterest();

  return (
    <div className="bg-white rounded-3xl border-4 border-red-300 p-8 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Investment Details</h3>
          
          {/* Principal Amount */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Principal Amount
            </label>
            <input
              type="range"
              min="10000"
              max="10000000"
              step="10000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-40 px-4 py-2 border-2 border-red-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹10K - ₹1Cr</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Interest Rate (% per annum)
            </label>
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-red-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">1% - 30%</span>
            </div>
          </div>

          {/* Time Period */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Time Period (Years)
            </label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={timePeriod}
              onChange={(e) => setTimePeriod(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={timePeriod}
                onChange={(e) => setTimePeriod(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-red-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">1 - 30 Years</span>
            </div>
          </div>

          {/* Compound Frequency */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Compounding Frequency
            </label>
            <div className="space-y-2">
              {frequencies.map((freq) => (
                <label
                  key={freq.value}
                  className="flex items-center gap-3 p-3 rounded-lg border-2 border-red-100 hover:border-red-300 cursor-pointer transition-colors"
                >
                  <input
                    type="radio"
                    name="frequency"
                    value={freq.value}
                    checked={compoundFrequency === freq.value}
                    onChange={(e) => setCompoundFrequency(Number(e.target.value))}
                    className="w-4 h-4"
                  />
                  <span className="font-semibold text-slate-700">{freq.label}</span>
                  <span className="text-xs text-slate-500 ml-auto">
                    ({freq.times}x per year)
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Results</h3>
          
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-200">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Principal Amount</p>
                <p className="text-2xl font-bold text-red-600">
                  ₹{results.principal.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Interest Earned</p>
                <p className="text-2xl font-bold text-orange-600">
                  ₹{results.totalInterest.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div className="pt-4 border-t-2 border-red-200">
                <p className="text-sm text-slate-600 mb-1">Final Amount</p>
                <p className="text-4xl font-bold text-slate-800">
                  ₹{results.finalAmount.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          {/* Growth Visualization */}
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border-2 border-red-200">
              <span className="text-sm font-semibold text-slate-700">Growth Rate</span>
              <span className="text-xl font-bold text-red-600">
                {((results.finalAmount / principal - 1) * 100).toFixed(2)}%
              </span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border-2 border-orange-200">
              <span className="text-sm font-semibold text-slate-700">Interest to Principal Ratio</span>
              <span className="text-xl font-bold text-orange-600">
                {(results.totalInterest / principal).toFixed(2)}x
              </span>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-red-50 rounded-xl p-4 border-2 border-red-200">
            <p className="text-sm text-slate-700">
              <span className="font-bold">Power of Compounding:</span> Your investment of{" "}
              <span className="font-bold text-red-600">
                ₹{principal.toLocaleString('en-IN')}
              </span>{" "}
              will grow to{" "}
              <span className="font-bold text-green-600">
                ₹{results.finalAmount.toLocaleString('en-IN')}
              </span>{" "}
              in {timePeriod} years with {frequencies.find(f => f.value === compoundFrequency)?.label.toLowerCase()} compounding.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompoundInterestCalculator;
