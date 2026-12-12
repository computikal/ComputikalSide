import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User, CheckCircle2, ArrowRight, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { blogs } from '@/data/blogs';

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export function generateMetadata({ params }) {
  const blog = blogs.find((b) => b.slug === params.slug);
  if (!blog) {
    return {
      title: 'Article Not Found | Computikal',
    };
  }
  return {
    title: `${blog.title} | Computikal Blog`,
    description: blog.excerpt,
  };
}

export default function BlogDetailPage({ params }) {
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = blogs.filter((b) => b.slug !== blog.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-hidden">
      <Navbar />

      {/* Article Header */}
      <section className="pt-32 pb-10 md:pt-36 md:pb-12 bg-slate-50 bg-grid-pattern border-b border-slate-200/80">
        <div className="section-container max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-brand-blue border border-blue-200 text-xs font-semibold">
              {blog.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              {blog.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Clock className="w-3.5 h-3.5" />
              {blog.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <User className="w-3.5 h-3.5" />
              {blog.author}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            {blog.title}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            {blog.excerpt}
          </p>

          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-6">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-mono"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 md:py-14 bg-white border-b border-slate-200/80">
        <div className="section-container max-w-4xl space-y-8">
          {blog.content.map((section, idx) => (
            <section key={idx} className="space-y-3.5">
              {section.heading && (
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {section.heading}
                </h2>
              )}

              {section.paragraphs?.map((para, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1 pl-1">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Article CTA */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                Want to Build Something Similar?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Talk to Computikal about your website, web application, Android, or iOS project.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white bg-brand-blue hover:bg-brand-blue-dark transition-all active:scale-95 flex-shrink-0 group"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="py-12 md:py-14 bg-slate-50">
          <div className="section-container">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                More from Computikal Blog
              </h2>
              <Link
                href="/blog"
                className="text-xs sm:text-sm font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBlogs.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group p-5 rounded-2xl bg-white border border-slate-200 card-animated flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-brand-blue border border-blue-200/80 text-[11px] font-semibold mb-3">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-blue transition-colors leading-snug mb-2">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-100 text-xs text-slate-500">
                    <span>{item.date}</span>
                    <span className="font-semibold text-brand-blue inline-flex items-center gap-1">
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
