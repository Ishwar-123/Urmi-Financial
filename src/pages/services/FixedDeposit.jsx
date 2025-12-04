import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const FixedDeposit = () => {
  const features = [
    {
      icon: "🔒",
      title: "Safety and Security",
      description: "Your principal amount is fully secure with bank guarantees and deposit insurance protection."
    },
    {
      icon: "💰",
      title: "Guaranteed Returns",
      description: "Fixed interest rates ensure predictable returns regardless of market fluctuations."
    },
    {
      icon: "⏰",
      title: "Flexible Tenure",
      description: "Choose from various tenure options ranging from 7 days to 10 years based on your needs."
    },
    {
      icon: "💳",
      title: "Easy Liquidity",
      description: "Premature withdrawal facility available in case of emergency financial needs."
    },
    {
      icon: "🎯",
      title: "Loan Facility",
      description: "Avail loans against your FD without breaking it, up to 90% of the deposit value."
    },
    {
      icon: "📊",
      title: "Tax Benefits",
      description: "Tax-saving FDs with 5-year lock-in period eligible for deduction under Section 80C."
    }
  ];

  const types = [
    {
      icon: "📅",
      title: "Regular Fixed Deposits",
      description: "Standard FDs with flexible tenure and competitive interest rates for steady returns.",
      color: "blue"
    },
    {
      icon: "💵",
      title: "Tax Saving FDs",
      description: "5-year lock-in FDs offering tax benefits under Section 80C up to ₹1.5 lakh.",
      color: "green"
    },
    {
      icon: "🔄",
      title: "Cumulative FDs",
      description: "Interest is compounded and paid at maturity along with principal amount.",
      color: "red"
    },
    {
      icon: "💰",
      title: "Non-Cumulative FDs",
      description: "Regular interest payouts - monthly, quarterly, half-yearly, or annually.",
      color: "blue"
    },
    {
      icon: "👴",
      title: "Senior Citizen FDs",
      description: "Higher interest rates (0.25% to 0.50% extra) for citizens above 60 years.",
      color: "green"
    },
    {
      icon: "🏦",
      title: "Corporate FDs",
      description: "Higher returns offered by NBFCs and corporates with slightly higher risk.",
      color: "red"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Fixed Deposit - Safe Investment with Guaranteed Returns | Urmi Financial Services</title>
        <meta name="description" content="Invest in fixed deposits with competitive interest rates and flexible tenure options. Safe, secure, and guaranteed returns from leading banks." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-green-100 to-white">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-8xl mb-6 drop-shadow-2xl">💰</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                Safe Investment Option
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  Fixed Deposit
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Safe, Secure, and Guaranteed Returns
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Fixed Deposits (FDs) are a reliable and straightforward investment option providing guaranteed returns with minimal risk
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
              <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-3xl border-4 border-blue-300">
                <h3 className="font-bold text-2xl mb-4 text-slate-900">What is a Fixed Deposit?</h3>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  Fixed Deposits (FDs) are a reliable and straightforward investment option. They provide a safe harbor for your hard-earned money, offering guaranteed returns with minimal risk. When you invest in an FD, you deposit a lump sum amount with a bank or financial institution for a predetermined period at a fixed interest rate.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Unlike market-linked investments, FDs offer complete capital protection and assured returns, making them ideal for conservative investors and those looking to park their surplus funds safely.
                </p>
              </div>
            </motion.div>

            {/* Key Features */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  ⭐ Key Benefits
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Why Choose Fixed Deposits?
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 h-full bg-white border-2 border-blue-200 hover:border-green-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{feature.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{feature.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Types of FDs */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Types of Fixed Deposits
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {types.map((type, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`p-8 h-full border-4 hover:shadow-2xl transition-all ${
                      type.color === 'blue' ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white' :
                      type.color === 'green' ? 'border-green-300 bg-gradient-to-br from-green-50 to-white' :
                      'border-red-300 bg-gradient-to-br from-red-50 to-white'
                    }`}>
                      <div className="text-6xl mb-4">{type.icon}</div>
                      <h3 className="font-bold text-2xl mb-4 text-slate-900">{type.title}</h3>
                      <p className="text-slate-700 leading-relaxed">{type.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Interest Rates */}
            <motion.div
              className="bg-gradient-to-r from-slate-50 to-blue-50 p-12 rounded-3xl border-4 border-green-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Current Interest Rates
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-8 text-center bg-gradient-to-br from-blue-50 to-white border-4 border-blue-400">
                  <div className="text-5xl mb-4">📊</div>
                  <h4 className="font-bold text-lg mb-2">Regular Citizens</h4>
                  <div className="text-4xl font-bold text-blue-600 mb-2">5.5% - 7.5%</div>
                  <p className="text-sm text-slate-600">Per annum</p>
                </Card>
                <Card className="p-8 text-center bg-gradient-to-br from-green-50 to-white border-4 border-green-400">
                  <div className="text-5xl mb-4">👴</div>
                  <h4 className="font-bold text-lg mb-2">Senior Citizens</h4>
                  <div className="text-4xl font-bold text-green-600 mb-2">6.0% - 8.0%</div>
                  <p className="text-sm text-slate-600">Per annum</p>
                </Card>
                <Card className="p-8 text-center bg-gradient-to-br from-red-50 to-white border-4 border-red-400">
                  <div className="text-5xl mb-4">🏢</div>
                  <h4 className="font-bold text-lg mb-2">Corporate FDs</h4>
                  <div className="text-4xl font-bold text-red-600 mb-2">7.0% - 9.0%</div>
                  <p className="text-sm text-slate-600">Per annum</p>
                </Card>
              </div>
              <p className="text-center text-sm text-slate-600 mt-6">
                *Rates are indicative and vary by bank and tenure. Contact us for current rates.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-r from-blue-600 via-green-500 to-blue-600 overflow-hidden">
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
                <div className="text-6xl animate-bounce">💰</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Start Saving with Fixed Deposits
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Get the best FD rates from top banks and financial institutions
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Get Best Rates
                </Button>
                <Button 
                  as={Link}
                  to="/tools"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🧮 FD Calculator
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default FixedDeposit;
