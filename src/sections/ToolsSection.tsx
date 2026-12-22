import React from 'react';
import {Wrench} from 'lucide-react';
import {MARQUEE_ITEMS, TOOLS_LIST} from '../data/portfolioContent';
import {Reveal} from '../components/ScrollReveal';
import {MaskHeading} from '../components/MotionPrimitives';

export const ToolsSection: React.FC = () => {
  const repeatedMarquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section id="tools" className="bg-[#f9f7f3] text-[#202020] py-16 md:py-22 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="max-w-[660px]">
          <Reveal direction="left">
            <p className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#ea2804]">
              <span className="w-6 h-[2px] bg-[#ea2804]" aria-hidden="true" />
              <span>TOOLS &amp; EXPERTISE</span>
            </p>
          </Reveal>
          <MaskHeading
            as="h2"
            delayMs={60}
            className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl display-tight text-[#202020] mt-3"
          >
            The <span className="text-[#ea2804]">Stack</span> Behind the Execution
          </MaskHeading>
          <Reveal direction="up" delayMs={120}>
            <p className="text-base text-[#3a3a3a] leading-relaxed mt-3 max-w-[56ch]">
              Practical workflows and Seller Central modules I rely on every day to keep listings
              clean and reporting transparent.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {TOOLS_LIST.map((tool, idx) => (
            <Reveal key={tool.name} direction="up" delayMs={idx * 40}>
              <div className="h-full editorial-card rounded-[16px] p-4 flex flex-col justify-between gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#f4a8a0]/45 border border-[#ea2804]/25 text-[#ea2804] flex items-center justify-center">
                  <Wrench className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#202020] leading-snug">{tool.name}</p>
                  <p className="text-[11px] font-mono-tech text-[#3a3a3a] mt-1">{tool.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Infinite Horizontal Marquee Ribbon */}
      <div className="mt-14 border-y border-[#202020]/12 bg-[#f3f0e8] py-4 overflow-hidden">
        <div className="animate-marquee">
          {repeatedMarquee.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-6 px-6 text-sm sm:text-base font-display font-bold text-[#202020] whitespace-nowrap"
            >
              <span>{label}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#ea2804]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
