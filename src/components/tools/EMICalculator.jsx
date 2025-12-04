import React, { useState } from "react";

const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const calculateEMI = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenure * 12;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;
    
    return {
      emi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
      principal: principal
    };
  };

  const results = calculateEMI();

  return (
    <div className="bg-white rounded-3xl border-4 border-red-300 p-8 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Loan Details</h3>
          
          {/* Loan Amount */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Loan Amount
            </label>
            <input
              type="range"
              min="100000"
              max="10000000"
              step="50000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-40 px-4 py-2 border-2 border-red-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">₹1L - ₹1Cr</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Interest Rate (% per annum)
            </label>
            <input
              type="range"
              min="6"
              max="20"
              step="0.1"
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
              <span className="text-sm text-slate-500">6% - 20%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Loan Tenure (Years)
            </label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2">
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-32 px-4 py-2 border-2 border-red-200 rounded-lg font-semibold"
              />
              <span className="text-sm text-slate-500">1 - 30 Years</span>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">EMI Breakdown</h3>
          
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-200">
            <div className="space-y-4">
              <div className="text-center pb-4 border-b-2 border-red-200">
                <p className="text-sm text-slate-600 mb-1">Monthly EMI</p>
                <p className="text-5xl font-bold text-red-600">
                  ₹{results.emi.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Principal Amount</p>
                <p className="text-xl font-bold text-slate-700">
                  ₹{results.principal.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Interest</p>
                <p className="text-xl font-bold text-orange-600">
                  ₹{results.totalInterest.toLocaleString('en-IN')}
                </p>
              </div>
              
              <div className="pt-4 border-t-2 border-red-200">
                <p className="text-sm text-slate-600 mb-1">Total Payment</p>
                <p className="text-2xl font-bold text-slate-800">
                  ₹{results.totalPayment.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-red-50 rounded-xl p-4 border-2 border-red-200">
            <p className="text-sm text-slate-700">
              You will pay{" "}
              <span className="font-bold text-red-600">
                ₹{results.emi.toLocaleString('en-IN')}
              </span>{" "}
              per month for {tenure * 12} months
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;
