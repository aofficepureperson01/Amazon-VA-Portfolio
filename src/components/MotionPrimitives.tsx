import React, {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  BarChart3,
  FileSpreadsheet,
  MessageSquare,
  Package,
  ShieldCheck,
  Store,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Smooth scrolling provider using Lenis synced with GSAP ScrollTrigger.
 */
export const SmoothScrollProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.4,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};

/**
 * Brief cream curtain fade on initial page load so the orange hero glow rises softly.
 */
export const PageLoadCurtain: React.FC = () => {
  const [hidden, setHidden] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (hidden) return;
    const t = window.setTimeout(() => setHidden(true), 680);
    return () => window.clearTimeout(t);
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[60] bg-[#f9f7f3] pointer-events-none transition-opacity duration-500 ease-out"
      style={{opacity: hidden ? 0 : 0.92}}
      ref={(el) => {
        if (!el) return;
        requestAnimationFrame(() => {
          el.style.opacity = '0';
        });
      }}
    />
  );
};

/**
 * Line-by-line mask reveal for headings (slides cleanly up out of an overflow-hidden mask).
 */
interface MaskHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delayMs?: number;
}

export const MaskHeading: React.FC<MaskHeadingProps> = ({
  children,
  className = '',
  as: Tag = 'h2',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      {threshold: 0.15, rootMargin: '0px 0px -30px 0px'},
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="overflow-hidden py-0.5">
      <Tag
        className={className}
        style={{
          transform: visible ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 108%, 0)',
          opacity: visible ? 1 : 0.01,
          transition: `transform 780ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, opacity 520ms ease ${delayMs}ms`,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </Tag>
    </div>
  );
};

/**
 * Clip-path wipe reveal wrapper (left, right, up).
 */
interface WipeRevealProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up';
  delayMs?: number;
  className?: string;
}

export const WipeReveal: React.FC<WipeRevealProps> = ({
  children,
  direction = 'up',
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      {threshold: 0.01, rootMargin: '0px 0px 80px 0px'},
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  const dirClass =
    direction === 'left'
      ? 'wipe-left'
      : direction === 'right'
        ? 'wipe-right'
        : 'wipe-up';

  return (
    <div ref={ref} className={className}>
      <div
        style={{transitionDelay: visible ? `${delayMs}ms` : '0ms'}}
        className={`wipe-base ${dirClass} ${visible ? 'wipe-visible' : ''} h-full w-full`}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Outlined huge statement heading that fills progressively with orange (#ea2804) on scroll.
 */
interface StrokeFillHeadingProps {
  text: string;
  className?: string;
  as?: 'h2' | 'h3';
}

export const StrokeFillHeading: React.FC<StrokeFillHeadingProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      if (fillRef.current) fillRef.current.style.clipPath = 'inset(0 0% 0 0)';
      return;
    }
    const wrap = wrapRef.current;
    const fill = fillRef.current;
    if (!wrap || !fill) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        {clipPath: 'inset(0 100% 0 0)'},
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 86%',
            end: 'top 32%',
            scrub: 0.6,
          },
        },
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative inline-block">
      <Tag className={`relative ${className}`}>
        <span aria-hidden="true" className="stroke-text-outline block select-none">
          {text}
        </span>
        <span
          ref={fillRef}
          className="stroke-text-fill absolute inset-0 block"
          style={{clipPath: 'inset(0 100% 0 0)'}}
        >
          {text}
        </span>
      </Tag>
    </div>
  );
};

/**
 * Magnetic hover + tap ripple button (desktop magnetic pull, mobile ripple wave).
 */
interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [ripple, setRipple] = useState<{x: number; y: number; key: number} | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (prefersReducedMotion()) return;
    const btn = btnRef.current;
    if (!btn || !window.matchMedia('(hover: hover)').matches) return;
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (btn && !prefersReducedMotion()) {
      const rect = btn.getBoundingClientRect();
      setRipple({x: e.clientX - rect.left, y: e.clientY - rect.top, key: Date.now()});
      window.setTimeout(() => setRipple(null), 580);
    }
    onClick?.(e);
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      className={`group relative overflow-hidden transition-transform duration-200 ease-out active:scale-[0.97] ${className}`}
      {...rest}
    >
      {ripple && (
        <span
          key={ripple.key}
          className="btn-ripple-wave"
          style={{left: `${ripple.x}px`, top: `${ripple.y}px`}}
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};

const CUBE_FACES = [
  {
    label: 'Seller Central',
    transform: 'rotateX(-8deg) rotateY(0deg)',
    faceClass: 'iso-face-front',
    Icon: Store,
  },
  {
    label: 'Customer Messages',
    transform: 'rotateX(-8deg) rotateY(-90deg)',
    faceClass: 'iso-face-right',
    Icon: MessageSquare,
  },
  {
    label: 'FBA Inventory',
    transform: 'rotateX(-8deg) rotateY(-180deg)',
    faceClass: 'iso-face-back',
    Icon: Package,
  },
  {
    label: 'Account Health',
    transform: 'rotateX(-8deg) rotateY(-270deg)',
    faceClass: 'iso-face-left',
    Icon: ShieldCheck,
  },
  {
    label: 'PPC Check',
    transform: 'rotateX(-90deg) rotateY(-360deg)',
    faceClass: 'iso-face-top',
    Icon: BarChart3,
  },
  {
    label: 'Sheet Updates',
    transform: 'rotateX(90deg) rotateY(-360deg)',
    faceClass: 'iso-face-bottom',
    Icon: FileSpreadsheet,
  },
] as const;

/**
 * Solid yellow rotating 3D cube (desktop only) with a synchronized 2-word label
 * rendered cleanly above the cube — advances once per second and pauses on hover.
 */
export const IsometricShape: React.FC<{cubeRef?: React.RefObject<HTMLDivElement | null>}> = ({
  cubeRef,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CUBE_FACES.length);
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = CUBE_FACES[activeIdx];

  return (
    <div
      className="flex flex-col items-center gap-6 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Max 2-word synced label above the cube */}
      <div className="min-h-[34px] flex items-center justify-center">
        <span
          key={current.label}
          className="animate-role-swap font-display font-bold text-sm uppercase tracking-[0.12em] text-[#202020] bg-[#facc15] px-4 py-1.5 rounded-full shadow-md whitespace-nowrap"
        >
          {current.label}
        </span>
      </div>

      <div className="iso-scene mx-auto" aria-hidden="true">
        <div
          ref={cubeRef}
          className="iso-cube"
          style={{
            transform: current.transform,
            transition: prefersReducedMotion()
              ? 'none'
              : 'transform 620ms cubic-bezier(0.65, 0, 0.35, 1)',
          }}
        >
          {CUBE_FACES.map(({label, faceClass, Icon}) => (
            <div key={label} className={`iso-face ${faceClass}`} title={label}>
              <Icon className="w-14 h-14 text-[#202020]" strokeWidth={2} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
