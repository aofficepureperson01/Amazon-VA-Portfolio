import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {MEDIA_ASSETS, SITE_CONFIG} from '../data/siteConfig';

const NAV_ITEMS = [
  {id: 'home', label: 'Home'},
  {id: 'services', label: 'Services'},
  {id: 'my-work', label: 'My Work'},
  {id: 'about', label: 'About Me'},
  {id: 'testimonials', label: 'Testimonials'},
  {id: 'contact', label: 'Contact'},
];

const HEADER_OFFSET = 84;

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState({left: 0, width: 0, visible: false});

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const clickLockRef = useRef<{id: string; until: number} | null>(null);
  const activeIdRef = useRef<string>('home');

  const updateIndicator = useCallback((id: string) => {
    const navEl = navRef.current;
    const linkEl = linkRefs.current[id];
    if (!navEl || !linkEl) {
      setIndicator((prev) => ({...prev, visible: false}));
      return;
    }
    setIndicator({
      left: linkEl.offsetLeft,
      width: linkEl.offsetWidth,
      visible: true,
    });
  }, []);

  useEffect(() => {
    activeIdRef.current = activeId;
    updateIndicator(activeId);
  }, [activeId, updateIndicator]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      setScrolled(window.scrollY > 18);

      if (clickLockRef.current && Date.now() < clickLockRef.current.until) {
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 70;
      if (nearBottom) {
        const lastId = NAV_ITEMS[NAV_ITEMS.length - 1].id;
        if (activeIdRef.current !== lastId) {
          setActiveId(lastId);
        }
        return;
      }

      const anchorLine = window.scrollY + HEADER_OFFSET + 48;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= anchorLine) {
          current = item.id;
        }
      }

      if (activeIdRef.current !== current) {
        setActiveId(current);
      }
    };

    const onScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        computeActive();
        updateIndicator(activeIdRef.current);
      });
    };

    computeActive();
    window.addEventListener('scroll', onScrollOrResize, {passive: true});
    window.addEventListener('resize', onScrollOrResize, {passive: true});
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [updateIndicator]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    clickLockRef.current = {id, until: Date.now() + 800};
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#f9f7f3]/88 backdrop-blur-md border-b border-[#202020]/10 shadow-[0_6px_24px_-12px_rgba(32,32,32,0.18)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Round Profile Photo Avatar + Exact Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea2804] rounded-full pr-1"
          >
            <span className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#ea2804] bg-[#f3f0e8] shrink-0 shadow-sm">
              <img
                src={MEDIA_ASSETS.profilePortrait}
                alt={SITE_CONFIG.brandName}
                className="w-full h-full object-cover object-[50%_18%]"
              />
            </span>
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#202020] group-hover:text-[#ea2804] transition-colors">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          {/* Zone 2: Clean typographic nav links with sliding orange active underline */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden lg:flex items-center relative gap-1"
          >
            <span
              aria-hidden="true"
              className="absolute bottom-0 h-[2.5px] rounded-full bg-[#ea2804] transition-all duration-300 ease-out pointer-events-none"
              style={{
                left: `${indicator.left + 12}px`,
                width: `${Math.max(0, indicator.width - 24)}px`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative z-10 px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#ea2804] font-semibold'
                      : 'text-[#202020]/80 hover:text-[#ea2804]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 min-h-[40px] rounded-full bg-[#ea2804] hover:bg-[#c72103] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              Let’s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-full border border-[#202020]/18 bg-[#f9f7f3]/90 text-[#202020] flex items-center justify-center cursor-pointer hover:border-[#ea2804] hover:text-[#ea2804] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Full-Screen Slide Mobile Menu with Staggered Links */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden bg-[#f9f7f3] text-[#202020] flex flex-col justify-between p-6 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#202020]/12 pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#ea2804] bg-[#f3f0e8] shrink-0">
              <img
                src={MEDIA_ASSETS.profilePortrait}
                alt={SITE_CONFIG.brandName}
                className="w-full h-full object-cover object-[50%_18%]"
              />
            </span>
            <span className="font-display font-bold text-lg text-[#202020]">
              {SITE_CONFIG.brandName}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="w-10 h-10 rounded-full border border-[#202020]/20 hover:bg-[#f4a8a0]/45 text-[#202020] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-col gap-2 my-auto py-8">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                style={{animationDelay: mobileOpen ? `${70 + idx * 55}ms` : '0ms'}}
                className={`${
                  mobileOpen ? 'animate-menu-item' : 'opacity-0'
                } font-display font-bold text-3xl sm:text-4xl py-2.5 border-b border-[#202020]/10 transition-colors flex items-center justify-between ${
                  isActive ? 'text-[#ea2804]' : 'text-[#202020] hover:text-[#ea2804]'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono-tech font-semibold text-[#3a3a3a]">
                  0{idx + 1}
                </span>
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('contact');
          }}
          style={{animationDelay: mobileOpen ? `${70 + NAV_ITEMS.length * 55}ms` : '0ms'}}
          className={`${
            mobileOpen ? 'animate-menu-item' : 'opacity-0'
          } inline-flex items-center justify-center px-6 py-4 rounded-full bg-[#ea2804] hover:bg-[#c72103] text-white text-base font-bold transition-colors`}
        >
          Let’s Talk
        </a>
      </div>
    </>
  );
};
