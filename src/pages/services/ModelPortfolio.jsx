import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const ModelPortfolio = () => {
  const benefits = [
    {
      icon: "🎯",
      title: "Diversification",
      description: "Model portfolios are designed to spread risk across various asset classes, reducing the impact of poor performance in any single investment."
    },
    {
      icon: "👨‍💼",
      title: "Professional Management",
      description: "Experienced portfolio managers construct and manage model portfolios, leveraging their expertise to make informed investment decisions."
    },
    {
      icon: "⚖️",
      title: "Risk Management",
      description: "Model portfolios are tailored to match investors' risk tolerance, ensuring that the level of risk aligns with their comfort and goals."
    },
    {
      icon: "🔄",
      title: "Regular Rebalancing",
      description: "Portfolios are periodically reviewed and rebalanced to maintain the desired asset allocation and adapt to changing market conditions."
    },
    {
      icon: "📊",
      title: "Transparency",
      description: "Investors have visibility into the holdings of the model portfolio, providing transparency regarding where their money is invested."
    },
    {
      icon: "💰",
      title: "Cost-Efficiency",
      description: "Model portfolios often come with lower fees compared to actively managed funds, making them a cost-effective choice for investors."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Model Portfolio - Customized Investment Solutions | Urmi Financial Services</title>
        <meta name="description" content="Invest in professionally managed model portfolios tailored to your risk profile, investment goals, and time horizon for optimal returns." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">📈</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                Customized Investment Strategy
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-red-600 via-blue-600 to-red-600 bg-clip-text text-transparent">
                  Model Portfolio
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Your Path to Financial Goals
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                A model portfolio is a pre-constructed investment portfolio designed to achieve specific financial goals, risk tolerance, and time horizons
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
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  A model portfolio is a pre-constructed investment portfolio designed to achieve specific financial goals, risk tolerance, and time horizons. It serves as a blueprint for investors, offering a structured approach to asset allocation.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Model portfolios are typically created and managed by financial professionals or investment firms, providing investors with a convenient and well-thought-out investment strategy without the need for constant individual decision-making.
                </p>
              </div>
            </motion.div>

            {/* Key Components */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                    Key Components
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: "🎯",
                    title: "Asset Allocation",
                    description: "Model portfolios specify the percentage of funds to be allocated to different asset classes such as stocks, bonds, real estate, and cash. The allocation is determined based on the investor's risk profile and financial objectives.",
                    color: "red"
                  },
                  {
                    icon: "⚖️",
                    title: "Risk Management",
                    description: "Each model portfolio is categorized by risk level—conservative, moderate, or aggressive. This allows investors to choose a portfolio that aligns with their risk tolerance.",
                    color: "blue"
                  },
                  {
                    icon: "📅",
                    title: "Time Horizon",
                    description: "Model portfolios consider the investor's time frame for achieving financial goals. Short-term goals may require a more conservative approach, while long-term goals may allow for a more aggressive strategy.",
                    color: "green"
                  }
                ].map((component, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`p-8 h-full border-4 hover:shadow-2xl transition-all ${
                      component.color === 'red' ? 'border-red-300 bg-gradient-to-br from-red-50 to-white' :
                      component.color === 'blue' ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white' :
                      'border-green-300 bg-gradient-to-br from-green-50 to-white'
                    }`}>
                      <div className="text-6xl mb-4">{component.icon}</div>
                      <h3 className="font-bold text-2xl mb-4 text-slate-900">{component.title}</h3>
                      <p className="text-slate-700 leading-relaxed">{component.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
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
                  <span className="bg-gradient-to-r from-blue-600 via-red-600 to-blue-600 bg-clip-text text-transparent">
                    Benefits of Model Portfolios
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
                    <Card className="p-6 h-full bg-white border-2 border-blue-200 hover:border-red-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{benefit.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{benefit.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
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
                <div className="text-6xl animate-bounce">📈</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Build Your Custom Portfolio Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Let our experts design a portfolio that matches your goals and risk profile
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-red-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Get Started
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

export default ModelPortfolio;
