import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogListClient from '@/components/BlogListClient';
import { blogs } from '@/data/blogs';

export const metadata = {
  title: 'Blog | Computikal - Web & App Development Agency',
  description:
    'Read articles from Computikal on custom web development, web applications, Android & iOS engineering, performance, and project-based software delivery.',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-hidden">
      <Navbar />
      <BlogListClient blogs={blogs} />
      <Footer />
    </main>
  );
}
