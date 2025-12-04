import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button, SectionHeading } from "@/components/common";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const About = () => {
  const values = [
    {
      icon: "🎯",
      title: "Our Mission",
      desc: "Our mission is to be the bridge to financial success for every Indian. We aim to provide guidance, planning, and execution of financial services, ensuring individuals across the nation can achieve their financial goals.",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: "👁️",
      title: "Our Vision",
      desc: "Our vision is to witness a financially literate and secure India where every individual's financial dreams are realized. We strive to empower our clients through personalized services, fostering financial well-being.",
      gradient: "from-green-500 to-green-600"
    }
  ];

  const whyChoose = [
    {
      icon: "✅",
      title: "Expert Guidance",
      desc: "Our team of certified financial advisors brings years of expertise and deep market knowledge to help you make informed decisions."
    },
    {
      icon: "🤝",
      title: "Personalized Service",
      desc: "We understand that every client is unique. Our tailored solutions are designed to meet your specific financial goals and risk appetite."
    },
    {
      icon: "🛡️",
      title: "Trusted & Transparent",
      desc: "As an AMFI registered distributor, we maintain the highest standards of transparency and ethical practices in all our dealings."
    },
    {
      icon: "📊",
      title: "Comprehensive Solutions",
      desc: "From mutual funds to insurance, retirement planning to wealth management - we offer end-to-end financial services under one roof."
    },
    {
      icon: "💯",
      title: "Client-Centric Approach",
      desc: "Your financial success is our success. We work tirelessly to ensure you achieve your investment objectives and secure your future."
    },
    {
      icon: "🎓",
      title: "Continuous Support",
      desc: "Our relationship doesn't end after investment. We provide ongoing support, portfolio reviews, and guidance throughout your financial journey."
    }
  ];

  const team = [
    {
      name: "Founder & CEO",
      role: "Financial Expert",
      experience: "15+ Years Experience",
      color: "blue"
    },
    {
      name: "Investment Advisor",
      role: "Mutual Fund Specialist",
      experience: "10+ Years Experience",
      color: "green"
    },
    {
      name: "Insurance Consultant",
      role: "Life & Health Insurance",
      experience: "12+ Years Experience",
      color: "red"
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Urmi Financial Services - Your Trusted Financial Partner</title>
        <meta name="description" content="Learn about Urmi Financial Services, an AMFI registered mutual fund distributor with 15+ years of experience in helping Indians achieve financial success." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-green-100 to-white">
          {/* Animated Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                🌸 ABOUT COMPANY
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  About Us
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Your Trusted Partner in Financial Success
              </p>
            </motion.div>
          </div>
        </section>

        {/* Who We Are Section */}
        <section className="relative py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-green-400 rounded-3xl transform rotate-3 opacity-20" />
                  <div className="absolute inset-0 bg-gradient-to-tl from-green-400 to-blue-400 rounded-3xl transform -rotate-3 opacity-20" />
                  <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-3xl p-6 shadow-2xl border-4 border-blue-300">
                    <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 via-green-100 to-white rounded-2xl flex items-center justify-center">
                      {/* Team image placeholder */}
                      <div className="text-8xl">👨‍💼👩‍💼</div>
                    </div>
                  </div>
                  
                  {/* Small floating card */}
                  <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-2xl transform hover:scale-105 transition-all">
                    <div className="text-4xl font-bold">15+</div>
                    <div className="text-sm font-semibold">Years Experience</div>
                  </div>
                </div>
              </motion.div>

              {/* Right Content */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div>
                  <div className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm mb-4">
                    ABOUT COMPANY
                  </div>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                      WHO WE ARE
                    </span>
                  </h2>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-2xl border-l-4 border-blue-500">
                  <p className="text-slate-700 leading-relaxed font-medium">
                    At the heart of our incredible journey is our remarkable founder, Urmi Financial Services. Born with a vision in 2000 in the financial world, He/she possesses a passion, determination, and dedication to improving lives through financial literacy and support that inspires our team every day.
                  </p>
                </div>

                <p className="text-slate-600 leading-relaxed">
                  Urmi Financial Services is not just a company; it's a story of resilience and commitment. Our founder's life's work is a testament to the difference one person can make, touching the lives of countless individuals. With 15 years of experience in the financial industry, Urmi Financial Services has a deep understanding of the intricate paths that drive financial success.
                </p>

                <p className="text-slate-600 leading-relaxed">
                  Our founder's journey is a source of motivation for everyone on our team, reminding us that with dedication and expertise, we can achieve remarkable results in the financial world.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision - Colorful Cards */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {values.map((value, idx) => (
                <motion.div
                  key={idx}
                  variants={slideUpVariants}
                  transition={{ delay: idx * 0.2 }}
                >
                  <Card className={`h-full p-8 bg-gradient-to-br ${value.gradient} text-white shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 border-4 border-white/20`}>
                    <div className="text-6xl mb-6 drop-shadow-lg">{value.icon}</div>
                    <h3 className="font-heading text-2xl font-bold mb-4">{value.title}</h3>
                    <p className="text-white/95 leading-relaxed text-lg">
                      {value.desc}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="relative py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-bold text-sm mb-4 shadow-lg">
                ⭐ Why Choose Us
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                  Why Choose Urmi Financial Services
                </span>
              </h2>
              <p className="text-slate-600 max-w-3xl mx-auto text-lg">
                We stand out from the rest with our commitment to excellence and client satisfaction
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {whyChoose.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={slideUpVariants}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className={`p-6 h-full border-2 ${
                    idx % 3 === 0 ? 'border-blue-300 hover:border-blue-500 bg-gradient-to-br from-blue-50 to-white' :
                    idx % 3 === 1 ? 'border-green-300 hover:border-green-500 bg-gradient-to-br from-green-50 to-white' :
                    'border-red-300 hover:border-red-500 bg-gradient-to-br from-red-50 to-white'
                  } hover:shadow-xl transition-all transform hover:scale-105`}>
                    <div className="text-5xl mb-4">{item.icon}</div>
                    <h3 className="font-heading font-bold text-lg mb-3 text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Team */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-green-50 to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white font-bold text-sm mb-4 shadow-lg">
                👥 Our Team
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Meet Our Expert Team
                </span>
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                Dedicated professionals committed to your financial success
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {team.map((member, idx) => (
                <motion.div
                  key={idx}
                  variants={slideUpVariants}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className={`text-center overflow-hidden group hover:shadow-2xl transition-all transform hover:scale-105 border-4 ${
                    member.color === 'blue' ? 'border-blue-300' :
                    member.color === 'green' ? 'border-green-300' :
                    'border-red-300'
                  }`}>
                    {/* Profile Image */}
                    <div className={`h-64 bg-gradient-to-br ${
                      member.color === 'blue' ? 'from-blue-200 to-blue-300' :
                      member.color === 'green' ? 'from-green-200 to-green-300' :
                      'from-red-200 to-red-300'
                    } flex items-center justify-center text-8xl group-hover:scale-110 transition-transform`}>
                      👤
                    </div>
                    
                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <h3 className="font-heading font-bold text-xl text-slate-900">
                        {member.name}
                      </h3>
                      <p className={`font-semibold ${
                        member.color === 'blue' ? 'text-blue-600' :
                        member.color === 'green' ? 'text-green-600' :
                        'text-red-600'
                      }`}>
                        {member.role}
                      </p>
                      <p className="text-sm text-slate-600">
                        {member.experience}
                      </p>
                    </div>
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
                <div className="text-6xl animate-bounce">🎯</div>
                <h2 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-2xl">
                  Ready to Start Your Financial Journey?
                </h2>
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed">
                  Let's work together to achieve your financial goals
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  as={Link} 
                  to="/contact" 
                  className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  📞 Schedule Consultation
                </Button>
                <Button 
                  as={Link}
                  to="/services"
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-2xl hover:scale-110 transition-transform text-xl px-12 py-6 font-bold"
                >
                  🚀 Explore Services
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

export default About;
