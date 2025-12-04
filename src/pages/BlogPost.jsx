import React from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { getBlogBySlug, blogData } from "@/data/blogData";
import { formatDate, getReadingTime } from "@/utils/helpers";
import { Button } from "@/components/common";
import { slideUpVariants, staggerContainerVariants } from "@/utils/animations";

const BlogPost = () => {
  const { slug } = useParams();
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Blog Post Not Found</h1>
          <Link to="/blog" className="text-primaryTeal hover:text-accentGold">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedBlogs = blogData
    .filter((b) => b.category === blog.category && b.id !== blog.id)
    .slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{blog.title} | Urmi Financial Services</title>
        <meta name="description" content={blog.excerpt} />
        <meta name="author" content={blog.author} />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={blog.excerpt} />
        <link rel="canonical" href={`https://www.urmifinserve.com/blog/${blog.slug}`} />
      </Helmet>

      <div className="space-y-0">
        {/* Article Header */}
        <section className="relative pt-32 pb-12 md:pb-20 border-b border-white/10">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="space-y-6"
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Breadcrumb */}
              <motion.div
                className="flex items-center gap-2 text-sm text-white/60"
                variants={slideUpVariants}
              >
                <Link to="/blog" className="hover:text-accentGold transition-colors">
                  Blog
                </Link>
                <span>/</span>
                <span className="text-primaryTeal">{blog.category}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                className="font-heading text-4xl md:text-5xl font-bold leading-tight"
                variants={slideUpVariants}
                transition={{ delay: 0.1 }}
              >
                {blog.title}
              </motion.h1>

              {/* Meta */}
              <motion.div
                className="flex flex-wrap gap-4 items-center text-sm text-white/60"
                variants={slideUpVariants}
                transition={{ delay: 0.2 }}
              >
                <span>{blog.author}</span>
                <span>•</span>
                <span>{formatDate(blog.date)}</span>
                <span>•</span>
                <span>{blog.readTime} min read</span>
                <span className="ml-auto px-3 py-1 rounded-full bg-primaryTeal/20 text-primaryTeal text-xs font-medium">
                  {blog.category}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Article Content */}
        <section className="relative py-12 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="prose prose-invert max-w-none space-y-6"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div
                className="text-white/80 leading-relaxed whitespace-pre-wrap"
                variants={slideUpVariants}
              >
                {blog.content}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedBlogs.length > 0 && (
          <section className="relative py-20 md:py-28 bg-white/5">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                className="space-y-12"
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.h2
                  className="font-heading text-3xl font-bold"
                  variants={slideUpVariants}
                >
                  Related Articles
                </motion.h2>

                <motion.div
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                  variants={staggerContainerVariants}
                >
                  {relatedBlogs.map((relatedBlog, idx) => (
                    <motion.div
                      key={relatedBlog.id}
                      variants={slideUpVariants}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Link to={`/blog/${relatedBlog.slug}`}>
                        <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-accentGold transition-colors p-6 space-y-4 h-full flex flex-col">
                          <span className="text-xs px-2 py-1 rounded-full bg-primaryTeal/20 text-primaryTeal w-fit">
                            {relatedBlog.category}
                          </span>
                          <h3 className="font-heading font-semibold line-clamp-2 hover:text-accentGold transition-colors">
                            {relatedBlog.title}
                          </h3>
                          <p className="text-sm text-white/60 flex-grow line-clamp-2">
                            {relatedBlog.excerpt}
                          </p>
                          <span className="text-xs text-white/50">
                            {relatedBlog.readTime} min read
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="relative py-20 md:py-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primaryTeal/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accentGold/20 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-12 md:p-16 text-center space-y-8"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div className="space-y-4" variants={slideUpVariants}>
                <h2 className="font-heading text-3xl md:text-4xl font-bold">
                  Need Expert Financial Guidance?
                </h2>
                <p className="text-lg text-white/70 max-w-2xl mx-auto">
                  Apply these insights to your financial situation with personalized advice from our expert advisors.
                </p>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                variants={slideUpVariants}
                transition={{ delay: 0.2 }}
              >
                <Button as={Link} to="/contact" variant="primary" size="lg">
                  Get Personalized Advice
                </Button>
                <Button as={Link} to="/blog" variant="secondary" size="lg">
                  Read More Articles
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogPost;
