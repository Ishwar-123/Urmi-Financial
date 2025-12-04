import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Investment", "Insurance", "Planning", "Banking"];

  const services = [
    {
      id: 1,
      title: "Mutual Funds",
      icon: "📊",
      description: "Invest in professionally managed investment schemes with diversified portfolio options for wealth creation and financial goals.",
      category: "Investment",
      color: "blue",
      link: "/services/mutual-funds"
    },
    {
      id: 2,
      title: "AIF / PMS",
      icon: "💼",
      description: "Alternative Investment Funds and Portfolio Management Services for high net-worth individuals seeking customized solutions.",
      category: "Investment",
      color: "green",
      link: "/services/aif-pms"
    },
    {
      id: 3,
      title: "Model Portfolio",
      icon: "📈",
      description: "Customized portfolio based on your risk profile, investment goals, and time horizon for optimal returns.",
      category: "Planning",
      color: "red",
      link: "/services/model-portfolio"
    },
    {
      id: 4,
      title: "Equity (BSE, NSE)",
      icon: "🏦",
      description: "Direct equity trading and investment opportunities in BSE and NSE listed companies with expert guidance.",
      category: "Investment",
      color: "blue",
      link: "/services/equity"
    },
    {
      id: 5,
      title: "Demat Account",
      icon: "💳",
      description: "Open free demat account with seamless trading experience and zero annual maintenance charges.",
      category: "Banking",
      color: "green",
      link: "/services/demat-account"
    },
    {
      id: 6,
      title: "Life Insurance",
      icon: "🛡️",
      description: "Comprehensive life insurance coverage solutions including term plans, endowment, and ULIPs for family protection.",
      category: "Insurance",
      color: "red",
      link: "/services/insurance"
    },
    {
      id: 7,
      title: "Fixed Deposit",
      icon: "💰",
      description: "Secure fixed deposits with competitive interest rates and flexible tenure options from leading banks.",
      category: "Investment",
      color: "blue",
      link: "/services/fixed-bond"
    },
    {
      id: 8,
      title: "Will Making",
      icon: "📋",
      description: "Professional will drafting and estate planning services to ensure smooth transfer of assets to legal heirs.",
      category: "Planning",
      color: "green",
      link: "/services/will-making"
    },
    {
      id: 9,
      title: "NPS",
      icon: "🎓",
      description: "National Pension Scheme for retirement planning with tax benefits and market-linked returns.",
      category: "Planning",
      color: "red",
      link: "/services/nps"
    },
    {
      id: 10,
      title: "P2P Lending",
      icon: "🤝",
      description: "Peer-to-peer lending investment opportunities with attractive returns and diversified risk.",
      category: "Investment",
      color: "blue",
      link: "/services/p2p-lending"
    },
    {
      id: 11,
      title: "Loan Against Securities",
      icon: "💵",
      description: "Get instant liquidity by pledging your securities without selling them at competitive interest rates.",
      category: "Banking",
      color: "green",
      link: "/services/loan"
    },
    {
      id: 12,
      title: "Saving / Current Account",
      icon: "🏧",
      description: "Open savings or current account with leading banks offering digital banking and zero balance options.",
      category: "Banking",
      color: "red",
      link: "/services/saving-current-account"
    },
    {
      id: 13,
      title: "Help to Make PAN Card",
      icon: "🆔",
      description: "Complete assistance in PAN card application, correction, and reprint with hassle-free documentation.",
      category: "Planning",
      color: "blue",
      link: "/services/pan-card"
    },
  ];

  // Filter logic - properly working
  const filteredServices = selectedCategory === "All" 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Our Services | Urmi Financial Services - Complete Financial Solutions</title>
        <meta name="description" content="Explore our comprehensive financial services including mutual funds, insurance, equity trading, retirement planning, and wealth management solutions." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-green-100 to-white">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-red-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                💼 What We Offer
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  Our Services
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Comprehensive financial solutions tailored to your unique needs and investment goals
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative py-12 bg-gradient-to-r from-blue-600 via-green-500 to-blue-600">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "13+", label: "Services Offered", icon: "💼" },
                { value: "5000+", label: "Happy Clients", icon: "😊" },
                { value: "15+", label: "Years Experience", icon: "⭐" },
                { value: "100%", label: "Client Satisfaction", icon: "🎯" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center text-white"
                >
                  <div className="text-5xl mb-2">{stat.icon}</div>
                  <div className="text-4xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Filter - Fixed */}
        <section className="relative py-8 bg-gradient-to-r from-slate-50 to-blue-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-slate-700">
                Filter by Category: <span className="text-blue-600">{selectedCategory}</span>
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Showing {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-md ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-xl scale-105"
                      : "bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {category}
                  {selectedCategory === category && (
                    <span className="ml-2">✓</span>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid - Animated when filter changes */}
        <section className="relative py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                ⭐ Complete Solutions
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                  {selectedCategory === "All" ? "All Our Services" : `${selectedCategory} Services`}
                </span>
              </h2>
              <p className="text-slate-600 max-w-3xl mx-auto text-lg">
                {selectedCategory === "All" 
                  ? "From investments to insurance, we provide end-to-end financial services"
                  : `Specialized ${selectedCategory.toLowerCase()} solutions for your financial needs`
                }
              </p>
            </motion.div>

            <motion.div
              key={selectedCategory}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden"
              animate="visible"
              variants={staggerContainerVariants}
            >
              {filteredServices.length > 0 ? (
                filteredServices.map((service, idx) => (
                  <motion.div
                    key={service.id}
                    variants={slideUpVariants}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link to={service.link}>
                      <Card className={`h-full p-8 group hover:shadow-2xl transition-all border-4 ${
                        service.color === 'blue' ? 'border-blue-300 hover:border-blue-500 bg-gradient-to-br from-blue-50 to-white' :
                        service.color === 'green' ? 'border-green-300 hover:border-green-500 bg-gradient-to-br from-green-50 to-white' :
                        'border-red-300 hover:border-red-500 bg-gradient-to-br from-red-50 to-white'
                      } transform hover:scale-105`}>
                        <div className="flex flex-col h-full">
                          {/* Icon */}
                          <div className={`text-7xl mb-6 group-hover:scale-125 transition-transform drop-shadow-lg ${
                            service.color === 'blue' ? 'group-hover:drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]' :
                            service.color === 'green' ? 'group-hover:drop-shadow-[0_0_20px_rgba(34,197,94,0.5)]' :
                            'group-hover:drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]'
                          }`}>
                            {service.icon}
                          </div>

                          {/* Title */}
                          <h3 className={`font-heading font-bold text-2xl mb-4 ${
                            service.color === 'blue' ? 'text-blue-900 group-hover:text-blue-600' :
                            service.color === 'green' ? 'text-green-900 group-hover:text-green-600' :
                            'text-red-900 group-hover:text-red-600'
                          } transition-colors leading-tight`}>
                            {service.title}
                          </h3>

                          {/* Description */}
                          <p className="text-slate-700 leading-relaxed mb-6 flex-1 font-medium">
                            {service.description}
                          </p>

                          {/* Category Badge */}
                          <div className="flex items-center justify-between">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              service.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                              service.color === 'green' ? 'bg-green-100 text-green-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {service.category}
                            </span>

                            {/* Arrow */}
                            <span className={`text-2xl transition-transform group-hover:translate-x-2 ${
                              service.color === 'blue' ? 'text-blue-500' :
                              service.color === 'green' ? 'text-green-500' :
                              'text-red-500'
                            }`}>
                              →
                            </span>
                          </div>

                          {/* Learn More Button */}
                          <Button 
                            className={`w-full mt-6 ${
                              service.color === 'blue' ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' :
                              service.color === 'green' ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' :
                              'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700'
                            } text-white shadow-lg`}
                          >
                            Learn More →
                          </Button>
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full text-center py-20">
                  <div className="text-8xl mb-6">🔍</div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">No Services Found</h3>
                  <p className="text-slate-600">Try selecting a different category</p>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-50 to-green-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold text-sm mb-4 shadow-lg">
                ⭐ Why Choose Us
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-yellow-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  What Makes Us Different
                </span>
              </h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { icon: "🎯", title: "Expert Guidance", desc: "15+ years of industry experience" },
                { icon: "🤝", title: "Personalized Service", desc: "Tailored to your unique goals" },
                { icon: "🛡️", title: "AMFI Registered", desc: "Licensed and trustworthy" },
                { icon: "💯", title: "100% Transparent", desc: "No hidden charges or fees" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={slideUpVariants}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="p-6 text-center bg-white border-2 border-blue-200 hover:border-green-500 hover:shadow-2xl transition-all transform hover:scale-105">
                    <div className="text-5xl mb-4">{item.icon}</div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </Card>
                </motion.div>
              ))}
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
                <div className="text-6xl animate-bounce">🚀</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Ready to Get Started?
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Let's create a personalized financial plan for your future
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Schedule Free Consultation
                </Button>
                <Button 
                  as={Link}
                  to="/tools"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🧮 Try Financial Calculators
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-white pt-8 border-t-4 border-white/30">
                <a href="tel:+919328933841" className="flex items-center gap-3 hover:text-yellow-300 transition-colors text-lg font-semibold">
                  <span className="text-3xl">📱</span>
                  <span>+91 93289 33841</span>
                </a>
                <div className="hidden sm:block text-white/60 text-3xl">●</div>
                <a href="mailto:care@urmifinserve.com" className="flex items-center gap-3 hover:text-yellow-300 transition-colors text-lg font-semibold">
                  <span className="text-3xl">✉️</span>
                  <span>care@urmifinserve.com</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;
