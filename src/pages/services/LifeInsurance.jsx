import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const LifeInsurance = () => {
  const types = [
    {
      icon: "🛡️",
      title: "Term Insurance",
      description: "Pure life cover at affordable premiums. Provides financial security to your family in case of unfortunate events.",
      color: "blue"
    },
    {
      icon: "💰",
      title: "Endowment Plans",
      description: "Combines insurance with savings. Provides maturity benefits along with life cover.",
      color: "green"
    },
    {
      icon: "📈",
      title: "ULIPs",
      description: "Unit Linked Insurance Plans offer dual benefits of insurance protection and market-linked investment returns.",
      color: "red"
    },
    {
      icon: "💵",
      title: "Money Back Plans",
      description: "Provides periodic payouts during the policy term while maintaining life cover throughout.",
      color: "blue"
    },
    {
      icon: "🏥",
      title: "Health Insurance",
      description: "Comprehensive coverage for medical expenses, hospitalization, and critical illnesses.",
      color: "green"
    },
    {
      icon: "👴",
      title: "Pension Plans",
      description: "Secure your retirement with regular income after your working years.",
      color: "red"
    }
  ];

  const whyChoose = [
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Protection",
      description: "Ensures your loved ones are financially secure even in your absence."
    },
    {
      icon: "💳",
      title: "Debt Coverage",
      description: "Life insurance can cover outstanding loans and debts, preventing burden on family."
    },
    {
      icon: "🎯",
      title: "Goal Achievement",
      description: "Helps achieve long-term financial goals like children's education and marriage."
    },
    {
      icon: "💰",
      title: "Tax Benefits",
      description: "Premiums paid and maturity proceeds are eligible for tax deductions under Section 80C and 10(10D)."
    },
    {
      icon: "😌",
      title: "Peace of Mind",
      description: "Live stress-free knowing your family's future is protected."
    },
    {
      icon: "🏦",
      title: "Wealth Creation",
      description: "Investment-linked plans help in building wealth while providing insurance cover."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Life Insurance - Protect Your Family's Future | Urmi Financial Services</title>
        <meta name="description" content="Comprehensive life insurance solutions including term plans, endowment, ULIPs, and health insurance. Secure your family's financial future today." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">🛡️</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                Financial Protection
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-red-600 via-blue-600 to-red-600 bg-clip-text text-transparent">
                  Life Insurance
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Secure Your Family's Financial Future
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Life insurance is a vital financial tool that provides peace of mind and financial security for your family in your absence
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
                  Life insurance is a vital financial tool that provides peace of mind and financial security for your family in your absence. It is a contract between you and an insurance company where you pay regular premiums, and in return, the insurer provides a lump sum payment (sum assured) to your beneficiaries upon your death or at policy maturity.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Beyond just protection, life insurance serves as a comprehensive financial planning tool that helps in wealth creation, tax saving, and achieving long-term financial goals while ensuring your loved ones remain financially secure.
                </p>
              </div>
            </motion.div>

            {/* Types of Insurance */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                  📋 Insurance Products
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                    Types of Life Insurance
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

            {/* Why Choose */}
            <div>
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-red-600 to-blue-600 bg-clip-text text-transparent">
                    Why Do You Need Life Insurance?
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {whyChoose.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 h-full text-center bg-white border-2 border-red-200 hover:border-blue-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{item.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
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
                <div className="text-6xl animate-bounce">🛡️</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Protect Your Family Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Get a customized life insurance plan that fits your needs
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-red-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Get Free Quote
                </Button>
                <Button 
                  as={Link}
                  to="/services"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🚀 Explore Services
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LifeInsurance;
