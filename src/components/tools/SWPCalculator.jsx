import React, { useState } from "react";

const SWPCalculator = () => {
  const [totalInvestment, setTotalInvestment] = useState(500000);
  const [withdrawalAmount, setWithdrawalAmount] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);

  const calculateSWP = () => {
    const monthlyRate = expectedReturn / 12 / 100;
    const months = timePeriod * 12;
    let balance = totalInvestment;
    
    for (let i = 0; i < months; i++) {
      balance = balance * (1 + monthlyRate) - withdrawalAmount;
      if (balance <= 0) {
        return {
          finalValue: 0,
          totalWithdrawal: withdrawalAmount * (i + 1),
          monthsLasted: i + 1,
          depleted: true
        };
      }
    }
    
    return {
      finalValue: Math.round(balance),
      totalWithdrawal: withdrawalAmount * months,
      monthsLasted: months,
      depleted: false
    };
  };

  const results = calculateSWP();

  return (
    <div className="bg-white rounded-3xl border-4 border-blue-300 p-8 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Withdrawal Plan</h3>
          
          {/* Total Investment */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Total Investment
            </label>
            <input
              type="range"
              min="100000"
              max="10000000"
              step="50000"
              value={totalInvestment}
              onChange={(e) => setTotalInvestment(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={totalInvestment}
                onChange={(e) => setTotalInvestment(Number(e.target.value))}
                className="w-40 px-4 py-2 border-2 border-blue-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹1L - ₹1Cr</span>
            </div>
          </div>

          {/* Monthly Withdrawal */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Monthly Withdrawal
            </label>
            <input
              type="range"
              min="1000"
              max="100000"
              step="1000"
              value={withdrawalAmount}
              onChange={(e) => setWithdrawalAmount(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={withdrawalAmount}
                onChange={(e) => setWithdrawalAmount(Number(e.target.value))}
                className="w-40 px-4 py-2 border-2 border-blue-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹1K - ₹1L</span>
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
                className="w-32 px-4 py-2 border-2 border-blue-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">1% - 20%</span>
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
                className="w-32 px-4 py-2 border-2 border-blue-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">1 - 30 Years</span>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Results</h3>
          
          {results.depleted ? (
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-300">
              <div className="text-center">
                <p className="text-5xl mb-4">⚠️</p>
                <p className="text-xl font-bold text-red-600 mb-4">
                  Fund Depleted!
                </p>
                <p className="text-slate-700">
                  Your investment will last for only{" "}
                  <span className="font-bold">
                    {Math.floor(results.monthsLasted / 12)} years {results.monthsLasted % 12} months
                  </span>
                </p>
                <p className="text-sm text-slate-600 mt-4">
                  Total withdrawn: ₹{results.totalWithdrawal.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border-2 border-blue-200">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Initial Investment</p>
                  <p className="text-xl font-bold text-blue-600">
                    ₹{totalInvestment.toLocaleString('en-IN')}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Withdrawal</p>
                  <p className="text-xl font-bold text-green-600">
                    ₹{results.totalWithdrawal.toLocaleString('en-IN')}
                  </p>
                </div>
                
                <div className="pt-4 border-t-2 border-blue-200">
                  <p className="text-sm text-slate-600 mb-1">Final Value</p>
                  <p className="text-4xl font-bold text-slate-800">
                    ₹{results.finalValue.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Info */}
          <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
            <p className="text-sm text-slate-700">
              Monthly withdrawal of{" "}
              <span className="font-bold text-blue-600">
                ₹{withdrawalAmount.toLocaleString('en-IN')}
              </span>
              {!results.depleted && ` for ${timePeriod} years`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SWPCalculator;
