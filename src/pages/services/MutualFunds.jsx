import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const MutualFunds = () => {
  const types = [
    {
      title: "Equity Funds",
      description: "These funds primarily invest in stocks and offer the potential for high returns.",
      icon: "📈",
      color: "blue"
    },
    {
      title: "Debt Funds",
      description: "Debt funds focus on bonds and fixed-income securities, providing stability.",
      icon: "💰",
      color: "green"
    },
    {
      title: "Hybrid Funds",
      description: "These combine equity and debt, striking a balance between risk and return.",
      icon: "⚖️",
      color: "red"
    },
    {
      title: "Index Funds",
      description: "Designed to replicate a specific market index, offering broad market exposure.",
      icon: "📊",
      color: "blue"
    }
  ];

  const features = [
    { icon: "👨‍💼", title: "Professional Management", desc: "Skilled fund managers make investment decisions." },
    { icon: "🎯", title: "Diversification", desc: "Spread your risk across various assets." },
    { icon: "💧", title: "Liquidity", desc: "Easily buy and sell fund units as per your needs." },
    { icon: "📱", title: "Transparency", desc: "Regular updates on the fund's performance." },
    { icon: "📅", title: "SIP Option", desc: "Invest a fixed amount regularly for financial discipline." },
  ];

  const sipFeatures = [
    {
      title: "Regular Investment",
      description: "SIPs allow investors to invest a predetermined amount at regular intervals, usually monthly or quarterly. This systematic approach ensures consistent investing without the need to time the market.",
      icon: "🔄"
    },
    {
      title: "Rupee Cost Averaging",
      description: "By investing a fixed amount regularly, SIPs help in averaging the cost of purchase. When the market is low, investors buy more units, and when the market is high, they buy fewer units.",
      icon: "💹"
    },
    {
      title: "Power of Compounding",
      description: "SIPs leverage the power of compounding, where the returns generated on the initial investment also earn returns. The earlier one starts investing, the greater the benefit of compounding.",
      icon: "🚀"
    },
    {
      title: "Affordability and Flexibility",
      description: "SIPs are highly affordable, allowing investors to start with amounts as low as INR 500 per month. They also offer flexibility to increase or decrease the investment amount.",
      icon: "💳"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Mutual Funds - Invest Smart and Grow Your Wealth | Urmi Financial Services</title>
        <meta name="description" content="Invest in mutual funds with professional management, diversification, and SIP options. Start your wealth creation journey with Urmi Financial Services." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">📊</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                Investment Solution
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  Mutual Funds
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Invest Smart and Grow Your Wealth
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                SIP (Systematic Investment Plan)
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
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  Investing in mutual funds is a smart option to grow your wealth. Mutual funds pool money from various investors to buy a diversified portfolio of stocks, bonds, and other securities. This diversified approach reduces risk and allows you to benefit from professional fund management.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Mutual funds offer an easy entry point into the world of investing, making them an excellent choice for both beginners and experienced investors. With mutual funds, your money is managed by skilled fund managers who analyze the market and select the best investment opportunities.
                </p>
              </div>
            </motion.div>

            {/* Types of Mutual Funds */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Types of Mutual Funds
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      <p className="text-slate-700 leading-relaxed">{type.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Key Features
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
                    <Card className="p-6 text-center bg-white border-2 border-blue-200 hover:border-green-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{feature.icon}</div>
                      <h3 className="font-bold text-lg mb-2 text-slate-900">{feature.title}</h3>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* SIP Section */}
            <div>
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  📅 Systematic Investment Plan
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Key Features of SIP
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {sipFeatures.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-8 h-full bg-gradient-to-br from-green-50 to-white border-4 border-green-300 hover:shadow-2xl transition-all">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl flex-shrink-0">{feature.icon}</div>
                        <div>
                          <h3 className="font-bold text-xl mb-3 text-slate-900">{feature.title}</h3>
                          <p className="text-slate-700 leading-relaxed">{feature.description}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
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
                <div className="text-6xl animate-bounce">🚀</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Start Your Investment Journey Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Let us help you build wealth through smart mutual fund investments
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Schedule Consultation
                </Button>
                <Button 
                  as={Link}
                  to="/tools/sip-calculator"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🧮 Calculate SIP Returns
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default MutualFunds;
