import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const AIFPMS = () => {
  return (
    <>
      <Helmet>
        <title>AIF / PMS - Alternative Investment Funds & Portfolio Management | Urmi Financial Services</title>
        <meta name="description" content="Explore Alternative Investment Funds and Portfolio Management Services for high net-worth individuals seeking customized investment solutions." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">💼</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                Premium Investment Solutions
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                  AIF / PMS
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Diversify Your Portfolio and Grow Your Wealth
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Explore the world of Alternate Investments - a pathway to diversify your portfolio and grow your wealth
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
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  Alternative Investment Funds (AIF) and Portfolio Management Services (PMS) are specialized investment vehicles designed for high net-worth individuals seeking customized and professional portfolio management solutions.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  These investment options provide access to alternative asset classes and strategies that are not typically available through traditional mutual funds, offering greater flexibility and potential for higher returns.
                </p>
              </div>
            </motion.div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
              {/* AIF */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full bg-gradient-to-br from-green-50 to-white border-4 border-green-400 shadow-2xl">
                  <div className="text-7xl mb-6">🎯</div>
                  <h3 className="font-heading text-3xl font-bold mb-6 text-green-900">
                    Alternative Investment Funds (AIF)
                  </h3>
                  <div className="space-y-4 text-slate-700">
                    <p className="leading-relaxed">
                      <strong>Minimum Investment:</strong> ₹1 Crore
                    </p>
                    <p className="leading-relaxed">
                      AIFs are privately pooled investment vehicles that collect funds from sophisticated investors for investing in accordance with a defined investment policy.
                    </p>
                    <div className="bg-white p-4 rounded-xl mt-6">
                      <h4 className="font-bold text-lg mb-3 text-green-800">Categories:</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="text-green-600 font-bold">•</span>
                          <span><strong>Category I:</strong> Venture Capital, Angel Funds, Infrastructure Funds</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-600 font-bold">•</span>
                          <span><strong>Category II:</strong> Private Equity, Debt Funds</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-600 font-bold">•</span>
                          <span><strong>Category III:</strong> Hedge Funds, Trading Funds</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* PMS */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full bg-gradient-to-br from-blue-50 to-white border-4 border-blue-400 shadow-2xl">
                  <div className="text-7xl mb-6">📈</div>
                  <h3 className="font-heading text-3xl font-bold mb-6 text-blue-900">
                    Portfolio Management Services (PMS)
                  </h3>
                  <div className="space-y-4 text-slate-700">
                    <p className="leading-relaxed">
                      <strong>Minimum Investment:</strong> ₹50 Lakhs
                    </p>
                    <p className="leading-relaxed">
                      PMS is a professional service where qualified portfolio managers manage your investments in stocks, bonds, and other securities on your behalf.
                    </p>
                    <div className="bg-white p-4 rounded-xl mt-6">
                      <h4 className="font-bold text-lg mb-3 text-blue-800">Key Features:</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>Customized portfolio based on risk profile</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>Direct ownership of securities</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>Professional fund management</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>Regular portfolio reviews and rebalancing</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Benefits */}
            <motion.div
              className="bg-gradient-to-r from-slate-50 to-green-50 p-12 rounded-3xl border-4 border-blue-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Why Choose AIF / PMS?
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: "🎯", title: "Customization", desc: "Tailored investment strategies" },
                  { icon: "💎", title: "Exclusive Access", desc: "Alternative asset classes" },
                  { icon: "👨‍💼", title: "Expert Management", desc: "Professional fund managers" },
                  { icon: "📊", title: "Higher Returns", desc: "Potential for alpha generation" },
                  { icon: "🔒", title: "Risk Management", desc: "Advanced hedging strategies" },
                  { icon: "📈", title: "Portfolio Diversity", desc: "Beyond traditional investments" },
                ].map((benefit, idx) => (
                  <Card key={idx} className="p-6 text-center bg-white hover:shadow-xl transition-all">
                    <div className="text-4xl mb-3">{benefit.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                    <p className="text-sm text-slate-600">{benefit.desc}</p>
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
                <div className="text-6xl animate-bounce">💼</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Ready to Explore Alternative Investments?
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Connect with our experts to discuss AIF and PMS opportunities
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-green-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Schedule Consultation
                </Button>
                <Button 
                  as={Link}
                  to="/services"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🚀 Explore All Services
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AIFPMS;
