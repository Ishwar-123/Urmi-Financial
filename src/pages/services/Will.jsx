import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const Will = () => {
  const importance = [
    {
      icon: "⚖️",
      title: "Legal Clarity",
      description: "A will provides clear legal instructions on how your assets should be distributed, preventing disputes."
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Protection",
      description: "Ensures your family members are taken care of according to your wishes after your passing."
    },
    {
      icon: "🎯",
      title: "Asset Distribution",
      description: "You decide who gets what, including property, investments, jewelry, and other valuables."
    },
    {
      icon: "👶",
      title: "Guardian Appointment",
      description: "Nominate guardians for minor children to ensure their care and upbringing."
    },
    {
      icon: "💰",
      title: "Tax Efficiency",
      description: "Proper estate planning through a will can help minimize tax liabilities for heirs."
    },
    {
      icon: "⏱️",
      title: "Avoid Delays",
      description: "A valid will speeds up the legal process and avoids lengthy court proceedings."
    }
  ];

  const components = [
    {
      icon: "📝",
      title: "Testator Details",
      description: "Personal information of the person making the will including full name, address, and date."
    },
    {
      icon: "👥",
      title: "Beneficiaries",
      description: "Names and details of individuals or organizations who will inherit your assets."
    },
    {
      icon: "🏠",
      title: "Asset Details",
      description: "Complete list of properties, bank accounts, investments, and personal belongings."
    },
    {
      icon: "⚖️",
      title: "Executor",
      description: "Person appointed to execute the will and ensure proper distribution of assets."
    },
    {
      icon: "✍️",
      title: "Signature & Witnesses",
      description: "Testator's signature with two witnesses who are not beneficiaries."
    },
    {
      icon: "📅",
      title: "Date & Revocation",
      description: "Date of making the will and clause to revoke previous wills if any."
    }
  ];

  const process = [
    { step: "1", title: "Consultation", desc: "Discuss your assets and wishes with our experts", icon: "💬" },
    { step: "2", title: "Documentation", desc: "Gather all asset details and beneficiary information", icon: "📋" },
    { step: "3", title: "Drafting", desc: "Legal experts draft your will as per your wishes", icon: "✍️" },
    { step: "4", title: "Review", desc: "You review and approve the drafted will", icon: "👀" },
    { step: "5", title: "Execution", desc: "Sign the will in presence of witnesses", icon: "✅" },
    { step: "6", title: "Safe Custody", desc: "Store the will securely and inform executor", icon: "🔒" }
  ];

  return (
    <>
      <Helmet>
        <title>Will Making - Professional Estate Planning Services | Urmi Financial Services</title>
        <meta name="description" content="Professional will drafting and estate planning services. Ensure smooth transfer of assets to legal heirs with expert guidance from Urmi Financial Services." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">📋</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                Estate Planning
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                  Will Making
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Secure Your Legacy, Protect Your Loved Ones
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                A will is a legal document that outlines how a person's assets and estate should be distributed after their death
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
                <h3 className="font-bold text-2xl mb-4 text-slate-900">What is a Will?</h3>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  A will is a legal document that outlines how a person's assets and estate should be distributed after their death. It is a crucial tool in estate planning that ensures your hard-earned wealth reaches the right hands as per your wishes.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Making a will is an act of love and responsibility towards your family. It provides clarity, prevents family disputes, and ensures that your legacy is preserved and distributed according to your intentions.
                </p>
              </div>
            </motion.div>

            {/* Why Important */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                  💡 Essential Benefits
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Why is a Will Important?
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {importance.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 h-full bg-white border-2 border-green-200 hover:border-blue-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{item.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Key Components */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                    Key Components of a Will
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {components.map((component, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-8 h-full border-4 border-blue-300 bg-gradient-to-br from-blue-50 to-white hover:shadow-2xl transition-all">
                      <div className="text-6xl mb-4">{component.icon}</div>
                      <h3 className="font-bold text-2xl mb-4 text-slate-900">{component.title}</h3>
                      <p className="text-slate-700 leading-relaxed">{component.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  📋 Simple Process
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    How We Help You Make a Will
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {process.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-8 h-full text-center bg-gradient-to-br from-green-50 to-white border-4 border-green-300 hover:shadow-2xl transition-all relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-6xl font-bold text-green-200 opacity-30">
                        {item.step}
                      </div>
                      <div className="relative z-10">
                        <div className="text-6xl mb-4">{item.icon}</div>
                        <div className="inline-block px-4 py-1 rounded-full bg-green-500 text-white font-bold text-sm mb-4">
                          Step {item.step}
                        </div>
                        <h3 className="font-bold text-xl mb-3 text-slate-900">{item.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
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
                <div className="text-6xl animate-bounce">📋</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Secure Your Family's Future Today
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Get expert assistance in drafting a legally valid will
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-green-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Consult Our Experts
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

export default Will;
