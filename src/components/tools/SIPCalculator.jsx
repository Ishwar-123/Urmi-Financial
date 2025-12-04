import React, { useState } from "react";

const SIPCalculator = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);

  const calculateSIP = () => {
    const monthlyRate = expectedReturn / 12 / 100;
    const months = timePeriod * 12;
    
    const futureValue = monthlyInvestment * 
      (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    
    const totalInvestment = monthlyInvestment * months;
    const totalReturns = futureValue - totalInvestment;
    
    return {
      futureValue: Math.round(futureValue),
      totalInvestment: Math.round(totalInvestment),
      totalReturns: Math.round(totalReturns)
    };
  };

  const results = calculateSIP();

  return (
    <div className="bg-white rounded-3xl border-4 border-blue-300 p-8 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Investment Details</h3>
          
          {/* Monthly Investment */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Monthly Investment
            </label>
            <input
              type="range"
              min="500"
              max="100000"
              step="500"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-blue-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹500 - ₹1,00,000</span>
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
                className="w-32 px-4 py-2 border-2 border-blue-200 rounded-lg font-semibold"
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
                className="w-32 px-4 py-2 border-2 border-blue-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">1 - 40 Years</span>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Results</h3>
          
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border-2 border-blue-200">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Investment</p>
                <p className="text-2xl font-bold text-blue-600">
                  ₹{results.totalInvestment.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Estimated Returns</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹{results.totalReturns.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div className="pt-4 border-t-2 border-blue-200">
                <p className="text-sm text-slate-600 mb-1">Total Value</p>
                <p className="text-4xl font-bold text-slate-800">
                  ₹{results.futureValue.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          {/* Visual Breakdown */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-sm">Invested Amount: {((results.totalInvestment / results.futureValue) * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm">Returns: {((results.totalReturns / results.futureValue) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SIPCalculator;
