'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, BookOpen, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { blogs } from '@/data/blogs';

export default function BlogSection() {
  const featuredBlogs = blogs.slice(0, 3);

  return (
    <section id="blog" className="relative py-14 md:py-16 bg-slate-50 border-b border-slate-200/80 overflow-hidden">
      <div className="section-container relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-brand-blue mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Computikal Blog</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              Latest Insights &amp; <span className="text-brand-blue">Engineering Guides</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Practical articles on custom web development, scalable web applications, Android &amp; iOS architecture, and project-based delivery.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-brand-blue hover:bg-brand-blue-dark shadow-sm transition-all duration-200 group active:scale-95 self-start md:self-auto flex-shrink-0"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredBlogs.map((blog, idx) => (
            <motion.article
              key={blog.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <Link
                href="/blog"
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
                      <span>Read on Blog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
