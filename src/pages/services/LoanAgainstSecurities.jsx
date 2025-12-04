import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const LoanAgainstSecurities = () => {
  const benefits = [
    {
      icon: "⚡",
      title: "Quick Liquidity",
      description: "Get instant funds without selling your valuable securities or investments."
    },
    {
      icon: "💰",
      title: "Low Interest Rates",
      description: "Enjoy competitive interest rates lower than personal loans or credit cards."
    },
    {
      icon: "🔄",
      title: "Retain Ownership",
      description: "Continue to own your securities and benefit from market appreciation."
    },
    {
      icon: "💵",
      title: "High Loan Value",
      description: "Get up to 50-80% of your securities' market value as loan amount."
    },
    {
      icon: "📈",
      title: "Dividends & Returns",
      description: "Continue receiving dividends and interest on pledged securities."
    },
    {
      icon: "🎯",
      title: "Flexible Repayment",
      description: "Pay interest only and repay principal at maturity or in parts."
    }
  ];

  const eligibleSecurities = [
    {
      icon: "📊",
      title: "Equity Shares",
      description: "Shares of approved companies listed on BSE/NSE",
      loanValue: "Up to 50%",
      color: "blue"
    },
    {
      icon: "📈",
      title: "Mutual Funds",
      description: "Units of equity and debt mutual funds",
      loanValue: "Up to 50-80%",
      color: "green"
    },
    {
      icon: "💰",
      title: "Bonds & Debentures",
      description: "Government and corporate bonds",
      loanValue: "Up to 70-80%",
      color: "red"
    },
    {
      icon: "🏦",
      title: "Life Insurance",
      description: "Policies with surrender value",
      loanValue: "Up to 90%",
      color: "blue"
    },
    {
      icon: "💳",
      title: "Fixed Deposits",
      description: "Bank and corporate FDs",
      loanValue: "Up to 90-95%",
      color: "green"
    },
    {
      icon: "🏛️",
      title: "Sovereign Bonds",
      description: "Government securities and T-Bills",
      loanValue: "Up to 85%",
      color: "red"
    }
  ];

  const process = [
    {
      step: "1",
      title: "Application",
      description: "Submit loan application with details of securities to be pledged.",
      icon: "📝"
    },
    {
      step: "2",
      title: "Valuation",
      description: "Lender evaluates your securities and determines loan eligibility.",
      icon: "💼"
    },
    {
      step: "3",
      title: "Approval",
      description: "Loan approved based on security value and creditworthiness.",
      icon: "✅"
    },
    {
      step: "4",
      title: "Pledge",
      description: "Securities are pledged/marked as lien with the depository.",
      icon: "🔒"
    },
    {
      step: "5",
      title: "Disbursement",
      description: "Loan amount credited to your account within 24-48 hours.",
      icon: "💰"
    },
    {
      step: "6",
      title: "Repayment",
      description: "Repay loan and release pledged securities back to your demat.",
      icon: "🔓"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Loan Against Securities - Quick Liquidity Without Selling | Urmi Financial Services</title>
        <meta name="description" content="Get instant liquidity by pledging your securities. Loan against shares, mutual funds, bonds with competitive interest rates and flexible repayment." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-100 via-blue-100 to-white">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-8xl mb-6 drop-shadow-2xl">💵</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                Smart Financing Solution
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                  Loan Against Securities
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Unlock Liquidity Without Selling Your Investments
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                When you need quick access to funds without liquidating your investments, a Loan Against Securities is the smart choice
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="relative py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="max-w-4xl mx-auto space-y-8 mb-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-3xl border-4 border-green-300">
                <h3 className="font-bold text-2xl mb-4 text-slate-900">What is Loan Against Securities?</h3>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  When you need quick access to funds without liquidating your investments, a Loan Against Securities (LAS) is the smart choice. It allows you to leverage your holdings to meet your financial goals without selling them. You can pledge shares, mutual funds, bonds, insurance policies, or fixed deposits as collateral.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  This type of loan is ideal for investors who want to maintain their investment portfolio while accessing immediate liquidity for personal or business needs, market opportunities, or emergency expenses.
                </p>
              </div>
            </motion.div>

            {/* Key Benefits */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                  ⭐ Key Advantages
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Why Choose Loan Against Securities?
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 h-full bg-white border-2 border-green-200 hover:border-blue-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{benefit.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{benefit.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Eligible Securities */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                    Eligible Securities for Loan
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {eligibleSecurities.map((security, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`p-8 h-full border-4 hover:shadow-2xl transition-all ${
                      security.color === 'blue' ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white' :
                      security.color === 'green' ? 'border-green-300 bg-gradient-to-br from-green-50 to-white' :
                      'border-red-300 bg-gradient-to-br from-red-50 to-white'
                    }`}>
                      <div className="text-6xl mb-4">{security.icon}</div>
                      <h3 className="font-bold text-2xl mb-3 text-slate-900">{security.title}</h3>
                      <p className="text-slate-700 leading-relaxed mb-4">{security.description}</p>
                      <div className={`inline-block px-4 py-2 rounded-full font-bold text-sm ${
                        security.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                        security.color === 'green' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        Loan Value: {security.loanValue}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  📋 Simple Steps
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    How to Apply for Loan Against Securities
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {process.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-8 h-full text-center bg-gradient-to-br from-green-50 to-white border-4 border-green-300 hover:shadow-2xl transition-all relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-6xl font-bold text-green-200 opacity-30">
                        {item.step}
                      </div>
                      <div className="relative z-10">
                        <div className="text-6xl mb-4">{item.icon}</div>
                        <div className="inline-block px-4 py-1 rounded-full bg-green-500 text-white font-bold text-sm mb-4">
                          Step {item.step}
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-slate-900">{item.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-r from-green-600 via-blue-500 to-green-600 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              className="text-center space-y-10 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="text-6xl animate-bounce">💵</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Get Instant Liquidity Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Pledge your securities and access funds within 24-48 hours
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-green-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Apply Now
                </Button>
                <Button 
                  as={Link}
                  to="/services"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🚀 View All Services
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LoanAgainstSecurities;
