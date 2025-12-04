import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const Equity = () => {
  const features = [
    {
      icon: "👑",
      title: "Ownership",
      description: "When you buy equity, you become a shareholder, giving you a stake in the company's success and decision-making."
    },
    {
      icon: "💰",
      title: "Dividends",
      description: "Companies may distribute a portion of their profits as dividends to shareholders, providing a source of passive income."
    },
    {
      icon: "📈",
      title: "Capital Appreciation",
      description: "If the company performs well and its stock price rises, you can sell your shares at a profit, realizing capital gains."
    },
    {
      icon: "🗳️",
      title: "Voting Rights",
      description: "Equity shareholders often have voting rights in corporate decisions, allowing them to participate in the company's governance."
    }
  ];

  const whyInvest = [
    {
      icon: "🚀",
      title: "Wealth Creation",
      description: "Historically, equities have delivered superior returns compared to other asset classes over the long term."
    },
    {
      icon: "🎯",
      title: "Diversification",
      description: "Investing in a variety of stocks helps spread risk and reduce the impact of poor performance in any single investment."
    },
    {
      icon: "💧",
      title: "Liquidity",
      description: "Stocks traded on BSE and NSE offer high liquidity, allowing you to buy and sell shares easily."
    },
    {
      icon: "🛡️",
      title: "Inflation Protection",
      description: "Equities have the potential to outpace inflation, preserving and growing your purchasing power over time."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Equity Trading (BSE & NSE) - Invest in Indian Stock Market | Urmi Financial Services</title>
        <meta name="description" content="Start equity trading on BSE and NSE with expert guidance. Invest in stocks and build wealth with professional support from Urmi Financial Services." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">🏦</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                Stock Market Investment
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  Equity (BSE & NSE)
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Own a Piece of India's Growth Story
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Equity represents ownership in a company. When you purchase equity, or stocks, in a company, you are essentially buying a portion of that company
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
                  Equity represents ownership in a company. When you purchase equity, or stocks, in a company, you are essentially buying a portion of that company. This ownership stake entitles you to a share of the company's profits and assets.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  In India, equity trading primarily takes place on two major stock exchanges: the Bombay Stock Exchange (BSE) and the National Stock Exchange (NSE). These exchanges provide a platform for buying and selling shares of publicly listed companies.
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
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Key Features of Equity
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-8 h-full border-4 border-blue-300 bg-gradient-to-br from-blue-50 to-white hover:shadow-2xl transition-all">
                      <div className="text-6xl mb-4">{feature.icon}</div>
                      <h3 className="font-bold text-2xl mb-4 text-slate-900">{feature.title}</h3>
                      <p className="text-slate-700 leading-relaxed">{feature.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Why Invest in Equity */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  💡 Benefits
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Why Invest in Equity?
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {whyInvest.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 h-full text-center bg-white border-2 border-green-200 hover:border-blue-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{item.icon}</div>
                      <h3 className="font-bold text-lg mb-3 text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stock Exchanges */}
            <div>
              <motion.div
                className="bg-gradient-to-r from-slate-50 to-blue-50 p-12 rounded-3xl border-4 border-green-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Trade on India's Leading Exchanges
                  </span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="p-8 bg-gradient-to-br from-blue-50 to-white border-4 border-blue-400">
                    <div className="text-6xl mb-4">📊</div>
                    <h4 className="font-bold text-2xl mb-3 text-blue-900">Bombay Stock Exchange (BSE)</h4>
                    <p className="text-slate-700 leading-relaxed">
                      Asia's oldest stock exchange, established in 1875. BSE provides a robust trading platform with thousands of listed companies.
                    </p>
                  </Card>
                  <Card className="p-8 bg-gradient-to-br from-green-50 to-white border-4 border-green-400">
                    <div className="text-6xl mb-4">📈</div>
                    <h4 className="font-bold text-2xl mb-3 text-green-900">National Stock Exchange (NSE)</h4>
                    <p className="text-slate-700 leading-relaxed">
                      India's leading stock exchange by trading volume. NSE offers advanced electronic trading systems and broad market access.
                    </p>
                  </Card>
                </div>
              </motion.div>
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
                  Start Your Equity Investment Journey
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Open a demat account and begin trading on BSE & NSE today
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Contact Us
                </Button>
                <Button 
                  as={Link}
                  to="/services/demat-account"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  💳 Open Demat Account
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Equity;
