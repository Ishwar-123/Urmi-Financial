import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const P2PLending = () => {
  const howItWorks = [
    {
      step: "1",
      title: "Registration",
      description: "Sign up on a P2P lending platform and complete your KYC verification.",
      icon: "📝"
    },
    {
      step: "2",
      title: "Risk Assessment",
      description: "Platform assesses borrowers' creditworthiness and assigns risk ratings.",
      icon: "📊"
    },
    {
      step: "3",
      title: "Choose Investment",
      description: "Lenders select borrowers or loan listings based on risk profile and returns.",
      icon: "🎯"
    },
    {
      step: "4",
      title: "Fund Transfer",
      description: "Money is transferred to borrowers through the platform's escrow account.",
      icon: "💰"
    },
    {
      step: "5",
      title: "Repayment",
      description: "Borrowers repay with interest in EMIs directly to lenders through the platform.",
      icon: "🔄"
    },
    {
      step: "6",
      title: "Returns",
      description: "Lenders receive regular returns comprising principal and interest payments.",
      icon: "📈"
    }
  ];

  const benefits = [
    {
      icon: "💹",
      title: "Higher Returns",
      description: "Potentially earn 12-36% annual returns, significantly higher than traditional fixed deposits."
    },
    {
      icon: "🎯",
      title: "Diversification",
      description: "Spread investments across multiple borrowers to reduce risk and maximize returns."
    },
    {
      icon: "⚡",
      title: "Direct Investment",
      description: "Invest directly in borrowers without intermediary financial institutions."
    },
    {
      icon: "📱",
      title: "Easy Access",
      description: "Simple online platform with transparent processes and real-time tracking."
    },
    {
      icon: "💳",
      title: "Low Entry Barrier",
      description: "Start investing with as low as ₹1,000 to ₹5,000 depending on the platform."
    },
    {
      icon: "🔒",
      title: "Regulated",
      description: "RBI-regulated P2P NBFC platforms ensure compliance and borrower verification."
    }
  ];

  const risks = [
    {
      icon: "⚠️",
      title: "Credit Risk",
      description: "Borrowers may default on loan repayments affecting your returns."
    },
    {
      icon: "💧",
      title: "Limited Liquidity",
      description: "Funds are locked for the loan tenure; early withdrawal may not be possible."
    },
    {
      icon: "📊",
      title: "Platform Risk",
      description: "Platform closure or technical issues may affect loan servicing."
    }
  ];

  return (
    <>
      <Helmet>
        <title>P2P Lending - Peer-to-Peer Investment Platform | Urmi Financial Services</title>
        <meta name="description" content="Invest in P2P lending with attractive returns and diversified risk. Earn 12-36% annual returns through peer-to-peer lending platforms." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">🤝</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                Alternative Investment
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  P2P Lending
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Earn Higher Returns Through Peer-to-Peer Lending
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Peer-to-peer (P2P) lending is a form of alternative finance that enables individuals or businesses to borrow and lend money directly from each other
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
                <h3 className="font-bold text-2xl mb-4 text-slate-900">What is P2P Lending?</h3>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  Peer-to-peer (P2P) lending is a form of alternative finance that enables individuals or businesses to borrow and lend money directly from each other, bypassing traditional financial institutions like banks. This innovative model connects borrowers who need funds with lenders looking for attractive returns on their investments.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  P2P lending platforms act as intermediaries, facilitating loan transactions, conducting credit assessments, and managing repayments, making the entire process secure, transparent, and efficient for both parties.
                </p>
              </div>
            </motion.div>

            {/* How It Works */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  📋 Process
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    How P2P Lending Works
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {howItWorks.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-8 h-full text-center bg-gradient-to-br from-blue-50 to-white border-4 border-blue-300 hover:shadow-2xl transition-all relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-6xl font-bold text-blue-200 opacity-30">
                        {item.step}
                      </div>
                      <div className="relative z-10">
                        <div className="text-6xl mb-4">{item.icon}</div>
                        <div className="inline-block px-4 py-1 rounded-full bg-blue-500 text-white font-bold text-sm mb-4">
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

            {/* Benefits */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Benefits for Lenders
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

            {/* Risks */}
            <motion.div
              className="bg-gradient-to-r from-red-50 to-orange-50 p-12 rounded-3xl border-4 border-red-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                  Important Considerations
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {risks.map((risk, idx) => (
                  <Card key={idx} className="p-6 bg-white hover:shadow-xl transition-all">
                    <div className="text-5xl mb-4">{risk.icon}</div>
                    <h4 className="font-bold text-lg mb-3 text-slate-900">{risk.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{risk.description}</p>
                  </Card>
                ))}
              </div>
              <p className="text-center text-slate-700 mt-8 font-semibold">
                Always diversify your P2P investments across multiple borrowers to minimize risk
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
                <div className="text-6xl animate-bounce">🤝</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Start Earning with P2P Lending
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Connect with borrowers and earn attractive returns on your investment
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Get Started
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

export default P2PLending;
