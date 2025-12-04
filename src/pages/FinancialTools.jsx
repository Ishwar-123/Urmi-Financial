import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link, useParams, useNavigate } from "react-router-dom";
import SIPCalculator from "../components/tools/SIPCalculator";
import LumpsumCalculator from "../components/tools/LumpsumCalculator";
import SWPCalculator from "../components/tools/SWPCalculator";
import EMICalculator from "../components/tools/EMICalculator";
import RetirementCalculator from "../components/tools/RetirementCalculator";
import CompoundInterestCalculator from "../components/tools/CompoundInterestCalculator";

const FinancialTools = () => {
  const { toolName } = useParams();
  const navigate = useNavigate();
  
  const tools = [
    {
      id: "sip",
      name: "SIP Calculator",
      icon: "📊",
      description: "Calculate returns from Systematic Investment Plan",
      color: "blue",
      component: SIPCalculator
    },
    {
      id: "lumpsum",
      name: "Lumpsum Calculator",
      icon: "💰",
      description: "Calculate one-time investment returns",
      color: "green",
      component: LumpsumCalculator
    },
    {
      id: "swp",
      name: "SWP Calculator",
      icon: "💵",
      description: "Calculate Systematic Withdrawal Plan returns",
      color: "red",
      component: SWPCalculator
    },
    {
      id: "emi",
      name: "EMI Calculator",
      icon: "🏠",
      description: "Calculate loan EMI and interest",
      color: "blue",
      component: EMICalculator
    },
    {
      id: "retirement",
      name: "Retirement Calculator",
      icon: "👴",
      description: "Plan your retirement corpus",
      color: "green",
      component: RetirementCalculator
    },
    {
      id: "compound",
      name: "Compound Interest",
      icon: "📈",
      description: "Calculate compound interest on investments",
      color: "red",
      component: CompoundInterestCalculator
    }
  ];

  const [selectedTool, setSelectedTool] = useState(null);

  // ✅ Set selected tool based on URL parameter
  useEffect(() => {
    if (toolName) {
      const tool = tools.find(t => t.id === toolName);
      if (tool) {
        setSelectedTool(tool);
      } else {
        // If invalid tool name in URL, redirect to tools page
        navigate('/tools', { replace: true });
      }
    } else {
      setSelectedTool(null);
    }
  }, [toolName, navigate]);

  const handleToolSelect = (tool) => {
    setSelectedTool(tool);
    navigate(`/tools/${tool.id}`);
  };

  const handleBackToTools = () => {
    setSelectedTool(null);
    navigate('/tools');
  };

  const ActiveComponent = selectedTool?.component;

  return (
    <>
      <Helmet>
        <title>
          {selectedTool 
            ? `${selectedTool.name} | Urmi Financial Services` 
            : 'Financial Calculators & Tools | Urmi Financial Services'}
        </title>
        <meta name="description" content="Free financial calculators including SIP, EMI, Lumpsum, Retirement planning tools. Plan your investments wisely." />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-green-100 to-white pt-20">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              className="text-center space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-8xl mb-4">{selectedTool ? selectedTool.icon : '🧮'}</div>
              <h1 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  {selectedTool ? selectedTool.name : 'Financial Calculators'}
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto">
                {selectedTool ? selectedTool.description : 'Plan your investments and financial goals with our free calculators'}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Tools Grid or Selected Calculator */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {!selectedTool ? (
              <>
                <motion.div
                  className="text-center mb-12"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="text-3xl font-bold text-slate-800 mb-4">
                    Choose a Calculator
                  </h2>
                  <p className="text-slate-600">
                    Select a tool to start calculating your financial goals
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tools.map((tool, idx) => (
                    <motion.div
                      key={tool.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="group cursor-pointer"
                      onClick={() => handleToolSelect(tool)}
                    >
                      <div className={`p-8 rounded-2xl border-4 transition-all hover:shadow-2xl hover:scale-105 ${
                        tool.color === 'blue' ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white hover:border-blue-500' :
                        tool.color === 'green' ? 'border-green-300 bg-gradient-to-br from-green-50 to-white hover:border-green-500' :
                        'border-red-300 bg-gradient-to-br from-red-50 to-white hover:border-red-500'
                      }`}>
                        <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                          {tool.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-2 text-slate-800">
                          {tool.name}
                        </h3>
                        <p className="text-slate-600 text-sm">
                          {tool.description}
                        </p>
                        <div className={`mt-4 inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                          tool.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                          tool.color === 'green' ? 'bg-green-100 text-green-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          Calculate Now →
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {/* Back Button */}
                <button
                  onClick={handleBackToTools}
                  className="mb-8 flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors font-semibold text-slate-700"
                >
                  ← Back to All Calculators
                </button>

                {/* Active Calculator Component */}
                <div className="max-w-4xl mx-auto">
                  {ActiveComponent && <ActiveComponent />}
                </div>

                {/* Other Calculators */}
                <div className="mt-16">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                    Try Other Calculators
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {tools.filter(t => t.id !== selectedTool.id).map((tool) => (
                      <button
                        key={tool.id}
                        onClick={() => handleToolSelect(tool)}
                        className={`p-4 rounded-xl border-2 hover:shadow-lg transition-all text-center ${
                          tool.color === 'blue' ? 'border-blue-300 hover:border-blue-500 bg-blue-50' :
                          tool.color === 'green' ? 'border-green-300 hover:border-green-500 bg-green-50' :
                          'border-red-300 hover:border-red-500 bg-red-50'
                        }`}
                      >
                        <div className="text-3xl mb-2">{tool.icon}</div>
                        <p className="text-xs font-semibold">{tool.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* Features Section - Only show when no tool selected */}
        {!selectedTool && (
          <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                  Why Use Our Calculators?
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { icon: "🆓", title: "Free to Use", desc: "All calculators are completely free" },
                  { icon: "⚡", title: "Instant Results", desc: "Get calculations in real-time" },
                  { icon: "📊", title: "Accurate", desc: "Based on standard formulas" },
                  { icon: "📱", title: "Mobile Friendly", desc: "Works on all devices" }
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 bg-white rounded-2xl border-2 border-blue-200 text-center"
                  >
                    <div className="text-5xl mb-3">{feature.icon}</div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 via-green-500 to-blue-600">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center space-y-8 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-extrabold">
                Need Expert Financial Advice?
              </h2>
              <p className="text-xl max-w-2xl mx-auto">
                Our financial experts are here to help you achieve your goals
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-lg"
              >
                📞 Contact Us Today
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default FinancialTools;
