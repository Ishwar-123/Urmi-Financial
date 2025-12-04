import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const SavingsAccount = () => {
  const types = [
    {
      icon: "💰",
      title: "Regular Savings Account",
      description: "Basic savings account with interest on daily balance and ATM facilities.",
      features: ["3-4% interest", "ATM/Debit Card", "Minimum balance required"],
      color: "blue"
    },
    {
      icon: "🆓",
      title: "Zero Balance Account",
      description: "No minimum balance requirement with basic banking facilities.",
      features: ["No minimum balance", "Limited free transactions", "Digital banking"],
      color: "green"
    },
    {
      icon: "👴",
      title: "Senior Citizen Account",
      description: "Higher interest rates and special benefits for citizens above 60 years.",
      features: ["0.5% extra interest", "Free cheque book", "Priority banking"],
      color: "red"
    },
    {
      icon: "💼",
      title: "Salary Account",
      description: "Zero balance account for salaried individuals with exclusive benefits.",
      features: ["No charges", "Overdraft facility", "Personal accident cover"],
      color: "blue"
    },
    {
      icon: "👨‍👩‍👧",
      title: "Women's Savings Account",
      description: "Special accounts for women with attractive interest rates and benefits.",
      features: ["Higher interest", "Shopping discounts", "Insurance benefits"],
      color: "green"
    },
    {
      icon: "👶",
      title: "Minor's Account",
      description: "Savings account for children below 18 years operated by guardian.",
      features: ["Financial literacy", "No minimum balance", "Future savings"],
      color: "red"
    }
  ];

  const currentAccountFeatures = [
    {
      icon: "🏢",
      title: "For Businesses",
      description: "Designed for frequent transactions by businesses and professionals."
    },
    {
      icon: "🔄",
      title: "Unlimited Transactions",
      description: "No limit on number of transactions per day or month."
    },
    {
      icon: "💳",
      title: "Overdraft Facility",
      description: "Borrow money against your account up to approved limit."
    },
    {
      icon: "📊",
      title: "No Interest",
      description: "Current accounts typically don't earn interest on balance."
    },
    {
      icon: "💰",
      title: "Higher Minimum Balance",
      description: "Usually requires higher minimum balance than savings accounts."
    },
    {
      icon: "📱",
      title: "Business Banking",
      description: "Access to business-specific services and bulk transactions."
    }
  ];

  const benefits = [
    { icon: "🔒", title: "Safe & Secure", desc: "DICGC insured up to ₹5 lakh" },
    { icon: "💰", title: "Earn Interest", desc: "3-4% on savings balance" },
    { icon: "📱", title: "Digital Banking", desc: "Net/mobile banking access" },
    { icon: "💳", title: "ATM/Debit Card", desc: "Free ATM withdrawals" },
    { icon: "📄", title: "Easy Payments", desc: "UPI, NEFT, RTGS, IMPS" },
    { icon: "🎯", title: "Loan Eligibility", desc: "Pre-approved loans & credit cards" }
  ];

  return (
    <>
      <Helmet>
        <title>Savings & Current Account - Open Bank Account Online | Urmi Financial Services</title>
        <meta name="description" content="Open savings or current account with leading banks. Zero balance accounts, digital banking, and attractive interest rates available." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-100 via-green-100 to-white">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-8xl mb-6 drop-shadow-2xl">🏧</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                Banking Solutions
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-red-600 via-green-600 to-red-600 bg-clip-text text-transparent">
                  Savings & Current Account
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Your Gateway to Modern Banking
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Open savings or current account with leading banks offering digital banking and zero balance options
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="relative py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Types of Savings Accounts */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                  💰 Savings Options
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
                    Types of Savings Accounts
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
                      <h3 className="font-bold text-2xl mb-3 text-slate-900">{type.title}</h3>
                      <p className="text-slate-700 leading-relaxed mb-4">{type.description}</p>
                      <div className="space-y-2">
                        {type.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                            <span className="text-green-500">✓</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Current Account Features */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  🏢 Business Banking
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Current Account Features
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentAccountFeatures.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 h-full bg-white border-2 border-green-200 hover:border-blue-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{feature.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{feature.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <motion.div
              className="bg-gradient-to-r from-slate-50 to-blue-50 p-12 rounded-3xl border-4 border-green-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                <span className="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
                  Key Benefits
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((benefit, idx) => (
                  <Card key={idx} className="p-6 text-center bg-white hover:shadow-xl transition-all">
                    <div className="text-5xl mb-3">{benefit.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                    <p className="text-sm text-slate-600">{benefit.desc}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-r from-red-600 via-green-500 to-red-600 overflow-hidden">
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
                <div className="text-6xl animate-bounce">🏧</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Open Your Account Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Get instant account opening with paperless KYC
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-red-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Open Account
                </Button>
                <Button 
                  as={Link}
                  to="/services"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🚀 View Services
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default SavingsAccount;
