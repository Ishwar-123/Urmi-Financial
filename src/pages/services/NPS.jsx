import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const NPS = () => {
  const benefits = [
    {
      icon: "💰",
      title: "Tax Benefits",
      description: "Additional deduction of ₹50,000 under Section 80CCD(1B) over and above ₹1.5 lakh under Section 80C."
    },
    {
      icon: "📈",
      title: "Market-Linked Returns",
      description: "Potential for higher returns through investment in equity, corporate bonds, and government securities."
    },
    {
      icon: "🔒",
      title: "Regulated & Safe",
      description: "Regulated by PFRDA, ensuring transparency and safety of your retirement corpus."
    },
    {
      icon: "💳",
      title: "Low Cost",
      description: "One of the lowest cost investment products with minimal fund management charges."
    },
    {
      icon: "🌐",
      title: "Portable",
      description: "Your NPS account moves with you across jobs and locations throughout India."
    },
    {
      icon: "🎯",
      title: "Flexible Contributions",
      description: "Choose your contribution amount and frequency based on your financial capacity."
    }
  ];

  const whoCanJoin = [
    {
      icon: "👨‍💼",
      title: "Salaried Employees",
      description: "Both private and government sector employees can open NPS accounts.",
      color: "blue"
    },
    {
      icon: "💼",
      title: "Self-Employed",
      description: "Business owners, professionals, and freelancers can invest in NPS.",
      color: "green"
    },
    {
      icon: "🌏",
      title: "NRIs",
      description: "Non-Resident Indians can also participate in NPS for retirement planning.",
      color: "red"
    }
  ];

  const investmentOptions = [
    {
      icon: "📊",
      title: "Equity (E)",
      description: "Invest up to 75% in equity markets for higher growth potential.",
      color: "blue"
    },
    {
      icon: "🏢",
      title: "Corporate Bonds (C)",
      description: "Investment in fixed income instruments issued by companies.",
      color: "green"
    },
    {
      icon: "🏛️",
      title: "Government Securities (G)",
      description: "Safe investment in government bonds with assured returns.",
      color: "red"
    },
    {
      icon: "🔄",
      title: "Alternative Investment (A)",
      description: "Diversified investment in REITs, InvITs, and other alternative assets.",
      color: "blue"
    }
  ];

  return (
    <>
      <Helmet>
        <title>NPS - National Pension Scheme for Retirement Planning | Urmi Financial Services</title>
        <meta name="description" content="Invest in National Pension Scheme (NPS) for secure retirement with tax benefits and market-linked returns. Start planning your retirement today." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-100 via-blue-100 to-white">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-8xl mb-6 drop-shadow-2xl">🎓</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                Retirement Planning
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-red-600 via-blue-600 to-red-600 bg-clip-text text-transparent">
                  National Pension Scheme
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Secure Your Golden Years with NPS
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                The National Pension Scheme (NPS) stands as a cornerstone for a stable retirement, offering a structured approach to safeguard your financial future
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
              <div className="bg-gradient-to-r from-red-50 to-blue-50 p-8 rounded-3xl border-4 border-red-300">
                <h3 className="font-bold text-2xl mb-4 text-slate-900">What is NPS?</h3>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  The National Pension Scheme (NPS) is a voluntary, long-term retirement savings scheme designed to enable systematic savings for your retirement years. Introduced by the Government of India, NPS provides market-linked returns while offering significant tax benefits.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  NPS offers flexibility in investment choices, portability across jobs, and the lowest cost structure among all retirement products, making it an ideal choice for building a substantial retirement corpus.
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
                  <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                    Benefits of NPS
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
                    <Card className="p-6 h-full bg-white border-2 border-red-200 hover:border-blue-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{benefit.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{benefit.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Who Can Join */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-red-600 to-blue-600 bg-clip-text text-transparent">
                    Who Can Join NPS?
                  </span>
                </h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                  Any Indian citizen between 18-70 years can open an NPS account
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {whoCanJoin.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`p-8 h-full text-center border-4 hover:shadow-2xl transition-all ${
                      item.color === 'blue' ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white' :
                      item.color === 'green' ? 'border-green-300 bg-gradient-to-br from-green-50 to-white' :
                      'border-red-300 bg-gradient-to-br from-red-50 to-white'
                    }`}>
                      <div className="text-7xl mb-4">{item.icon}</div>
                      <h3 className="font-bold text-2xl mb-4 text-slate-900">{item.title}</h3>
                      <p className="text-slate-700 leading-relaxed">{item.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Investment Options */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  💼 Asset Classes
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Investment Options in NPS
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {investmentOptions.map((option, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`p-8 h-full text-center border-4 hover:shadow-2xl transition-all ${
                      option.color === 'blue' ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white' :
                      option.color === 'green' ? 'border-green-300 bg-gradient-to-br from-green-50 to-white' :
                      'border-red-300 bg-gradient-to-br from-red-50 to-white'
                    }`}>
                      <div className="text-6xl mb-4">{option.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{option.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{option.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tax Benefits */}
            <motion.div
              className="bg-gradient-to-r from-slate-50 to-red-50 p-12 rounded-3xl border-4 border-blue-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                  Triple Tax Benefits
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-8 text-center bg-gradient-to-br from-blue-50 to-white border-4 border-blue-400">
                  <div className="text-5xl mb-4">💰</div>
                  <h4 className="font-bold text-lg mb-2">Section 80CCD(1)</h4>
                  <div className="text-3xl font-bold text-blue-600 mb-2">₹1.5 Lakh</div>
                  <p className="text-sm text-slate-600">Deduction on contributions</p>
                </Card>
                <Card className="p-8 text-center bg-gradient-to-br from-green-50 to-white border-4 border-green-400">
                  <div className="text-5xl mb-4">🎯</div>
                  <h4 className="font-bold text-lg mb-2">Section 80CCD(1B)</h4>
                  <div className="text-3xl font-bold text-green-600 mb-2">₹50,000</div>
                  <p className="text-sm text-slate-600">Additional deduction</p>
                </Card>
                <Card className="p-8 text-center bg-gradient-to-br from-red-50 to-white border-4 border-red-400">
                  <div className="text-5xl mb-4">🏆</div>
                  <h4 className="font-bold text-lg mb-2">Maturity Benefits</h4>
                  <div className="text-3xl font-bold text-red-600 mb-2">60% Tax Free</div>
                  <p className="text-sm text-slate-600">Lump sum withdrawal</p>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-r from-red-600 via-blue-500 to-red-600 overflow-hidden">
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
                <div className="text-6xl animate-bounce">🎓</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Start Your Retirement Planning Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Open your NPS account and secure your retirement with tax benefits
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-red-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Open NPS Account
                </Button>
                <Button 
                  as={Link}
                  to="/tools/retirement-calculator"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🧮 Calculate Returns
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default NPS;
