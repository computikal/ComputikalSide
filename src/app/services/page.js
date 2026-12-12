import Navbar from '@/components/Navbar';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Services | Computikal - Web & App Development Agency',
  description:
    'Explore Computikal services including custom website development, scalable web applications, Android apps, and iOS app engineering.',
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-hidden">
      <Navbar />
      <div className="pt-20">
        <Services />
        <Pricing />
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
