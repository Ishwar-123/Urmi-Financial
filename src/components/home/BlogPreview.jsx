import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, SectionHeading } from "@/components/common";
// import { getFeaturedBlogs } from "@/utils/constants";
import { formatDate } from "@/utils/helpers";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const BlogPreview = () => {
  const featuredBlogs = [
    {
      slug: "5-tips-for-financial-planning-for-women",
      title: "5 Essential Tips for Financial Planning for Women",
      category: "Women's Finance",
      date: "2024-11-20",
      excerpt:
        "Women are natural multi-taskers. Discover essential financial planning strategies designed specifically for women to build wealth.",
      readTime: 5,
    },
    {
      slug: "why-sip-is-powerful-investment-strategy",
      title: "Why SIP is a Powerful Investment Strategy",
      category: "Investment Tips",
      date: "2024-11-18",
      excerpt:
        "Learn how Systematic Investment Plans (SIP) can transform your investment approach and help you build wealth through disciplined investing.",
      readTime: 6,
    },
    {
      slug: "investment-options-available-for-investors",
      title: "Comprehensive Guide to Investment Options",
      category: "Market Insights",
      date: "2024-11-15",
      excerpt:
        "Investors have a wide range of options to choose from when it comes to making investments. Learn about each option.",
      readTime: 8,
    },
  ];

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          <motion.div
            className="flex items-center justify-between"
            variants={slideUpVariants}
          >
            <SectionHeading
              eyebrow="Financial Insights"
              title="Latest from Our Blog"
              subtitle="Expert tips, market insights, and financial planning guides"
            />
            <Link
              to="/blog"
              className="hidden md:inline-flex items-center gap-2 text-primaryTeal hover:text-accentGold font-semibold transition-colors"
            >
              View All
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainerVariants}
          >
            {featuredBlogs.map((blog, idx) => (
              <motion.div
                key={blog.slug}
                variants={slideUpVariants}
                transition={{ delay: idx * 0.1 }}
              >
                <Link to={`/blog/${blog.slug}`}>
                  <Card className="h-full p-6 flex flex-col gap-4" hover gradient>
                    {/* Category Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-3 py-1 rounded-full bg-primaryTeal/20 text-primaryTeal">
                        {blog.category}
                      </span>
                      <span className="text-xs text-white/50">{blog.readTime} min read</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-lg font-semibold text-white group-hover:text-accentGold transition-colors">
                      {blog.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-white/70 flex-grow leading-relaxed">
                      {blog.excerpt}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-xs text-white/50">
                        {formatDate(blog.date, "short")}
                      </span>
                      <span className="text-xs text-primaryTeal font-medium">
                        Read →
                      </span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Mobile View All Link */}
          <motion.div className="md:hidden text-center" variants={slideUpVariants}>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primaryTeal hover:text-accentGold font-semibold transition-colors"
            >
              View All Articles
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogPreview;
