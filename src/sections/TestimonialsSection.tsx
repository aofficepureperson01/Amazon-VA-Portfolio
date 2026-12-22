import React, {useState} from 'react';
import {ChevronLeft, ChevronRight, MessageSquareQuote} from 'lucide-react';
import {TESTIMONIAL_SLOTS} from '../data/siteConfig';
import {Reveal} from '../components/ScrollReveal';
import {MaskHeading} from '../components/MotionPrimitives';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIAL_SLOTS.length;
  const activeSlot = TESTIMONIAL_SLOTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="testimonials" className="bg-[#f9f7f3] text-[#202020] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="max-w-[660px]">
          <Reveal direction="left">
            <p className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#ea2804]">
              <span className="w-6 h-[2px] bg-[#ea2804]" aria-hidden="true" />
              <span>TESTIMONIALS</span>
            </p>
          </Reveal>
          <MaskHeading
            as="h2"
            delayMs={60}
            className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl display-tight text-[#202020] mt-3"
          >
            What <span className="text-[#ea2804]">Clients Say</span>
          </MaskHeading>
          <Reveal direction="up" delayMs={120}>
            <p className="text-base text-[#3a3a3a] leading-relaxed mt-3 max-w-[54ch]">
              This section is intentionally kept open for authentic, verified client feedback as
              future client projects are completed — zero placeholder reviews.
            </p>
          </Reveal>
        </div>

        <Reveal direction="up" delayMs={120}>
          <div className="mt-10 relative max-w-[880px] mx-auto">
            <div
              key={activeSlot.id}
              className="animate-role-swap bg-[#f3f0e8] rounded-[26px] p-7 sm:p-10 md:p-12 border border-dashed border-[#202020]/25 relative overflow-hidden"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#ea2804]">
                  {activeSlot.slotLabel} · {activeSlot.category}
                </span>
                <MessageSquareQuote className="w-8 h-8 text-[#ea2804]/45 shrink-0" />
              </div>

              {activeSlot.quote ? (
                <div className="mt-6 space-y-6">
                  <p className="font-display text-xl sm:text-2xl text-[#202020] leading-relaxed">
                    “{activeSlot.quote}”
                  </p>
                  <div className="pt-4 border-t border-[#202020]/12">
                    <p className="font-bold text-[#202020]">{activeSlot.clientName}</p>
                    <p className="text-xs text-[#3a3a3a] mt-0.5">{activeSlot.clientRole}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-6 py-6 space-y-3">
                  <p className="font-display font-bold text-2xl sm:text-3xl text-[#202020]">
                    Reserved for Future Verified Client Review
                  </p>
                  <p className="text-sm sm:text-base text-[#3a3a3a] leading-relaxed max-w-[56ch]">
                    Real feedback from upcoming Amazon brand clients will be added here once earned.
                    No invented testimonials or ratings are displayed here.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial slot"
                className="w-10 h-10 rounded-full bg-[#f3f0e8] border border-[#202020]/18 hover:border-[#ea2804] hover:text-[#ea2804] text-[#202020] flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {TESTIMONIAL_SLOTS.map((slot, idx) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${slot.slotLabel}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-[#ea2804]'
                        : 'w-2 bg-[#202020]/25 hover:bg-[#202020]/45'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial slot"
                className="w-10 h-10 rounded-full bg-[#f3f0e8] border border-[#202020]/18 hover:border-[#ea2804] hover:text-[#ea2804] text-[#202020] flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
