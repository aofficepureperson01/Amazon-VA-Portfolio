import React, {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronDown,
  FileSpreadsheet,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {A_TO_Z_FRAMEWORK, DAILY_CHECKLIST, SERVICES} from '../data/portfolioContent';
import {MEDIA_ASSETS} from '../data/siteConfig';
import {DualVideoCard} from '../components/DualVideoCard';
import {Reveal} from '../components/ScrollReveal';
import {
  IsometricShape,
  MaskHeading,
  WipeReveal,
  prefersReducedMotion,
} from '../components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Search, Sparkles, Star, FileSpreadsheet, ShieldCheck, MessageSquare];

export const ServicesSection: React.FC = () => {
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const [showDaily, setShowDaily] = useState(true);
  // Shared audio state so only ONE video has sound at a time
  const [activeSoundId, setActiveSoundId] = useState<string | null>(null);

  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const cubeRef = useRef<HTMLDivElement | null>(null);

  // Desktop pinned dark Ink A-to-Z framework with rotating 3D isometric shape + staggered cards
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const stage = pinStageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(stage.querySelectorAll('.atoz-pin-card'));
      gsap.set(cards, {opacity: 0, y: 28, scale: 0.94});

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 92px',
          end: '+=1100',
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
        },
      });

      cards.forEach((card, i) => {
        tl.to(
          card,
          {opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power2.out'},
          i * 0.78,
        );
      });
    });

    return () => mm.revert();
  }, []);

  const toggleService = (code: string) => {
    setExpandedCode((prev) => (prev === code ? null : code));
  };

  const handleToggleSound = (videoId: string) => {
    setActiveSoundId((prev) => (prev === videoId ? null : videoId));
  };

  return (
    <section id="services" className="bg-[#f9f7f3] py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-[700px]">
          <Reveal direction="left">
            <p className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#ea2804]">
              <span className="w-6 h-[2px] bg-[#ea2804]" aria-hidden="true" />
              <span>WHAT I DO</span>
            </p>
          </Reveal>
          <MaskHeading
            as="h2"
            delayMs={60}
            className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl display-tight text-[#202020] mt-3"
          >
            Services Built For <span className="text-[#ea2804]">Daily Brand Growth</span>
          </MaskHeading>
          <Reveal direction="up" delayMs={120}>
            <p className="text-base text-[#3a3a3a] leading-relaxed mt-4 max-w-[58ch]">
              A structured A-to-Z Amazon support workflow — watch the short task overview first, then
              explore each service and daily routine below.
            </p>
          </Reveal>
        </div>

        {/* Stacked Landscape Videos: Intro photo video on top, Animation video below */}
        <div className="mt-10 bg-[#f3f0e8] rounded-[24px] p-4 sm:p-7 md:p-8 border border-[#202020]/10">
          <div className="flex flex-col gap-6 sm:gap-8 max-w-[780px] mx-auto">
            <WipeReveal direction="left" delayMs={40}>
              <DualVideoCard
                id="intro-16x9"
                src={MEDIA_ASSETS.heroIntroVideo}
                label="01 · Intro Video"
                shortTitle="Meet Kawsar Sordar"
                title="Kawsar Sordar Introduction Video"
                is16x9={true}
                isUnmuted={activeSoundId === 'intro-16x9'}
                onToggleSound={handleToggleSound}
              />
            </WipeReveal>
            <WipeReveal direction="right" delayMs={100}>
              <DualVideoCard
                id="tasks-1x1"
                src={MEDIA_ASSETS.servicesTaskVideo}
                poster={MEDIA_ASSETS.servicesTaskPoster}
                label="02 · Animation"
                shortTitle="Amazon VA Daily Tasks"
                title="Tasks Performed by an Amazon Virtual Assistant"
                is16x9={false}
                isUnmuted={activeSoundId === 'tasks-1x1'}
                onToggleSound={handleToggleSound}
              />
            </WipeReveal>
          </div>
        </div>

        {/* A-to-Z Framework: Pinned Dark Ink Stage (Desktop) / Clean Stacked (Mobile) */}
        <div
          ref={pinStageRef}
          className="mt-10 rounded-[28px] bg-[#202020] text-[#f9f7f3] px-6 py-10 sm:px-10 sm:py-12 lg:py-14 border border-white/10 shadow-xl overflow-hidden"
        >
          <div className="text-center max-w-[680px] mx-auto">
            <p className="text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#f4a8a0]">
              A-TO-Z BRAND SUPPORT FRAMEWORK
            </p>
            <h3 className="font-display font-extrabold text-2xl sm:text-4xl display-tight-sm text-[#f9f7f3] mt-2.5">
              From Keyword Mapping To Calm Daily Account Care
            </h3>
            <p className="text-sm sm:text-base text-[#f3f0e8]/82 leading-relaxed mt-3 max-w-[54ch] mx-auto">
              Every task follows one repeatable system so your listings stay clear, visuals match
              product specs, and daily Seller Central items never pile up.
            </p>
          </div>

          {/* Desktop orbital layout around 3D rotating isometric cube */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-center">
            <div className="space-y-5 order-2 lg:order-1">
              {A_TO_Z_FRAMEWORK.slice(0, 2).map((item, idx) => (
                <div
                  key={item.stage}
                  className="atoz-pin-card dark-inner-card rounded-[18px] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tech text-xs font-bold text-[#f4a8a0]">
                      0{idx + 1}
                    </span>
                    <span className="font-display font-bold text-base tracking-wider text-[#f9f7f3]">
                      {item.stage}
                    </span>
                  </div>
                  <p className="text-sm text-[#f3f0e8]/85 leading-relaxed mt-2">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="hidden lg:flex items-center justify-center py-8 order-1 lg:order-2">
              <IsometricShape cubeRef={cubeRef} />
            </div>

            <div className="space-y-5 order-3">
              {A_TO_Z_FRAMEWORK.slice(2, 4).map((item, idx) => (
                <div
                  key={item.stage}
                  className="atoz-pin-card dark-inner-card rounded-[18px] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tech text-xs font-bold text-[#f4a8a0]">
                      0{idx + 3}
                    </span>
                    <span className="font-display font-bold text-base tracking-wider text-[#f9f7f3]">
                      {item.stage}
                    </span>
                  </div>
                  <p className="text-sm text-[#f3f0e8]/85 leading-relaxed mt-2">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3x2 Services Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            const isExpanded = expandedCode === service.code;
            return (
              <Reveal key={service.code} direction="up" delayMs={idx * 55}>
                <article className="h-full editorial-card rounded-[20px] p-6 flex flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-11 h-11 rounded-xl bg-[#f4a8a0]/45 border border-[#ea2804]/25 text-[#ea2804] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono-tech text-xs font-bold text-[#ea2804]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#202020] mt-5">
                    {service.title}
                  </h3>
                  {service.summary && (
                    <p className="text-sm text-[#3a3a3a] leading-relaxed mt-2.5">
                      {service.summary}
                    </p>
                  )}

                  {service.items.length > 0 ? (
                    <>
                      <div className="my-5 border-t border-[#202020]/10" />

                      <ul className="space-y-2.5 flex-1">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#202020] leading-snug"
                          >
                            <ArrowRight className="w-3.5 h-3.5 text-[#ea2804] mt-1 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <div className="flex-1" />
                  )}

                  <button
                    type="button"
                    onClick={() => toggleService(service.code)}
                    className="mt-6 group inline-flex items-center gap-1.5 text-sm font-semibold text-[#ea2804] hover:text-[#202020] transition-colors w-fit cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide details' : 'Learn more'}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'
                      }`}
                    />
                  </button>

                  <div className="accordion-grid" data-open={isExpanded}>
                    <div className="accordion-inner">
                      <p className="mt-3 pt-3 border-t border-[#202020]/10 text-xs text-[#3a3a3a] leading-relaxed">
                        Scope is tailored to your brand’s real specifications and approved before
                        anything is changed inside Seller Central.
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Daily Brand Support Routine Checklist with smooth height+fade collapse */}
        <Reveal direction="up" delayMs={80}>
          <div className="mt-10 bg-[#f3f0e8] rounded-[22px] p-6 sm:p-7 border border-[#202020]/10">
            <button
              type="button"
              onClick={() => setShowDaily((prev) => !prev)}
              aria-expanded={showDaily}
              className="w-full flex flex-wrap items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#f4a8a0]/45 border border-[#ea2804]/25 text-[#ea2804] flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-mono-tech font-bold uppercase text-[#ea2804] tracking-wider">
                    DAILY ROUTINE · 6 CHECKS
                  </p>
                  <h3 className="font-display font-bold text-xl text-[#202020]">
                    Daily Brand Support Checklist
                  </h3>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3a3a3a] hover:text-[#ea2804]">
                <span>{showDaily ? 'Collapse' : 'Expand'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    showDaily ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>

            <div className="accordion-grid" data-open={showDaily}>
              <div className="accordion-inner">
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {DAILY_CHECKLIST.map((check, idx) => (
                    <Reveal key={check.index} direction="up" delayMs={idx * 45}>
                      <div className="rounded-[16px] bg-[#f9f7f3] border border-[#202020]/10 p-4 hover:border-[#ea2804]/45 transition-all active:scale-[0.985]">
                        <p className="font-mono-tech text-xs font-bold text-[#2b9a66]">
                          {check.index}
                        </p>
                        <h4 className="font-display font-bold text-base text-[#202020] mt-1">
                          {check.title}
                        </h4>
                        <p className="text-sm text-[#3a3a3a] leading-relaxed mt-1.5">
                          {check.detail}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
