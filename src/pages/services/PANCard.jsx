import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";

const PANCard = () => {
  const services = [
    {
      icon: "📝",
      title: "New PAN Application",
      description: "Apply for a new PAN card with complete documentation assistance and form filling.",
      color: "blue"
    },
    {
      icon: "✏️",
      title: "PAN Correction",
      description: "Update or correct existing PAN card details like name, date of birth, or address.",
      color: "green"
    },
    {
      icon: "🔄",
      title: "PAN Reprint/Duplicate",
      description: "Get a reprint of your PAN card in case of loss, damage, or misplacement.",
      color: "red"
    },
    {
      icon: "🔗",
      title: "Aadhaar-PAN Linking",
      description: "Link your Aadhaar with PAN to comply with Income Tax Department requirements.",
      color: "blue"
    },
    {
      icon: "📄",
      title: "PAN Verification",
      description: "Verify PAN card authenticity and check PAN details online.",
      color: "green"
    },
    {
      icon: "🏢",
      title: "Company/Firm PAN",
      description: "Apply for PAN card for companies, partnerships, and other business entities.",
      color: "red"
    }
  ];

  const whyNeedPAN = [
    {
      icon: "💰",
      title: "Income Tax Filing",
      description: "Mandatory for filing income tax returns and claiming refunds."
    },
    {
      icon: "🏦",
      title: "Bank Account",
      description: "Required for opening bank accounts and fixed deposit accounts."
    },
    {
      icon: "💳",
      title: "Financial Transactions",
      description: "Needed for transactions above ₹50,000 and credit card applications."
    },
    {
      icon: "📊",
      title: "Investment",
      description: "Essential for buying/selling property, shares, mutual funds, and securities."
    },
    {
      icon: "🚗",
      title: "Vehicle Purchase",
      description: "Required for purchasing vehicles worth more than ₹10 lakh."
    },
    {
      icon: "🆔",
      title: "Identity Proof",
      description: "Serves as valid photo identity and address proof across India."
    }
  ];

  const documents = [
    { icon: "🆔", title: "Identity Proof", desc: "Aadhaar, Passport, Voter ID, or Driving License" },
    { icon: "🏠", title: "Address Proof", desc: "Aadhaar, Passport, Utility Bill, or Bank Statement" },
    { icon: "📅", title: "DOB Proof", desc: "Birth Certificate, School Certificate, or Passport" },
    { icon: "📸", title: "Photograph", desc: "Recent passport-size color photograph" }
  ];

  const process = [
    { step: "1", title: "Contact Us", desc: "Reach out to our team with your requirement", icon: "📞" },
    { step: "2", title: "Submit Documents", desc: "Provide required documents and photographs", icon: "📄" },
    { step: "3", title: "Form Filling", desc: "We fill the application form on your behalf", icon: "✍️" },
    { step: "4", title: "Verification", desc: "Documents verified and application submitted", icon: "✅" },
    { step: "5", title: "Acknowledgment", desc: "Receive acknowledgment number for tracking", icon: "🔢" },
    { step: "6", title: "PAN Delivery", desc: "PAN card delivered to your address in 15-20 days", icon: "📬" }
  ];

  return (
    <>
      <Helmet>
        <title>PAN Card Services - Apply, Correct, Reprint | Urmi Financial Services</title>
        <meta name="description" content="Complete PAN card services including new application, correction, reprint, and Aadhaar linking. Get hassle-free PAN card assistance today." />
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
              <div className="text-8xl mb-6 drop-shadow-2xl">🆔</div>
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                Document Assistance
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  PAN Card Services
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-slate-700 max-w-4xl mx-auto">
                Complete PAN Card Assistance
              </p>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Complete assistance in PAN card application, correction, and reprint with hassle-free documentation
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
                <h3 className="font-bold text-2xl mb-4 text-slate-900">What is PAN Card?</h3>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                  A PAN (Permanent Account Number) card is a unique 10-digit alphanumeric identifier issued by the Income Tax Department of India. It serves as a universal identification key for all financial transactions and is mandatory for various financial activities in India.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Having a PAN card is essential for income tax filing, opening bank accounts, making high-value transactions, and establishing your financial identity. We provide end-to-end assistance for all PAN-related services.
                </p>
              </div>
            </motion.div>

            {/* Our Services */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                  💼 Our Services
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    PAN Card Services We Offer
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`p-8 h-full border-4 hover:shadow-2xl transition-all ${
                      service.color === 'blue' ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white' :
                      service.color === 'green' ? 'border-green-300 bg-gradient-to-br from-green-50 to-white' :
                      'border-red-300 bg-gradient-to-br from-red-50 to-white'
                    }`}>
                      <div className="text-6xl mb-4">{service.icon}</div>
                      <h3 className="font-bold text-2xl mb-4 text-slate-900">{service.title}</h3>
                      <p className="text-slate-700 leading-relaxed">{service.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Why Need PAN */}
            <div className="mb-20">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Why Do You Need a PAN Card?
                  </span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {whyNeedPAN.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 h-full bg-white border-2 border-blue-200 hover:border-green-500 hover:shadow-xl transition-all transform hover:scale-105">
                      <div className="text-5xl mb-4">{item.icon}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Required Documents */}
            <div className="mb-20">
              <motion.div
                className="bg-gradient-to-r from-slate-50 to-green-50 p-12 rounded-3xl border-4 border-blue-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Required Documents
                  </span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {documents.map((doc, idx) => (
                    <Card key={idx} className="p-6 text-center bg-white hover:shadow-xl transition-all">
                      <div className="text-5xl mb-3">{doc.icon}</div>
                      <h4 className="font-bold text-lg mb-2">{doc.title}</h4>
                      <p className="text-sm text-slate-600">{doc.desc}</p>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Process */}
            <div>
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                  📋 Simple Steps
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                    How We Help You Get PAN Card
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
                <div className="text-6xl animate-bounce">🆔</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Get Your PAN Card Hassle-Free
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Let us handle your PAN card application with complete documentation support
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Apply for PAN Card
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

export default PANCard;
