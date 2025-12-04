import React, { useState } from "react";

const LumpsumCalculator = () => {
  const [investment, setInvestment] = useState(100000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);

  const calculateLumpsum = () => {
    const rate = expectedReturn / 100;
    const futureValue = investment * Math.pow(1 + rate, timePeriod);
    const totalReturns = futureValue - investment;
    
    return {
      futureValue: Math.round(futureValue),
      totalInvestment: investment,
      totalReturns: Math.round(totalReturns)
    };
  };

  const results = calculateLumpsum();

  return (
    <div className="bg-white rounded-3xl border-4 border-green-300 p-8 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Investment Details</h3>
          
          {/* Total Investment */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Total Investment
            </label>
            <input
              type="range"
              min="10000"
              max="10000000"
              step="10000"
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={investment}
                onChange={(e) => setInvestment(Number(e.target.value))}
                className="w-40 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹10K - ₹1Cr</span>
            </div>
          </div>

          {/* Expected Return */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Expected Return Rate (% per annum)
            </label>
            <input
              type="range"
              min="1"
              max="30"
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
              max="40"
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
                className="w-32 px-4 py-2 border-2 border-green-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">1 - 40 Years</span>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Results</h3>
          
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 border-2 border-green-200">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Investment</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹{results.totalInvestment.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Estimated Returns</p>
                <p className="text-2xl font-bold text-blue-600">
                  ₹{results.totalReturns.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div className="pt-4 border-t-2 border-green-200">
                <p className="text-sm text-slate-600 mb-1">Total Value</p>
                <p className="text-4xl font-bold text-slate-800">
                  ₹{results.futureValue.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          {/* Growth Info */}
          <div className="bg-green-50 rounded-xl p-4 border-2 border-green-200">
            <p className="text-sm text-slate-700">
              <span className="font-bold">Growth:</span> Your investment will grow{" "}
              <span className="font-bold text-green-600">
                {((results.futureValue / investment - 1) * 100).toFixed(1)}%
              </span>{" "}
              in {timePeriod} years
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LumpsumCalculator;
  