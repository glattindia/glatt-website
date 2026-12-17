import { useState } from 'react';
import IntroOverlay from '../components/IntroOverlay';
import Navbar from '../components/Navbar';
import Landing from '../components/Landing';
import Hero from '../components/Hero';
import Products from '../components/Products';
import WhereToBuy from '../components/WhereToBuy';
import QuoteForm from '../components/QuoteForm';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { useSectionScroll } from '../hooks/useSectionScroll';

const INTRO_SEEN_KEY = 'glatt-intro-seen';

export default function Home() {
  // Show the intro only once per browser session.
  const [showIntro, setShowIntro] = useState(
    () => sessionStorage.getItem(INTRO_SEEN_KEY) !== 'true'
  );

  // Controlled glide between full-height sections (disabled while the intro
  // overlay is on screen).
  useSectionScroll(!showIntro);

  function finishIntro() {
    sessionStorage.setItem(INTRO_SEEN_KEY, 'true');
    setShowIntro(false);
  }

  return (
    <div className="min-h-screen bg-white font-sans text-stone-800">
      {showIntro && <IntroOverlay onFinish={finishIntro} />}
      <Navbar />
      <main>
        <Landing />
        <Hero />
        <Products />
        <WhereToBuy />
        <Contact />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}
