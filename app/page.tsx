import Header from '@/components/Header';
import Hero from '@/components/Hero';
import UseCaseGrid from '@/components/UseCaseGrid';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <UseCaseGrid />
      </main>
      <Footer />
    </div>
  );
}