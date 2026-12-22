import React, {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Globe,
  Layers,
  MapPin,
} from 'lucide-react';
import {CYCLING_ROLES, PROFILE} from '../data/portfolioContent';
import {MEDIA_ASSETS, PORTFOLIO_STATS, SITE_CONFIG} from '../data/siteConfig';
import {CountUpStat, Reveal} from '../components/ScrollReveal';
import {MagneticButton, prefersReducedMotion} from '../components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  // GSAP page-load choreography + slow ScrollTrigger parallax on portrait
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = heroRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({defaults: {ease: 'power3.out'}});

      tl.fromTo(
        '.hero-glow-rise',
        {opacity: 0, y: 36, scale: 0.96},
        {opacity: 1, y: 0, scale: 1, duration: 0.85},
      )
        .fromTo(
          '.hero-line-mask',
          {yPercent: 112, opacity: 0.01},
          {yPercent: 0, opacity: 1, duration: 0.78, stagger: 0.1},
          '-=0.52',
        )
        .fromTo(
          '.hero-portrait-enter',
          {opacity: 0, scale: 1.07},
          {opacity: 1, scale: 1, duration: 0.85},
          '-=0.6',
        )
        .fromTo(
          '.hero-stagger-item',
          {opacity: 0, y: 20},
          {opacity: 1, y: 0, duration: 0.56, stagger: 0.08},
          '-=0.55',
        );

      if (portraitParallaxRef.current) {
        gsap.to(portraitParallaxRef.current, {
          y: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const nameParts = PROFILE.fullName.split(' ');

  return (
    <section ref={heroRef} id="home" className="bg-[#f9f7f3] pt-20 md:pt-24 pb-10 md:pb-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* ORANGE HERO Surface */}
        <div className="hero-orange-surface rounded-[28px] md:rounded-[34px] px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 shadow-[0_24px_60px_-24px_rgba(234,40,4,0.42)] overflow-hidden">
          {/* Animated ambient glow gradient rising softly on load */}
          <div
            aria-hidden="true"
            className="hero-glow-rise hero-glow-layer absolute inset-0 pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Typography Column */}
            <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
              <div className="hero-stagger-item">
                <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f9f7f3] text-xs sm:text-sm font-semibold text-[#202020] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#2b9a66]" aria-hidden="true" />
                  <span>Available for new projects</span>
                </p>
              </div>

              {/* Line-by-line mask reveal on hero headline */}
              <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[4.8rem] display-tight text-[#fcfcfc]">
                {nameParts.map((word, idx) => (
                  <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.22em] last:mr-0 align-bottom">
                    <span className="hero-line-mask inline-block">{word}</span>
                  </span>
                ))}
              </h1>

              <div className="hero-stagger-item flex flex-wrap items-center gap-x-2.5 gap-y-2">
                <span className="font-display font-bold text-xl sm:text-2xl text-[#f9f7f3]">
                  {PROFILE.title}
                </span>
                <span aria-hidden="true" className="text-[#f9f7f3]/70 font-bold">
                  ·
                </span>
                <span
                  key={roleIndex}
                  className="animate-role-swap font-display font-bold text-xl sm:text-2xl text-[#202020] bg-[#f9f7f3] px-3 py-0.5 rounded-lg"
                >
                  {CYCLING_ROLES[roleIndex]}
                </span>
              </div>

              <div className="overflow-hidden">
                <p className="hero-line-mask font-display font-bold text-2xl sm:text-3xl leading-[1.16] text-[#f9f7f3] max-w-[26ch] text-balance">
                  {PROFILE.taglinePrefix} {PROFILE.taglineHighlight}
                </p>
              </div>

              <p className="hero-stagger-item text-sm sm:text-base text-[#202020] leading-relaxed max-w-[56ch] bg-[#f9f7f3] rounded-[16px] p-4 sm:p-5 border border-[#202020]/10 shadow-sm">
                {PROFILE.summary}
              </p>

              {/* Magnetic hover + ripple buttons */}
              <div className="hero-stagger-item flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton
                  type="button"
                  onClick={() => scrollTo('my-work')}
                  className="px-6 py-3 min-h-[46px] rounded-full bg-[#202020] hover:bg-[#0f0f0f] text-[#f9f7f3] text-sm font-bold shadow-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
                <MagneticButton
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="px-6 py-3 min-h-[46px] rounded-full bg-[#f9f7f3] hover:bg-[#f3f0e8] text-[#202020] text-sm font-bold shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Hire Me</span>
                </MagneticButton>
              </div>

              <div className="hero-stagger-item inline-flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 px-4 py-2.5 rounded-[14px] bg-[#202020] text-xs sm:text-sm text-[#f9f7f3]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#f4a8a0]" />
                  {SITE_CONFIG.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#f4a8a0]" />
                  Nationality: {PROFILE.nationality}
                </span>
                {SITE_CONFIG.upworkProfileUrl && (
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[#2b9a66]" />
                    <a
                      href={SITE_CONFIG.upworkProfileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#f9f7f3] hover:text-[#f4a8a0] underline underline-offset-4"
                    >
                      Upwork Profile
                    </a>
                  </span>
                )}
              </div>
            </div>

            {/* Right Portrait Column with ScrollTrigger parallax + floating badges */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
              <div ref={portraitParallaxRef} className="relative w-full max-w-[390px]">
                <div className="hero-portrait-enter relative rounded-[26px] bg-[#f9f7f3] p-2.5 shadow-2xl">
                  <div className="relative rounded-[18px] overflow-hidden aspect-[4/5] bg-[#f3f0e8]">
                    <img
                      src={MEDIA_ASSETS.profilePortrait}
                      alt={`${PROFILE.fullName} — Amazon Virtual Assistant portrait`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#202020]/90 via-[#202020]/38 to-transparent pointer-events-none"
                    />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-[#f9f7f3]">
                      <span className="font-bold shrink-0">{PROFILE.brand}</span>
                      <span className="font-mono-tech uppercase tracking-normal sm:tracking-wide text-[#f4a8a0]">
                        Brand Owner Private Label
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Card 1 */}
                <div className="hero-stagger-item animate-float-slow absolute -left-2 sm:-left-6 top-8 bg-[#f9f7f3] rounded-2xl px-3.5 py-2.5 border border-[#202020]/12 shadow-xl">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#f4a8a0]/45 text-[#ea2804] flex items-center justify-center">
                      <Award className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-display font-extrabold text-lg leading-none text-[#202020] tabular-nums">
                        1+ Yr
                      </p>
                      <p className="text-[11px] font-medium text-[#3a3a3a] mt-0.5">
                        Brand Ownership
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Card 2 */}
                <div className="hero-stagger-item animate-float-delayed absolute -right-2 sm:-right-5 bottom-12 bg-[#202020] rounded-2xl px-3.5 py-2.5 border border-white/15 shadow-xl">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#ea2804] text-white flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-display font-extrabold text-lg leading-none text-[#f9f7f3] tabular-nums">
                        A–Z
                      </p>
                      <p className="text-[11px] font-medium text-[#f3f0e8]/85 mt-0.5">
                        Daily Support
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="hidden md:flex justify-center pt-6 pb-2">
          <button
            type="button"
            onClick={() => scrollTo('stats-bar')}
            className="animate-scroll-cue inline-flex flex-col items-center gap-1 text-[11px] font-mono-tech font-semibold uppercase tracking-[0.22em] text-[#3a3a3a] hover:text-[#ea2804] transition-colors cursor-pointer"
          >
            <span>SCROLL</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Column Stats Bar with count-up */}
        <Reveal direction="up" delayMs={80}>
          <div
            id="stats-bar"
            className="mt-6 md:mt-4 bg-[#f3f0e8] border border-[#202020]/10 rounded-[22px] px-6 py-8 md:py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-[#202020]/12"
          >
            {PORTFOLIO_STATS.map((stat) => (
              <div key={stat.id} className="lg:px-8 text-center flex flex-col items-center">
                <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#202020] leading-none">
                  <CountUpStat
                    target={stat.numericTarget}
                    suffix={stat.suffix}
                    fallback={stat.displayPlaceholder}
                  />
                </p>
                <p className="text-sm font-bold text-[#202020] mt-3">{stat.label}</p>
                <p className="text-xs text-[#3a3a3a] mt-1">{stat.note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
