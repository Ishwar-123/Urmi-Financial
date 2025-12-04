import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button, SectionHeading } from "@/components/common";
import { SERVICES_LIST, COMPANY_STATS } from "@/utils/constants";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const Home = () => {
  const [activeVideo, setActiveVideo] = useState(false);

  const services = [
    { icon: "📊", title: "Mutual Funds", desc: "Invest in professionally managed investment schemes.", color: "blue" },
    { icon: "💼", title: "Alternate Investment", desc: "Explore AIFs, PMS, and structured products.", color: "green" },
    { icon: "📈", title: "Model Portfolio", desc: "Customized portfolio based on your risk profile.", color: "red" },
    { icon: "🏦", title: "Equity (NSE & BSE)", desc: "Direct equity trading and investment opportunities.", color: "blue" },
    { icon: "💳", title: "Demat Account", desc: "Open free demat account and start investing.", color: "green" },
    { icon: "🛡️", title: "Life Insurance", desc: "Comprehensive life insurance coverage solutions.", color: "red" },
    { icon: "💰", title: "Fixed Deposit", desc: "Secure fixed deposits with competitive interest rates.", color: "blue" },
    { icon: "📋", title: "Will Making", desc: "Professional will drafting and estate planning services.", color: "green" },
    { icon: "🎓", title: "NPS", desc: "National Pension Scheme for retirement planning.", color: "red" },
    { icon: "🤝", title: "P2p Lending", desc: "Peer-to-peer lending investment opportunities.", color: "blue" },
    { icon: "💵", title: "Loan", desc: "Loan against securities for immediate liquidity.", color: "green" },
    { icon: "⚖️", title: "Setting / Dispute Resolved", desc: "Expert guidance for investment dispute resolution.", color: "red" },
  ];

  const whyChoose = [
    {
      icon: "🎯",
      title: "Best Financial Decision",
      desc: "We help you make the best financial decisions aligned with your long-term goals through expert analysis and personalized strategies.",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: "👨‍💼",
      title: "Professional & Educated Advice",
      desc: "Our team of certified financial advisors brings years of expertise and industry knowledge to provide you with educated investment advice.",
      gradient: "from-green-500 to-green-600"
    },
    {
      icon: "🤝",
      title: "Get A Full Support",
      desc: "From initial consultation to portfolio management, we provide comprehensive support at every step of your financial journey.",
      gradient: "from-red-500 to-red-600"
    },
  ];

  const investorTools = [
    { icon: "📊", title: "Financial Calculator", link: "/tools", color: "bg-blue-500" },
    { icon: "📈", title: "Invest Dividend", link: "/services", color: "bg-green-500" },
    { icon: "📉", title: "Risk Profiler", link: "/tools", color: "bg-red-500" },
    { icon: "💹", title: "Tax P/L (Profit / Loss)", link: "/tools", color: "bg-yellow-500" },
  ];

  const blogs = [
    {
      date: "13",
      month: "DEC",
      title: "6 Stocks of Emerging Industries To Invest In 2024",
      desc: "Discover top emerging industry stocks with high growth potential for 2024 investments.",
      author: "By Admin",
      color: "blue"
    },
    {
      date: "13",
      month: "DEC",
      title: "Top Reasons of Why to Invest Through SIP",
      desc: "Learn the key benefits of systematic investment plans (SIP) for disciplined wealth creation.",
      author: "By Admin",
      color: "green"
    },
    {
      date: "13",
      month: "DEC",
      title: "Guide To Value Investing: Which Stocks To Pick For Maximum Returns",
      desc: "Master value investing strategies to identify undervalued stocks with maximum return potential.",
      author: "By Admin",
      color: "red"
    },
  ];

  return (
    <>
      <Helmet>
        <title>Urmi Financial Services | Trusted Financial Companion in India</title>
        <meta name="description" content="AMFI Registered Mutual Fund Distributor. Expert financial guidance for investments, mutual funds, insurance, and wealth management." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section - Ultra Colorful */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-green-100 to-red-100">
          {/* Vibrant Animated Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-green-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-red-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                className="space-y-8"
                variants={staggerContainerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={slideUpVariants}>
                  <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
                    <span className="bg-gradient-to-r from-green-500 via-blue-600 to-green-500 bg-clip-text text-transparent drop-shadow-lg">
                      MUTUAL FUNDS
                    </span>
                  </h1>
                  <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border-l-4 border-green-500 shadow-xl">
                    <p className="text-lg md:text-xl text-slate-800 leading-relaxed font-medium">
                      Investing mutual funds is the smart move if you are looking for a well-diversified portfolio with short-and long-term investment goals. Managed by experienced fund managers who help you to grow your money safely.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex flex-wrap gap-4"
                  variants={slideUpVariants}
                  transition={{ delay: 0.2 }}
                >
                  <Button 
                    as={Link} 
                    to="/services" 
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-xl hover:shadow-2xl transform hover:scale-105"
                    size="lg"
                  >
                    🚀 Start A SIP
                  </Button>
                  <Button 
                    as={Link} 
                    to="/tools" 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-xl hover:shadow-2xl transform hover:scale-105"
                    size="lg"
                  >
                    📚 Learn More
                  </Button>
                </motion.div>
              </motion.div>

              {/* Right Colorful Graphics */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative z-10">
                  <div className="aspect-square max-w-md mx-auto relative">
                    {/* Colorful Background Circles */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400 via-blue-400 to-red-400 rounded-full blur-2xl opacity-30 animate-pulse" />
                    <div className="absolute inset-4 bg-gradient-to-tr from-yellow-400 via-green-400 to-blue-400 rounded-full blur-xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
                    
                    <div className="relative text-center pt-16 space-y-8">
                      <div className="text-9xl drop-shadow-2xl">🌳</div>
                      <div className="flex justify-center gap-4 text-6xl">
                        <span className="animate-bounce">💰</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>💵</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>💴</span>
                      </div>
                      <div className="flex justify-center gap-3 text-5xl">
                        <span className="animate-pulse">💸</span>
                        <span className="animate-pulse" style={{ animationDelay: '0.5s' }}>💸</span>
                        <span className="animate-pulse" style={{ animationDelay: '1s' }}>💸</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Who We Are - Colorful */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-white via-blue-50 to-green-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Colorful Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-green-400 rounded-3xl transform rotate-3 opacity-20" />
                  <div className="absolute inset-0 bg-gradient-to-tl from-red-400 to-yellow-400 rounded-3xl transform -rotate-3 opacity-20" />
                  <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-3xl p-6 shadow-2xl border-4 border-blue-300">
                    <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 via-green-100 to-red-100 rounded-2xl flex items-center justify-center text-7xl">
                      👨‍💼👩‍💼🤝
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Content */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div>
                  <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                    💼 Financial Advisor
                  </div>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                    <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                      WHO WE ARE
                    </span>
                  </h2>
                  <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-2xl border-l-4 border-blue-500">
                    <p className="text-slate-700 leading-relaxed font-medium">
                      Urmi is a leading and trusted AMFI-registered Mutual Fund Distributor. From the outset, our team is dedicated to your financial success – from budgeting to investing and everything in between.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all">
                    <div className="text-4xl mb-3">🎯</div>
                    <h3 className="font-bold text-lg mb-2">Our Mission</h3>
                    <p className="text-sm text-blue-50">
                      Get best returns and accomplish your investment growth at an affordable cost with low-risk tolerance.
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all">
                    <div className="text-4xl mb-3">👁️</div>
                    <h3 className="font-bold text-lg mb-2">Our Vision</h3>
                    <p className="text-sm text-green-50">
                      We aspire to be the trusted financial companion for millions by providing accessible solutions.
                    </p>
                  </div>
                </div>

                <Button 
                  as={Link} 
                  to="/about" 
                  className="bg-gradient-to-r from-blue-600 to-green-600 text-white hover:from-blue-700 hover:to-green-700 shadow-xl"
                  size="lg"
                >
                  Read More About Us
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services - Super Colorful Cards */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-green-50 via-white to-blue-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-red-400 to-red-500 text-white font-bold text-sm mb-4 shadow-lg">
                ⭐ What We Do
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-red-600 bg-clip-text text-transparent">
                  OUR BEST SERVICES
                </span>
              </h2>
              <p className="text-slate-700 max-w-3xl mx-auto font-medium text-lg">
                Elevate your wealth with our comprehensive financial services
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  variants={slideUpVariants}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Card className={`p-6 text-center group hover:shadow-2xl transition-all border-4 ${
                    service.color === 'blue' ? 'border-blue-300 hover:border-blue-500 bg-gradient-to-br from-blue-50 to-white' :
                    service.color === 'green' ? 'border-green-300 hover:border-green-500 bg-gradient-to-br from-green-50 to-white' :
                    'border-red-300 hover:border-red-500 bg-gradient-to-br from-red-50 to-white'
                  } transform hover:scale-105`}>
                    <div className={`text-6xl mb-4 group-hover:scale-125 transition-transform drop-shadow-lg ${
                      service.color === 'blue' ? 'group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]' :
                      service.color === 'green' ? 'group-hover:drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]' :
                      'group-hover:drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                    }`}>
                      {service.icon}
                    </div>
                    <h3 className="font-heading font-bold text-lg mb-3 text-slate-900">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                      {service.desc}
                    </p>
                    <Button 
                      as={Link} 
                      to={`/services`}
                      className={`text-sm ${
                        service.color === 'blue' ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' :
                        service.color === 'green' ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' :
                        'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700'
                      } text-white shadow-lg`}
                      size="sm"
                    >
                      Learn More →
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Choose - Colorful Gradient Cards */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-red-50 via-white to-yellow-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Video */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative aspect-video bg-gradient-to-br from-blue-600 via-green-600 to-red-600 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={() => setActiveVideo(true)}
                      className="w-24 h-24 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center hover:bg-white/50 transition-all hover:scale-125 shadow-2xl border-4 border-white/50"
                    >
                      <div className="w-0 h-0 border-l-[24px] border-l-white border-y-[16px] border-y-transparent ml-2" />
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Right Content */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div>
                  <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold text-sm mb-4 shadow-lg">
                    ✨ Why Choose Us
                  </div>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-red-600 via-yellow-600 to-green-600 bg-clip-text text-transparent">
                      WHY CHOOSE URMI
                    </span>
                  </h2>
                </div>

                {whyChoose.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                  >
                    <div className={`bg-gradient-to-r ${item.gradient} p-6 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all`}>
                      <div className="flex gap-4">
                        <div className="text-5xl drop-shadow-lg">{item.icon}</div>
                        <div>
                          <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                          <p className="text-sm text-white/95 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Investor's Corner - Colorful Tools */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-50 via-green-50 to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div>
                  <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-green-400 text-white font-bold text-sm mb-4 shadow-lg">
                    🧮 Financial Tools
                  </div>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                      Investor's Corner
                    </span>
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {investorTools.map((tool, idx) => (
                    <Link
                      key={idx}
                      to={tool.link}
                      className={`${tool.color} p-6 rounded-2xl shadow-xl text-white hover:shadow-2xl transition-all transform hover:scale-105 group`}
                    >
                      <div className="text-5xl mb-3 group-hover:scale-125 transition-transform drop-shadow-lg">
                        {tool.icon}
                      </div>
                      <div className="font-bold text-sm">
                        {tool.title}
                      </div>
                    </Link>
                  ))}
                </div>

                <Button 
                  as={Link} 
                  to="/tools" 
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white hover:from-green-600 hover:to-blue-600 shadow-xl"
                  size="lg"
                >
                  🚀 Explore All Tools
                </Button>
              </motion.div>

              {/* Right Image */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-400 rounded-3xl transform -rotate-3 opacity-20" />
                  <div className="relative bg-gradient-to-br from-white to-green-50 rounded-3xl p-8 shadow-2xl border-4 border-green-300">
                    <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 via-white to-green-100 rounded-2xl flex items-center justify-center text-8xl">
                      💻📊🎯
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonial - Colorful */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-yellow-50 via-white to-green-50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold text-sm mb-4 shadow-lg">
                ⭐ Testimonials
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold">
                <span className="bg-gradient-to-r from-yellow-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  OUR CLIENT SAYS
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Card className="p-12 text-center bg-gradient-to-br from-white via-blue-50 to-green-50 border-4 border-yellow-300 shadow-2xl">
                <div className="text-7xl mb-8">
                  <span className="inline-block w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-green-500 to-yellow-500 flex items-center justify-center text-4xl text-white shadow-xl">
                    😊
                  </span>
                </div>
                <p className="text-xl text-slate-800 italic mb-8 leading-relaxed max-w-2xl mx-auto font-medium">
                  "Excellent service and support. The financial advisors are knowledgeable and always available to help. Highly recommend!"
                </p>
                <div className="flex gap-2 justify-center mb-6 text-3xl">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 drop-shadow-lg">⭐</span>
                  ))}
                </div>
                <div className="font-bold text-slate-900 text-xl">
                  MR Raghunandan
                </div>
                <div className="text-sm text-slate-600 mt-2">Happy Investor</div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Blogs - Colorful */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-white via-red-50 to-blue-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="flex items-end justify-between mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-red-400 to-red-500 text-white font-bold text-sm mb-4 shadow-lg">
                  📝 Latest Updates
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold">
                  <span className="bg-gradient-to-r from-red-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    OUR RECENT BLOGS
                  </span>
                </h2>
              </div>
              <Button 
                as={Link} 
                to="/blog" 
                className="hidden md:inline-flex bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-xl"
              >
                View All
              </Button>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {blogs.map((blog, idx) => (
                <motion.div
                  key={idx}
                  variants={slideUpVariants}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to="/blog">
                    <Card className={`overflow-hidden group hover:shadow-2xl transition-all border-4 ${
                      blog.color === 'blue' ? 'border-blue-300 hover:border-blue-500' :
                      blog.color === 'green' ? 'border-green-300 hover:border-green-500' :
                      'border-red-300 hover:border-red-500'
                    } transform hover:scale-105`}>
                      {/* Image */}
                      <div className={`relative h-56 bg-gradient-to-br ${
                        blog.color === 'blue' ? 'from-blue-200 to-blue-300' :
                        blog.color === 'green' ? 'from-green-200 to-green-300' :
                        'from-red-200 to-red-300'
                      } overflow-hidden`}>
                        <div className="absolute inset-0 flex items-center justify-center text-7xl drop-shadow-2xl">
                          📰
                        </div>
                        {/* Date Badge */}
                        <div className="absolute top-4 left-4">
                          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-white font-bold text-center p-4 rounded-xl shadow-xl">
                            <div className="text-3xl leading-none">{blog.date}</div>
                            <div className="text-xs uppercase tracking-wider mt-1">{blog.month}</div>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className={`p-6 space-y-4 bg-gradient-to-br ${
                        blog.color === 'blue' ? 'from-blue-50 to-white' :
                        blog.color === 'green' ? 'from-green-50 to-white' :
                        'from-red-50 to-white'
                      }`}>
                        <h3 className={`font-heading font-bold text-lg ${
                          blog.color === 'blue' ? 'text-blue-900 group-hover:text-blue-600' :
                          blog.color === 'green' ? 'text-green-900 group-hover:text-green-600' :
                          'text-red-900 group-hover:text-red-600'
                        } transition-colors leading-tight`}>
                          {blog.title}
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed font-medium">
                          {blog.desc}
                        </p>
                        <div className="text-xs text-slate-500 italic font-semibold">
                          {blog.author}
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA - Rainbow Gradient */}
        <section className="relative py-24 md:py-32 bg-gradient-to-r from-blue-600 via-green-500 via-yellow-500 via-red-500 to-blue-600 overflow-hidden">
          {/* Ultra Colorful Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-green-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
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
                <h2 className="font-heading text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-2xl">
                  Get In Touch Today!
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
                  Start Your Wealth Journey With India's Most Trusted Financial Partner
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Book FREE Consultation
                </Button>
                <Button 
                  as="a"
                  href="tel:+919328933841"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📱 Call Now: +91 93289 33841
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-white pt-8 border-t-4 border-white/30">
                <a href="mailto:care@urmifinserve.com" className="flex items-center gap-3 hover:text-yellow-300 transition-colors text-lg font-semibold">
                  <span className="text-3xl">✉️</span>
                  <span>care@urmifinserve.com</span>
                </a>
                <div className="hidden sm:block text-white/60 text-3xl">●</div>
                <a href="https://wa.me/919328933841" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-yellow-300 transition-colors text-lg font-semibold">
                  <span className="text-3xl">💬</span>
                  <span>WhatsApp Available 24/7</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
