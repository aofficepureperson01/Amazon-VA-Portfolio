import React, {useEffect, useState} from 'react';
import {ArrowRight, Award, BadgeCheck, Check, ClipboardCheck, Eye, EyeOff, X} from 'lucide-react';
import {PROFILE, WORKFLOW} from '../data/portfolioContent';
import {MEDIA_ASSETS, SITE_CONFIG} from '../data/siteConfig';
import {Reveal} from '../components/ScrollReveal';
import {
  MagneticButton,
  StrokeFillHeading,
  WipeReveal,
} from '../components/MotionPrimitives';

interface HiddenDocCard {
  id: 'maaden-id' | 'wpr-duties';
  index: string;
  title: string;
  description: string;
  modalSubtitle: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

const HIDDEN_DOC_CARDS: HiddenDocCard[] = [
  {
    id: 'maaden-id',
    index: '01',
    title: 'Ma’aden ID Badge',
    description: 'Hidden card. Click to open and view the Ma’aden Phosphate ID card.',
    modalSubtitle: 'Hidden Reference Card · 01',
    caption: 'Ma’aden Phosphate ID card for Kawsar Sordar. Hidden by default and shown only when clicked.',
    imageUrl: MEDIA_ASSETS.maadenIdCard,
    imageAlt: 'Kawsar Sordar Ma’aden Phosphate ID badge',
  },
  {
    id: 'wpr-duties',
    index: '02',
    title: 'Work Permit Receiver (WPR)',
    description: 'Hidden card. Click to view WPR safety and permit responsibilities.',
    modalSubtitle: 'Hidden Reference Card · 02',
    caption:
      'Ma’aden Phosphate 3 – Phase 1 Work Permit Receiver (WPR) duties: Before Work Starts, During Work, and After Work / Close-Out.',
    imageUrl: MEDIA_ASSETS.wprDutiesCard,
    imageAlt: 'Ma’aden Phosphate 3 Phase 1 Work Permit Receiver duties guide',
  },
];

export const AboutSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [activeDoc, setActiveDoc] = useState<HiddenDocCard | null>(null);

  useEffect(() => {
    if (!activeDoc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeDoc]);

  return (
    <section id="about" className="bg-[#f9f7f3] text-[#202020] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Portrait with clip-path wipe + floating experience badge */}
          <div className="lg:col-span-5 flex justify-center">
            <WipeReveal direction="left" className="relative w-full max-w-[400px]">
              <div className="relative bg-[#f3f0e8] rounded-[26px] p-3 border border-[#202020]/10 shadow-lg">
                <div className="relative rounded-[18px] overflow-hidden aspect-[4/5] bg-[#f9f7f3]">
                  <img
                    src={MEDIA_ASSETS.aboutPortrait}
                    alt={`${PROFILE.fullName} — About portrait`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#202020]/90 via-[#202020]/40 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-[#f9f7f3]">
                    <span className="font-semibold">{SITE_CONFIG.location}</span>
                    <span className="font-mono-tech text-[#f4a8a0]">
                      Nationality: {PROFILE.nationality}
                    </span>
                  </div>
                </div>
              </div>

              <div className="animate-float-slow absolute -right-2 sm:-right-5 bottom-12 bg-[#202020] rounded-2xl px-4 py-3 border border-white/15 shadow-xl">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#ea2804] text-white flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-display font-extrabold text-lg leading-none text-[#f9f7f3] tabular-nums">
                      1+ Yr
                    </p>
                    <p className="text-[11px] text-[#f3f0e8]/85 mt-0.5">{PROFILE.brand} Owner</p>
                  </div>
                </div>
              </div>
            </WipeReveal>
          </div>

          {/* Right Column: HUGE Outlined-to-Orange Fill Statement Heading + Story + Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <Reveal direction="left">
                <p className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#ea2804]">
                  <span className="w-6 h-[2px] bg-[#ea2804]" aria-hidden="true" />
                  <span>ABOUT ME</span>
                </p>
              </Reveal>
              <div className="mt-3">
                <StrokeFillHeading
                  as="h2"
                  text="Support That Respects Your Brand"
                  className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl display-tight"
                />
              </div>
            </div>

            <Reveal direction="up" delayMs={80}>
              <p className="text-base text-[#3a3a3a] leading-relaxed max-w-[60ch]">
                I’m <strong className="text-[#202020]">{PROFILE.fullName}</strong> — an Amazon Virtual
                Assistant focused on clear listings, organized workflows, and steady daily brand
                support. My foundation comes from building and managing my own{' '}
                <strong className="text-[#202020]">{PROFILE.brand}</strong> private label brand for
                over one year, backed by five years of customer-first hospitality experience.
              </p>
              <p className="text-sm text-[#3a3a3a]/85 leading-relaxed mt-3 max-w-[60ch]">
                {PROFILE.honestDisclosure}
              </p>
            </Reveal>

            {/* 2x2 Highlight Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {PROFILE.aboutHighlights.map((item, idx) => (
                <Reveal key={item.title} direction="up" delayMs={idx * 65}>
                  <div className="editorial-card rounded-[16px] p-4 flex items-start gap-3 h-full">
                    <span className="w-6 h-6 rounded-full bg-[#2b9a66]/15 text-[#2b9a66] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <p className="font-semibold text-sm text-[#202020]">{item.title}</p>
                      <p className="text-xs text-[#3a3a3a] leading-relaxed mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal direction="up" delayMs={160}>
              <MagneticButton
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="px-6 py-3 min-h-[44px] rounded-full bg-[#202020] hover:bg-[#ea2804] text-[#f9f7f3] text-sm font-semibold cursor-pointer"
              >
                <span>{expanded ? 'Hide Background & Process' : 'Learn More About Me'}</span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform duration-200 ${
                    expanded ? 'rotate-90' : 'group-hover:translate-x-1'
                  }`}
                />
              </MagneticButton>
            </Reveal>
          </div>
        </div>

        {/* Expandable 4-Step Process + Experience Timeline — smooth height & fade */}
        <div className="accordion-grid" data-open={expanded}>
          <div className="accordion-inner">
            <div className="mt-12 space-y-6">
              <div className="bg-[#f3f0e8] rounded-[22px] p-6 sm:p-8 border border-[#202020]/10">
                <p className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#ea2804]">
                  4-STEP WORK PROCESS
                </p>
                <div className="mt-2">
                  <StrokeFillHeading
                    as="h3"
                    text="Process Ensures Quality"
                    className="font-display font-extrabold text-3xl sm:text-4xl display-tight-sm"
                  />
                </div>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {WORKFLOW.map((step) => (
                    <div
                      key={step.index}
                      className="rounded-[16px] bg-[#f9f7f3] border border-[#202020]/10 p-4 editorial-card"
                    >
                      <span className="font-mono-tech text-xs font-bold text-[#ea2804]">
                        {step.index}
                      </span>
                      <h4 className="font-display font-bold text-lg text-[#202020] mt-1">
                        {step.step}
                      </h4>
                      <p className="text-sm text-[#3a3a3a] leading-relaxed mt-1.5">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-[#f3f0e8] rounded-[22px] p-6 sm:p-8 border border-[#202020]/10">
                  <p className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#ea2804]">
                    BACKGROUND &amp; EXPERIENCE
                  </p>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PROFILE.background.map((bg) => (
                      <div
                        key={bg.index}
                        className="rounded-[16px] bg-[#f9f7f3] border border-[#202020]/10 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-xs font-bold text-[#2b9a66]">
                            {bg.index}
                          </span>
                          <span className="font-mono-tech text-xs text-[#3a3a3a]">
                            {bg.duration}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-base text-[#202020] mt-1.5">
                          {bg.label}
                        </h4>
                        <p className="text-xs text-[#3a3a3a] leading-relaxed mt-1.5">
                          {bg.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-[#f3f0e8] rounded-[22px] p-6 sm:p-8 border border-[#202020]/10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#ea2804]">
                      LANGUAGES
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#202020]">
                      {PROFILE.languages.map((lang) => (
                        <li
                          key={lang}
                          className="pb-2.5 border-b border-[#202020]/10 last:border-b-0 last:pb-0"
                        >
                          {lang}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Non-visual reference cards — images remain hidden until clicked */}
        <div className="mt-10 bg-[#f3f0e8] rounded-[22px] p-5 sm:p-7 border border-[#202020]/10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="inline-flex items-center gap-2 text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#ea2804]">
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>HIDDEN REFERENCE CARDS</span>
            </p>
            <p className="text-xs text-[#3a3a3a]">Not visible until you click a card</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HIDDEN_DOC_CARDS.map((card, idx) => {
              const Icon = card.id === 'maaden-id' ? BadgeCheck : ClipboardCheck;
              return (
                <Reveal key={card.id} direction="up" delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setActiveDoc(card)}
                    aria-haspopup="dialog"
                    className="w-full h-full text-left editorial-card rounded-[16px] bg-[#f9f7f3] border border-[#202020]/12 hover:border-[#ea2804]/50 p-4 sm:p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ea2804]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#ea2804]/10 text-[#ea2804] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-mono-tech text-xs font-bold text-[#ea2804]">
                            {card.index}
                          </span>
                          <h3 className="font-display font-bold uppercase text-base sm:text-lg text-[#202020] leading-snug mt-0.5">
                            {card.title}
                          </h3>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#202020]/6 px-2.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wide text-[#3a3a3a] shrink-0">
                        <EyeOff className="w-3 h-3" aria-hidden="true" />
                        <span>Hidden</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#3a3a3a] leading-relaxed">
                      {card.description}
                    </p>

                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#202020]">
                      <Eye className="w-4 h-4 text-[#ea2804]" aria-hidden="true" />
                      <span>Click to view card</span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal viewer — mounts image only when a card is clicked */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="bg-[#f9f7f3] text-[#202020] rounded-[20px] max-w-[860px] w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-[#202020]/12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#202020]/12 shrink-0">
              <div>
                <p className="text-xs font-mono-tech font-semibold uppercase tracking-wider text-[#ea2804]">
                  {activeDoc.modalSubtitle}
                </p>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#202020] mt-0.5">
                  {activeDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close card viewer"
                className="w-10 h-10 rounded-full border border-[#202020]/20 hover:bg-[#f4a8a0]/40 text-[#202020] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto">
              <img
                src={activeDoc.imageUrl}
                alt={activeDoc.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[68vh] object-contain rounded-[14px] bg-[#ffffff] border border-[#202020]/10 p-2 mx-auto"
              />
              <p className="text-sm text-[#3a3a3a] leading-relaxed mt-4">{activeDoc.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
