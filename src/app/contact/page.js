import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact | Computikal - Web & App Development Agency',
  description:
    'Get in touch with Computikal to discuss your website, web application, Android, or iOS project requirements and get a custom quote.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-hidden">
      <Navbar />
      <div className="pt-20">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
