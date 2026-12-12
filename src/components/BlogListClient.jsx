'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Calendar, Clock, ArrowRight, BookOpen, Tag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BlogListClient({ blogs }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(blogs.map((blog) => blog.category)));
    return ['All', ...unique];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return blogs.filter((blog) => {
      const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query) ||
        (blog.tags && blog.tags.some((t) => t.toLowerCase().includes(query)))
      );
    });
  }, [blogs, selectedCategory, searchQuery]);

  const showFeaturedBanner = selectedCategory === 'All' && !searchQuery.trim();
  const featuredBlog = showFeaturedBanner ? blogs.find((b) => b.featured) || blogs[0] : null;
  const gridBlogs = featuredBlog
    ? filteredBlogs.filter((b) => b.slug !== featuredBlog.slug)
    : filteredBlogs;

  return (
    <>
      {/* Hero Header */}
      <section className="relative pt-32 pb-12 md:pt-36 md:pb-14 bg-slate-50 bg-grid-pattern border-b border-slate-200/80 overflow-hidden">
        <div className="section-container relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-mono font-semibold text-brand-blue mb-4"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Computikal Engineering Blog</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Insights on <span className="text-brand-blue">Web, Apps</span> &amp; Product Engineering
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8"
          >
            Practical guides on custom web development, scalable web applications, Android &amp; iOS architecture, and project-based software delivery.
          </motion.p>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="max-w-md mx-auto relative"
          >
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, or tags..."
              aria-label="Search articles"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 shadow-xs focus:outline-none focus:border-brand-blue transition-colors"
            />
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="section-container">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 border border-slate-200/80'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Featured Post */}
          {featuredBlog && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-10"
            >
              <Link
                href={`/blog/${featuredBlog.slug}`}
                className="group block rounded-2xl bg-slate-900 text-white p-6 sm:p-8 lg:p-10 border border-slate-800 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue text-white text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Featured
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold">
                    {featuredBlog.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {featuredBlog.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredBlog.readTime}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white group-hover:text-brand-yellow transition-colors mb-3">
                  {featuredBlog.title}
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mb-6">
                  {featuredBlog.excerpt}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
                    {featuredBlog.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 text-xs font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-yellow group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Blog Cards Grid */}
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-base font-bold text-slate-900 mb-2">No matching articles found</p>
              <p className="text-sm text-slate-600 mb-5">
                Try adjusting your search keywords or selecting another category.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-brand-blue hover:bg-brand-blue-dark transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridBlogs.map((blog, idx) => (
                <motion.article
                  key={blog.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="group h-full flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200 card-animated"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span className="px-3 py-1 rounded-full bg-blue-50 text-brand-blue border border-blue-200/80 text-xs font-semibold">
                          {blog.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          {blog.readTime}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-blue transition-colors leading-snug mb-2.5">
                        {blog.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {blog.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Tag className="w-3 h-3 text-slate-400 mr-0.5" />
                          {blog.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <Calendar className="w-3.5 h-3.5" />
                          {blog.date}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-brand-blue group-hover:translate-x-1 transition-transform">
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-1">
                Planning a Website, Web App, or Mobile App?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Share your requirements with Computikal and get a clear, project-based development roadmap.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white bg-brand-blue hover:bg-brand-blue-dark shadow-sm transition-all active:scale-95 flex-shrink-0 group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
