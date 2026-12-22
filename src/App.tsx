import {Navbar} from './components/Navbar';
import {ScrollProgressBar} from './components/ScrollReveal';
import {PageLoadCurtain, SmoothScrollProvider} from './components/MotionPrimitives';
import {HeroSection} from './sections/HeroSection';
import {ServicesSection} from './sections/ServicesSection';
import {PortfolioSection} from './sections/PortfolioSection';
import {AboutSection} from './sections/AboutSection';
import {ToolsSection} from './sections/ToolsSection';
import {TestimonialsSection} from './sections/TestimonialsSection';
import {ContactSection} from './sections/ContactSection';

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#f9f7f3] text-[#202020] flex flex-col overflow-x-clip">
        {/* Brief cream curtain fading into hero glow rise */}
        <PageLoadCurtain />

        {/* Thin orange scroll-progress line */}
        <ScrollProgressBar />

        {/* Transparent-to-blurred cream header with profile photo icon */}
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <ServicesSection />
          <PortfolioSection />
          <AboutSection />
          <ToolsSection />
          <TestimonialsSection />
        </main>

        <ContactSection />
      </div>
    </SmoothScrollProvider>
  );
}
