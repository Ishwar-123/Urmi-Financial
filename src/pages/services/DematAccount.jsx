import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const DematAccount = () => {
  const benefits = [
    {
      icon: "🔒",
      title: "Safe and Secure",
      description: "Your securities are held electronically, eliminating the risk of loss, theft, or damage associated with physical certificates."
    },
    {
      icon: "⚡",
      title: "Convenient Trading",
      description: "Buy and sell shares seamlessly through your demat account without the hassle of handling physical paperwork."
    },
    {
      icon: "💰",
      title: "Easy Transfer",
      description: "Transfer shares electronically within minutes, making transactions quick and efficient."
    },
    {
      icon: "📊",
      title: "Portfolio Tracking",
      description: "Monitor your entire investment portfolio in one place with real-time updates and valuations."
    },
    {
      icon: "🎯",
      title: "No Physical Storage",
      description: "Eliminate the need for physical storage space and concerns about maintaining paper certificates."
    },
    {
      icon: "💳",
      title: "Nomination Facility",
      description: "Easily add nominees to your demat account for smooth transfer of assets to legal heirs."
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Open Account",
      description: "Submit KYC documents and complete the account opening process with a Depository Participant (DP).",
      icon: "📝"
    },
    {
      step: "2",
      title: "Get DP ID",
      description: "Receive your unique Demat Account Number (DP ID and Client ID) for all transactions.",
      icon: "🆔"
    },
    {
      step: "3",
      title: "Link Trading Account",
      description: "Connect your demat account with your trading account to start buying and selling securities.",
      icon: "🔗"
    },
    {
      step: "4",
      title: "Start Trading",
      description: "Begin investing in stocks, mutual funds, bonds, and other securities electronically.",
      icon: "🚀"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Demat Account - Open Free Demat Account Online | Urmi Financial Services</title>
        <meta name="description" content="Open a free demat account with zero annual maintenance charges. Trade seamlessly in stocks, mutual funds, and securities with Urmi Financial Services." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">💳</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                Digital Securities Account
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                  Demat Account
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Your Gateway to Digital Investment
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Open free demat account with seamless trading experience and zero annual maintenance charges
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
                <h3 className="font-bold text-2xl mb-4 text-slate-900">What is a Demat Account?</h3>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  A Demat account, short for Dematerialized account, is an account that allows investors to hold their shares and securities in an electronic form instead of physical paper certificates. This modern approach to holding investments has revolutionized the way we trade and invest.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Just as a bank account holds your money, a demat account holds your investments like stocks, bonds, mutual funds, ETFs, and government securities in digital format, making transactions faster, safer, and more convenient.
                </p>
              </div>
            </motion.div>

            {/* Benefits */}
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
                    Benefits of Demat Account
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

            {/* How It Works */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                    How to Open a Demat Account
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {howItWorks.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-8 h-full text-center bg-gradient-to-br from-blue-50 to-white border-4 border-blue-300 hover:shadow-2xl transition-all relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-6xl font-bold text-blue-200 opacity-30">
                        {step.step}
                      </div>
                      <div className="relative z-10">
                        <div className="text-6xl mb-4">{step.icon}</div>
                        <div className="inline-block px-4 py-1 rounded-full bg-blue-500 text-white font-bold text-sm mb-4">
                          Step {step.step}
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-slate-900">{step.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Features */}
            <motion.div
              className="bg-gradient-to-r from-slate-50 to-green-50 p-12 rounded-3xl border-4 border-blue-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  Why Choose Urmi Financial Services?
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { icon: "🆓", title: "Zero AMC", desc: "No annual maintenance charges" },
                  { icon: "⚡", title: "Quick Opening", desc: "Account ready in 24 hours" },
                  { icon: "📱", title: "Mobile App", desc: "Trade on the go with our app" },
                  { icon: "🎓", title: "Expert Support", desc: "Dedicated relationship manager" },
                ].map((feature, idx) => (
                  <Card key={idx} className="p-6 text-center bg-white hover:shadow-xl transition-all">
                    <div className="text-5xl mb-3">{feature.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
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
                <div className="text-6xl animate-bounce">💳</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Open Your Free Demat Account Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Start your investment journey with zero account opening charges
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-green-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Open Account Now
                </Button>
                <Button 
                  as={Link}
                  to="/services/equity"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📈 Learn About Equity
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default DematAccount;
