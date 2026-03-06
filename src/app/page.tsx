import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { About } from '@/components/About';
import { Process } from '@/components/Process';
import { Contact } from '@/components/Contact';
import { ERPFeatures } from '@/components/ERPFeatures';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <ERPFeatures />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
