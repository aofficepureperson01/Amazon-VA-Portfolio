import React, {useEffect, useMemo, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown} from 'lucide-react';
import {
  PORTFOLIO_SLOTS,
  TUMBLER_LISTING,
  type GallerySlot,
  type PortfolioCategory,
} from '../data/portfolioContent';
import {MEDIA_ASSETS} from '../data/siteConfig';
import {LightboxModal} from '../components/LightboxModal';
import {MediaPlayer} from '../components/MediaPlayer';
import {Reveal} from '../components/ScrollReveal';
import {
  MagneticButton,
  MaskHeading,
  WipeReveal,
  prefersReducedMotion,
} from '../components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: PortfolioCategory[] = ['All', 'Products', 'Lifestyle', 'Infographics'];

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [showAll, setShowAll] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<GallerySlot | null>(null);
  const [caseStudyOpen, setCaseStudyOpen] = useState(true);

  const gridRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_SLOTS;
    return PORTFOLIO_SLOTS.filter((slot) => slot.category === activeCategory);
  }, [activeCategory]);

  const visibleSlots = showAll || activeCategory !== 'All' ? filtered : filtered.slice(0, 4);

  // Subtle multi-speed parallax float on gallery cards (desktop)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const grid = gridRef.current;
    if (!grid) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const items = gsap.utils.toArray<HTMLElement>(grid.querySelectorAll('.gallery-parallax-card'));
      items.forEach((item, idx) => {
        const shift = idx % 2 === 0 ? -18 : 18;
        gsap.fromTo(
          item,
          {y: -shift * 0.5},
          {
            y: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: grid,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, [visibleSlots.length, activeCategory]);

  return (
    <section id="my-work" className="bg-[#202020] text-[#f9f7f3] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <Reveal direction="left">
              <p className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#f4a8a0]">
                <span className="w-6 h-[2px] bg-[#ea2804]" aria-hidden="true" />
                <span>FEATURED WORK</span>
              </p>
            </Reveal>
            <MaskHeading
              as="h2"
              delayMs={60}
              className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl display-tight text-[#f9f7f3] mt-3"
            >
              Case Studies With <span className="text-[#ff6a3d]">Real Execution</span>
            </MaskHeading>
          </div>

          <Reveal direction="up" delayMs={120}>
            <p className="text-sm sm:text-base text-[#f3f0e8]/85 leading-relaxed max-w-[42ch]">
              Authentic product visuals, A+ Content, and brand storefront builds created for my own
              PURE PERSON 20oz Insulated Tumbler brand.
            </p>
          </Reveal>
        </div>

        {/* Interactive Category Filter Buttons */}
        <Reveal direction="up" delayMs={80}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 min-h-[40px] rounded-full text-sm font-semibold transition-all active:scale-[0.96] whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#ea2804] text-white shadow-sm'
                      : 'bg-[#3a3a3a] text-[#f9f7f3] border border-white/12 hover:border-[#f4a8a0]/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 2-Column Featured Work Grid — clip-path wipe + alternating scroll parallax */}
        <div ref={gridRef} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleSlots.map((slot, idx) => (
            <div key={slot.id} className="gallery-parallax-card">
              <WipeReveal direction={idx % 2 === 0 ? 'left' : 'right'} delayMs={(idx % 2) * 90}>
                <button
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className="group w-full h-full text-left dark-inner-card rounded-[22px] overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea2804]"
                >
                  <div className="relative w-full aspect-[4/3] bg-[#f9f7f3] overflow-hidden">
                    {slot.imageUrl && (
                      <img
                        src={slot.imageUrl}
                        alt={slot.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                    <div className="absolute inset-0 bg-[#202020]/0 group-hover:bg-[#202020]/45 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#ea2804] text-white text-sm font-bold shadow-lg">
                        View Project
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#f4a8a0]">
                      {slot.category} · {slot.step}
                    </p>
                    <h3 className="font-display font-bold text-xl text-[#f9f7f3] mt-2 group-hover:text-[#f4a8a0] transition-colors">
                      {slot.title}
                    </h3>
                    <p className="text-sm text-[#f3f0e8]/85 leading-relaxed mt-2 line-clamp-2">
                      {slot.caption}
                    </p>
                  </div>
                </button>
              </WipeReveal>
            </div>
          ))}
        </div>

        {/* Magnetic Ripple View Full Portfolio Toggle */}
        {activeCategory === 'All' && (
          <div className="mt-10 flex justify-center">
            <MagneticButton
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-7 py-3 min-h-[46px] rounded-full bg-[#ea2804] hover:bg-[#c72103] text-white text-sm font-bold shadow-md cursor-pointer whitespace-nowrap"
            >
              <span>
                {showAll ? 'Show Featured 4' : `View Full Portfolio (${PORTFOLIO_SLOTS.length} Assets)`}
              </span>
              <ArrowRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  showAll ? '-rotate-90' : 'group-hover:translate-x-1'
                }`}
              />
            </MagneticButton>
          </div>
        )}

        {/* Walkthrough Videos — clip-path wipe + play while visible + animated orange border */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <WipeReveal direction="up" delayMs={60}>
            <div className="dark-inner-card rounded-[22px] p-5">
              <div className="max-w-[320px] mx-auto">
                <MediaPlayer
                  src={MEDIA_ASSETS.aplusVideo}
                  poster={MEDIA_ASSETS.aplusPoster}
                  stepLabel="Step 9 · Video Walkthrough"
                  title="PURE PERSON A+ Content Carousel"
                  description="Screen walkthrough of the 8-slide mobile-first A+ Content modules."
                  aspectClass="aspect-[9/16]"
                  autoPlayMuted={false}
                  loop={true}
                  showSoundLabel={true}
                />
              </div>
              <div className="mt-5 text-center">
                <p className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#f4a8a0]">
                  A+ CONTENT · STEP 9
                </p>
                <h3 className="font-display font-bold text-lg text-[#f9f7f3] mt-1">
                  Mobile-Readable A+ Carousel Walkthrough
                </h3>
                <p className="text-sm text-[#f3f0e8]/80 mt-1">
                  Lite Pink &amp; Sky Blue parent/child variation story modules.
                </p>
              </div>
            </div>
          </WipeReveal>

          <WipeReveal direction="up" delayMs={140}>
            <div className="dark-inner-card rounded-[22px] p-5">
              <div className="max-w-[320px] mx-auto">
                <MediaPlayer
                  src={MEDIA_ASSETS.storefrontVideo}
                  poster={MEDIA_ASSETS.storefrontPoster}
                  stepLabel="Step 10 · Video Walkthrough"
                  title="PURE PERSON Brand Storefront"
                  description="Screen walkthrough of the PURE PERSON Amazon Brand Store layout."
                  aspectClass="aspect-[9/16]"
                  autoPlayMuted={false}
                  loop={true}
                  showSoundLabel={true}
                />
              </div>
              <div className="mt-5 text-center">
                <p className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#f4a8a0]">
                  BRAND STORE · STEP 10
                </p>
                <h3 className="font-display font-bold text-lg text-[#f9f7f3] mt-1">
                  Amazon Brand Storefront Walkthrough
                </h3>
                <p className="text-sm text-[#f3f0e8]/80 mt-1">
                  Clean visual navigation linking matching color variations.
                </p>
              </div>
            </div>
          </WipeReveal>
        </div>

        {/* PURE PERSON Listing Case Study Breakdown — Smooth Height & Fade + Staggered Steps */}
        <Reveal direction="up" delayMs={90}>
          <div className="mt-12 bg-[#3a3a3a] rounded-[24px] p-6 sm:p-8 border border-white/12">
            <button
              type="button"
              onClick={() => setCaseStudyOpen((prev) => !prev)}
              aria-expanded={caseStudyOpen}
              className="w-full flex flex-wrap items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div>
                <p className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#f4a8a0]">
                  LIVE BRAND CASE STUDY · PURE PERSON
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#f9f7f3] mt-1.5">
                  How I Built My Amazon Tumbler Listing
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f3f0e8] hover:text-[#f4a8a0]">
                <span>{caseStudyOpen ? 'Hide breakdown' : 'View breakdown'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    caseStudyOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>

            <div className="accordion-grid" data-open={caseStudyOpen}>
              <div className="accordion-inner">
                <div className="mt-7 space-y-6">
                  <div className="rounded-[16px] bg-[#202020] border border-white/10 p-5">
                    <p className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#f4a8a0]">
                      LISTING TITLE
                    </p>
                    <p className="font-display font-bold text-lg sm:text-xl text-[#f9f7f3] mt-2 leading-snug">
                      {TUMBLER_LISTING.title}
                    </p>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {TUMBLER_LISTING.titleAnatomy.map((item, idx) => (
                        <Reveal key={item.part} direction="up" delayMs={idx * 65}>
                          <div className="pt-2.5 border-t border-white/12">
                            <p className="text-xs font-mono-tech font-semibold uppercase text-[#f4a8a0]">
                              {item.role}
                            </p>
                            <p className="text-sm text-[#f9f7f3] mt-0.5">{item.part}</p>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-8 rounded-[16px] bg-[#202020] border border-white/10 p-5 space-y-3">
                      <p className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#f4a8a0]">
                        FIVE BENEFIT-LED BULLETS
                      </p>
                      {TUMBLER_LISTING.bullets.map((b, idx) => (
                        <Reveal key={b.lead} direction="left" delayMs={idx * 70}>
                          <div className="flex items-start gap-2.5 text-sm leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#2b9a66] mt-1 shrink-0" />
                            <p className="text-[#f3f0e8]/88">
                              <strong className="text-[#f9f7f3]">{b.lead}:</strong> {b.body}
                            </p>
                          </div>
                        </Reveal>
                      ))}
                      <p className="text-xs text-[#f3f0e8]/70 pt-2 border-t border-white/10">
                        {TUMBLER_LISTING.specNote}
                      </p>
                    </div>

                    <div className="lg:col-span-4 rounded-[16px] bg-[#0f0f0f] border border-white/12 p-5 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-xs font-mono-tech font-bold uppercase tracking-wider text-[#2b9a66]">
                          BACKEND SEARCH TERMS
                        </p>
                        <div className="mt-3 space-y-2 font-mono-tech text-xs text-[#f9f7f3]">
                          {TUMBLER_LISTING.backendSearchTerms.map((term, idx) => (
                            <Reveal key={term} direction="up" delayMs={idx * 75}>
                              <p className="px-3 py-2 rounded-lg bg-[#202020] border border-white/10">
                                {term}
                              </p>
                            </Reveal>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <p className="text-xs text-[#f3f0e8]/80 leading-relaxed">
                          {TUMBLER_LISTING.aplusNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <LightboxModal item={selectedSlot} onClose={() => setSelectedSlot(null)} />
    </section>
  );
};
