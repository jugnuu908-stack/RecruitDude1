import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import {
  Introduction,
  Services,
  NeedToHire,
  HowWeWork,
  WhyRecruitDude,
} from './components/Sections';
import {
  Talent,
  Opportunities,
  CTASection,
  About,
  Contact,
  Footer,
} from './components/MoreSections';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';

export type Page = 'home' | 'privacy' | 'terms';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  const goHome = () => {
    setPage('home');
    window.scrollTo(0, 0);
  };

  if (page === 'privacy') {
    return <PrivacyPolicy onBack={goHome} />;
  }

  if (page === 'terms') {
    return <TermsConditions onBack={goHome} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Introduction />
      <Services />
      <NeedToHire />
      <HowWeWork />
      <WhyRecruitDude />
      <Talent />
      <Opportunities />
      <CTASection />
      <About />
      <Contact />
      <Footer
        onPrivacy={() => { setPage('privacy'); window.scrollTo(0, 0); }}
        onTerms={() => { setPage('terms'); window.scrollTo(0, 0); }}
      />
    </div>
  );
}
