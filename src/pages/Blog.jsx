import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Card, Button } from "@/components/common";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Investment Tips", "Financial Planning", "Mutual Funds", "Insurance", "Retirement"];

  const blogPosts = [
    {
      id: 1,
      title: "5 TIPS FOR FINANCIAL PLANNING FOR WOMEN",
      excerpt: "Women are known to be multi-taskers. Women are better at switching between tasks and managing multiple responsibilities simultaneously...",
      category: "Financial Planning",
      date: "13",
      month: "DEC",
      year: "2024",
      author: "Admin",
      color: "blue",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "TOP REASONS OF WHY TO INVEST THROUGH SIP",
      excerpt: "Using a structured investment plan like SIP to invest in mutual funds has become increasingly popular among investors for wealth creation...",
      category: "Mutual Funds",
      date: "13",
      month: "DEC",
      year: "2024",
      author: "Admin",
      color: "green",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "GUIDE TO VALUE INVESTING: WHICH STOCKS TO PICK",
      excerpt: "Investors have a wide range of options to choose from when it comes to making investment decisions in the stock market...",
      category: "Investment Tips",
      date: "13",
      month: "DEC",
      year: "2024",
      author: "Admin",
      color: "red",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "6 STOCKS OF EMERGING INDUSTRIES TO INVEST IN 2024",
      excerpt: "Discover top emerging industry stocks with high growth potential for 2024 investments and maximize your portfolio returns...",
      category: "Investment Tips",
      date: "10",
      month: "DEC",
      year: "2024",
      author: "Admin",
      color: "blue",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "RETIREMENT PLANNING: START EARLY, RETIRE WEALTHY",
      excerpt: "Learn the importance of early retirement planning and how systematic investments can help you build a substantial retirement corpus...",
      category: "Retirement",
      date: "08",
      month: "DEC",
      year: "2024",
      author: "Admin",
      color: "green",
      readTime: "5 min read"
    },
    {
      id: 6,
      title: "UNDERSTANDING LIFE INSURANCE: A COMPLETE GUIDE",
      excerpt: "Everything you need to know about life insurance policies, their types, benefits, and how to choose the right coverage for your family...",
      category: "Insurance",
      date: "05",
      month: "DEC",
      year: "2024",
      author: "Admin",
      color: "red",
      readTime: "8 min read"
    },
  ];

  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts[0];

  return (
    <>
      <Helmet>
        <title>Blog - Financial Tips & Investment Insights | Urmi Financial Services</title>
        <meta name="description" content="Read expert articles on investment strategies, financial planning, mutual funds, insurance, and wealth management from Urmi Financial Services." />
      </Helmet>

      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-green-100 to-white">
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
                📝 Latest Insights
              </div>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                  Our Blog
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Expert financial tips, investment strategies, and wealth management insights
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="relative py-12 md:py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold text-sm mb-6 shadow-lg">
                ⭐ Featured Post
              </div>
              
              <Link to={`/blog/${featuredPost.id}`}>
                <Card className="overflow-hidden group hover:shadow-2xl transition-all border-4 border-yellow-300">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Image */}
                    <div className="relative h-80 lg:h-auto bg-gradient-to-br from-yellow-200 to-yellow-300 overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center text-9xl drop-shadow-2xl">
                        📰
                      </div>
                      {/* Date Badge */}
                      <div className="absolute top-6 left-6">
                        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white font-bold text-center p-4 rounded-xl shadow-xl">
                          <div className="text-4xl leading-none">{featuredPost.date}</div>
                          <div className="text-xs uppercase tracking-wider mt-1">{featuredPost.month}</div>
                          <div className="text-xs">{featuredPost.year}</div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 md:p-12 bg-gradient-to-br from-yellow-50 to-white flex flex-col justify-center">
                      <div className="inline-block px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 font-semibold text-xs mb-4 w-fit">
                        {featuredPost.category}
                      </div>
                      <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 group-hover:text-yellow-600 transition-colors mb-4 leading-tight">
                        {featuredPost.title}
                      </h2>
                      <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <span>By {featuredPost.author}</span>
                        <span>⏱️ {featuredPost.readTime}</span>
                      </div>
                      <Button className="mt-6 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white hover:from-yellow-600 hover:to-yellow-700 w-fit">
                        Read Full Article →
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="relative py-8 bg-gradient-to-r from-slate-50 to-blue-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg"
                      : "bg-white text-slate-700 hover:bg-slate-100 shadow-md"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="relative py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  variants={slideUpVariants}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to={`/blog/${post.id}`}>
                    <Card className={`overflow-hidden group hover:shadow-2xl transition-all border-4 h-full flex flex-col ${
                      post.color === 'blue' ? 'border-blue-300 hover:border-blue-500' :
                      post.color === 'green' ? 'border-green-300 hover:border-green-500' :
                      'border-red-300 hover:border-red-500'
                    } transform hover:scale-105`}>
                      {/* Image */}
                      <div className={`relative h-56 bg-gradient-to-br ${
                        post.color === 'blue' ? 'from-blue-200 to-blue-300' :
                        post.color === 'green' ? 'from-green-200 to-green-300' :
                        'from-red-200 to-red-300'
                      } overflow-hidden`}>
                        <div className="absolute inset-0 flex items-center justify-center text-7xl drop-shadow-2xl group-hover:scale-110 transition-transform">
                          📝
                        </div>
                        {/* Date Badge */}
                        <div className="absolute top-4 left-4">
                          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white font-bold text-center p-3 rounded-xl shadow-xl">
                            <div className="text-3xl leading-none">{post.date}</div>
                            <div className="text-xs uppercase tracking-wider mt-1">{post.month}</div>
                          </div>
                        </div>
                        {/* Category Badge */}
                        <div className="absolute top-4 right-4">
                          <div className={`px-3 py-1 rounded-full font-semibold text-xs shadow-lg ${
                            post.color === 'blue' ? 'bg-blue-500 text-white' :
                            post.color === 'green' ? 'bg-green-500 text-white' :
                            'bg-red-500 text-white'
                          }`}>
                            {post.category}
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className={`p-6 space-y-4 flex-1 flex flex-col bg-gradient-to-br ${
                        post.color === 'blue' ? 'from-blue-50 to-white' :
                        post.color === 'green' ? 'from-green-50 to-white' :
                        'from-red-50 to-white'
                      }`}>
                        <h3 className={`font-heading font-bold text-xl ${
                          post.color === 'blue' ? 'text-blue-900 group-hover:text-blue-600' :
                          post.color === 'green' ? 'text-green-900 group-hover:text-green-600' :
                          'text-red-900 group-hover:text-red-600'
                        } transition-colors leading-tight line-clamp-2`}>
                          {post.title}
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed font-medium line-clamp-3 flex-1">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-200">
                          <span>By {post.author}</span>
                          <span>⏱️ {post.readTime}</span>
                        </div>

                        <Button 
                          className={`w-full ${
                            post.color === 'blue' ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' :
                            post.color === 'green' ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' :
                            'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700'
                          } text-white shadow-lg`}
                          size="sm"
                        >
                          Read More →
                        </Button>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* Load More Button */}
            <motion.div 
              className="text-center mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Button 
                className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 text-white hover:from-blue-700 hover:via-green-700 hover:to-blue-700 shadow-xl"
                size="lg"
              >
                Load More Articles 📚
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-600 via-green-500 to-blue-600">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              className="text-center space-y-8 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-6xl animate-bounce">📧</div>
              <h2 className="font-heading text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-2xl">
                Never Miss an Update!
              </h2>
              <p className="text-xl md:text-2xl text-white/95 leading-relaxed">
                Subscribe to our newsletter and get the latest financial insights delivered to your inbox
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white focus:ring-4 focus:ring-white/30 transition-all text-lg"
                />
                <Button className="bg-white text-blue-600 hover:bg-yellow-100 shadow-2xl hover:scale-105 transition-transform text-lg px-8 py-4 font-bold whitespace-nowrap">
                  Subscribe Now 🚀
                </Button>
              </div>

              <p className="text-sm text-white/80">
                Join 10,000+ subscribers getting weekly financial tips
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="relative py-16 bg-gradient-to-r from-slate-50 to-green-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-500/10 via-green-500/10 to-blue-500/10 rounded-3xl p-8 md:p-12 border-2 border-blue-200">
              <div className="text-center space-y-4">
                <h3 className="font-heading text-3xl md:text-4xl font-bold">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Have Questions? Let's Talk!
                  </span>
                </h3>
                <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                  Our financial experts are here to help you make informed investment decisions
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button 
                    as={Link}
                    to="/contact"
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg"
                    size="lg"
                  >
                    📞 Contact Us
                  </Button>
                  <Button 
                    as={Link}
                    to="/tools"
                    className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
                    size="lg"
                  >
                    🧮 Financial Calculators
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;
