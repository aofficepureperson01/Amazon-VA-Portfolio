import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {PROFILE, SERVICES} from '../data/portfolioContent';
import {MEDIA_ASSETS, SITE_CONFIG} from '../data/siteConfig';
import {Reveal} from '../components/ScrollReveal';
import {MagneticButton, MaskHeading} from '../components/MotionPrimitives';

export const ContactSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0f0f0f] text-[#f9f7f3] pt-20 pb-12 md:pt-24"
    >
      {/* Big drifting orange blurred ambient glow */}
      <div
        aria-hidden="true"
        className="footer-orange-glow pointer-events-none absolute -top-36 left-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-r from-[#ea2804] via-[#ff6a3d] to-[#f4a8a0] blur-[140px]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 space-y-16">
        {/* Centered Contact CTA — Upwork & Fiverr Only (no email, phone, or WhatsApp) */}
        <Reveal direction="zoom">
          <div className="rounded-[28px] bg-[#202020]/92 backdrop-blur-sm px-6 py-14 sm:px-12 sm:py-20 text-center border border-white/12 shadow-2xl">
            <div className="max-w-[760px] mx-auto space-y-5">
              <Reveal direction="left">
                <p className="text-xs font-mono-tech font-bold uppercase tracking-[0.2em] text-[#f4a8a0]">
                  LET’S WORK TOGETHER
                </p>
              </Reveal>

              <MaskHeading
                as="h2"
                delayMs={60}
                className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] display-tight text-[#f9f7f3]"
              >
                Message me on Upwork or Fiverr.
              </MaskHeading>

              <Reveal direction="up" delayMs={120}>
                <p className="text-base sm:text-lg text-[#f3f0e8] font-medium leading-relaxed max-w-[54ch] mx-auto">
                  Please contact me through Upwork or Fiverr only.
                </p>
              </Reveal>

              {/* ONLY 2 Buttons: Hire Me on Upwork & Order on Fiverr */}
              <Reveal direction="up" delayMs={210}>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
                  {SITE_CONFIG.upworkProfileUrl ? (
                    <a
                      href={SITE_CONFIG.upworkProfileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#ea2804] hover:bg-[#c72103] text-white text-sm sm:text-base font-bold transition-colors shadow-md whitespace-nowrap"
                    >
                      <span>Hire Me on Upwork</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <MagneticButton
                      type="button"
                      disabled
                      aria-disabled="true"
                      title="Upwork link will be added once active"
                      className="px-7 py-3.5 min-h-[48px] rounded-full bg-[#ea2804] text-white text-sm sm:text-base font-bold shadow-md opacity-90 cursor-not-allowed whitespace-nowrap"
                    >
                      <span>Hire Me on Upwork</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticButton>
                  )}

                  {SITE_CONFIG.fiverrProfileUrl ? (
                    <a
                      href={SITE_CONFIG.fiverrProfileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#2b9a66] hover:bg-[#238155] text-white text-sm sm:text-base font-bold transition-colors shadow-md whitespace-nowrap"
                    >
                      <span>Order on Fiverr</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <MagneticButton
                      type="button"
                      disabled
                      aria-disabled="true"
                      title="Fiverr link will be added once active"
                      className="px-7 py-3.5 min-h-[48px] rounded-full bg-[#2b9a66] text-white text-sm sm:text-base font-bold shadow-md opacity-90 cursor-not-allowed whitespace-nowrap"
                    >
                      <span>Order on Fiverr</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticButton>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>

        {/* Clean 4-Column Footer */}
        <div className="pt-12 border-t border-white/14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#ea2804] bg-[#202020] shrink-0">
                <img
                  src={MEDIA_ASSETS.profilePortrait}
                  alt={PROFILE.fullName}
                  className="w-full h-full object-cover object-[50%_18%]"
                />
              </span>
              <span className="font-display font-bold text-base text-[#f9f7f3]">
                {PROFILE.fullName}
              </span>
            </div>
            <p className="text-xs text-[#f3f0e8]/75 leading-relaxed max-w-[30ch]">
              Amazon Virtual Assistant helping brands stay organized with clear listings and calm
              daily Seller Central care.
            </p>
          </div>

          <div>
            <p className="text-xs font-mono-tech font-bold uppercase text-[#f9f7f3] tracking-wider mb-3">
              QUICK LINKS
            </p>
            <ul className="space-y-2 text-[#f3f0e8]/80">
              {[
                {id: 'home', label: 'Home'},
                {id: 'services', label: 'Services'},
                {id: 'my-work', label: 'My Work'},
                {id: 'about', label: 'About Me'},
                {id: 'testimonials', label: 'Testimonials'},
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-[#f4a8a0] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-mono-tech font-bold uppercase text-[#f9f7f3] tracking-wider mb-3">
              SERVICES
            </p>
            <ul className="space-y-2 text-[#f3f0e8]/80">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.code}>
                  <button
                    type="button"
                    onClick={() => scrollTo('services')}
                    className="hover:text-[#f4a8a0] transition-colors cursor-pointer text-left"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-mono-tech font-bold uppercase text-[#f9f7f3] tracking-wider mb-3">
              CONNECT
            </p>
            <ul className="space-y-2 text-[#f3f0e8]/80 text-xs">
              <li>Upwork &amp; Fiverr only</li>
              <li>Brand: {PROFILE.brand}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#f3f0e8]/70">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
