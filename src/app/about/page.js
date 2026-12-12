import Navbar from '@/components/Navbar';
import About from '@/components/About';
import WhyComputikal from '@/components/WhyComputikal';
import Process from '@/components/Process';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About | Computikal - Web & App Development Agency',
  description:
    'Learn about Computikal, our project-based software engineering approach, development process, and why businesses trust us.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-hidden">
      <Navbar />
      <div className="pt-20">
        <About />
        <WhyComputikal />
        <Process />
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
