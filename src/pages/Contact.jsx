import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    service: "",
    message: ""
  });

  const [captcha, setCaptcha] = useState("0bf4b3");

  const services = [
    "Mutual Funds",
    "Alternate Investment",
    "Model Portfolio",
    "Equity (NSE & BSE)",
    "Demat Account",
    "Life Insurance",
    "Fixed Deposit",
    "Will Making",
    "NPS",
    "P2P Lending",
    "Loan Against Securities",
    "Other"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const refreshCaptcha = () => {
    const chars = "0123456789abcdef";
    let newCaptcha = "";
    for (let i = 0; i < 6; i++) {
      newCaptcha += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptcha(newCaptcha);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Urmi Financial Services - Get In Touch</title>
        <meta name="description" content="Contact Urmi Financial Services for expert financial advice. Visit our offices in Surat and Bharuch or reach us via phone, email, or WhatsApp." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-green-100 to-white">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold text-sm mb-4 shadow-lg">
                🌸 Get In Touch
              </div>
              <h1 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
                  Contact Us
                </span>
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="relative py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left - Contact Info */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div>
                  <h2 className="font-heading text-4xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                      GET IN TOUCH
                    </span>
                  </h2>
                  <p className="text-slate-600 text-lg">
                    We'd love to hear from you. Our team is here to help with all your financial needs.
                  </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">
                  {/* Phone */}
                  <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-300 hover:shadow-xl transition-all transform hover:scale-105">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-3xl shadow-lg flex-shrink-0">
                        📞
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 mb-2">Call Us</h3>
                        <a href="tel:+919328933841" className="text-blue-600 hover:text-blue-700 font-semibold text-xl">
                          +919328933841
                        </a>
                      </div>
                    </div>
                  </Card>

                  {/* Email */}
                  <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-300 hover:shadow-xl transition-all transform hover:scale-105">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-3xl shadow-lg flex-shrink-0">
                        ✉️
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 mb-2">Mail Us</h3>
                        <a href="mailto:care@urmifinserve.com" className="text-green-600 hover:text-green-700 font-semibold break-all">
                          care@urmifinserve.com
                        </a>
                      </div>
                    </div>
                  </Card>

                  {/* Address - Surat */}
                  <Card className="p-6 bg-gradient-to-br from-red-50 to-white border-2 border-red-300 hover:shadow-xl transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-3xl shadow-lg flex-shrink-0">
                        📍
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 mb-2">Surat Office</h3>
                        <p className="text-slate-600 leading-relaxed">
                          806, Eight Floor, Homeland City, Opp JH Ambani School, Udhna Magdalla Road, Vesu, Surat 395007
                        </p>
                      </div>
                    </div>
                  </Card>

                  {/* Address - Bharuch */}
                  <Card className="p-6 bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-300 hover:shadow-xl transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center text-3xl shadow-lg flex-shrink-0">
                        📍
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 mb-2">Bharuch Office</h3>
                        <p className="text-slate-600 leading-relaxed">
                          24-25 First Floor, Amardeep Complex, Faishruti Nagar, Station Road
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Map */}
                <Card className="overflow-hidden border-4 border-blue-300 shadow-2xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.6227!2d72.8175!3d21.1657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f2c!2sHomeland%20City!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    className="w-full"
                    title="Urmi Financial Services Location"
                  />
                </Card>
              </motion.div>

              {/* Right - Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card className="p-8 bg-gradient-to-br from-slate-50 to-white border-4 border-green-300 shadow-2xl">
                  <h3 className="font-heading text-3xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                      Send Us a Message
                    </span>
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                      />
                    </div>

                    {/* Mobile */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Mobile *
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                        placeholder="Enter your mobile number"
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email address"
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Services *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none bg-white"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Tell us how we can help you..."
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none resize-none"
                      />
                    </div>

                    {/* Captcha */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Enter Captcha *
                      </label>
                      <div className="flex gap-3">
                        <div className="flex-1 flex items-center gap-3">
                          <div className="bg-gradient-to-r from-red-100 to-red-200 px-6 py-3 rounded-xl font-mono font-bold text-xl text-red-700 border-2 border-red-300 select-none tracking-widest">
                            {captcha}
                          </div>
                          <button
                            type="button"
                            onClick={refreshCaptcha}
                            className="px-4 py-3 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-xl hover:from-slate-700 hover:to-slate-800 transition-all font-semibold shadow-lg"
                          >
                            🔄 Refresh
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        name="captcha"
                        required
                        placeholder="Enter the code above"
                        className="w-full mt-3 px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-500 via-blue-500 to-green-500 text-white hover:from-green-600 hover:via-blue-600 hover:to-green-600 shadow-2xl text-lg py-4 font-bold"
                    >
                      Submit Message 🚀
                    </Button>
                  </form>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quick Contact CTA */}
        <section className="relative py-20 bg-gradient-to-r from-blue-600 via-green-500 to-blue-600">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              className="text-center space-y-8 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-2xl">
                Need Immediate Assistance?
              </h2>
              <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto">
                Our financial experts are available to answer your queries
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a
                  href="tel:+919328933841"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-yellow-100 shadow-2xl hover:scale-105 transition-all"
                >
                  <span className="text-2xl">📞</span>
                  Call: +91 93289 33841
                </a>
                <a
                  href="https://wa.me/919328933841"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-green-500 text-white rounded-xl font-bold text-lg hover:bg-green-600 shadow-2xl hover:scale-105 transition-all"
                >
                  <span className="text-2xl">💬</span>
                  WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
