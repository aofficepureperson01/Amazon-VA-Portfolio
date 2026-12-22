import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Maximize2, Minimize2, Pause, Play, Volume2, VolumeX, X} from 'lucide-react';

interface DualVideoCardProps {
  id: string;
  src: string;
  poster?: string;
  label: string;
  title: string;
  shortTitle?: string;
  is16x9?: boolean;
  isUnmuted: boolean;
  onToggleSound: (id: string) => void;
}

/**
 * Landscape (16:9) stacked video card with reliable desktop & mobile autoplay:
 * - Short title placed cleanly ABOVE the video frame (never overlapping video text)
 * - Uses a lightweight blurred poster image behind non-16:9 videos (avoids duplicate
 *   video decoders stalling desktop Chromium)
 * - Explicitly sets DOM muted/defaultMuted flags + autoPlay + preload="auto"
 * - Full-screen Expand / Zoom Out modal rendered via createPortal to document.body
 *   so it is never trapped inside clip-path/transform wrappers
 */
export const DualVideoCard: React.FC<DualVideoCardProps> = ({
  id,
  src,
  poster,
  label,
  title,
  shortTitle,
  is16x9 = true,
  isUnmuted,
  onToggleSound,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const [inView, setInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [modalMuted, setModalMuted] = useState(!isUnmuted);
  const [modalPlaying, setModalPlaying] = useState(true);

  const attemptPlay = useCallback(
    (forceMuted = false) => {
      const main = videoRef.current;
      if (!main) return;

      const shouldMute = forceMuted || !isUnmuted;
      main.defaultMuted = true;
      main.muted = shouldMute;

      const promise = main.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // If desktop browser blocks unmuted autoplay, retry silently muted
            if (!main.muted) {
              main.muted = true;
              main
                .play()
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false));
            } else {
              setIsPlaying(false);
            }
          });
      }
    },
    [isUnmuted],
  );

  // Ensure DOM muted property stays strictly synced on initial mount & audio toggle
  useEffect(() => {
    const main = videoRef.current;
    if (!main) return;
    main.defaultMuted = true;
    main.muted = !isUnmuted;
    // If user clicks Sound On while video is visible, play smoothly via the user gesture
    if (isUnmuted && inView && !expanded) {
      setUserPaused(false);
      main
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [isUnmuted, inView, expanded]);

  // Observe visibility with generous margin & immediate mount check for desktop & mobile
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
      setInView(true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      {threshold: 0.05, rootMargin: '120px 0px 120px 0px'},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const main = videoRef.current;
    if (!main) return;

    if (inView && !userPaused && !expanded) {
      attemptPlay(!isUnmuted);
    } else if (!main.paused) {
      main.pause();
      setIsPlaying(false);
    }
  }, [inView, userPaused, expanded, isUnmuted, attemptPlay]);

  // Keep modal keyboard Escape close & body scroll lock
  useEffect(() => {
    if (!expanded) return;
    setModalMuted(!isUnmuted);
    setModalPlaying(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [expanded, isUnmuted]);

  const handleTogglePlay = () => {
    const main = videoRef.current;
    if (!main) return;

    if (main.paused) {
      setUserPaused(false);
      attemptPlay(false);
    } else {
      setUserPaused(true);
      main.pause();
      setIsPlaying(false);
    }
  };

  const handleOpenFullscreen = () => {
    setExpanded(true);
  };

  const handleCloseFullscreen = () => {
    setExpanded(false);
  };

  const toggleModalPlay = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setModalPlaying(true))
        .catch(() => {});
    } else {
      v.pause();
      setModalPlaying(false);
    }
  };

  const toggleModalMute = () => {
    const next = !modalMuted;
    setModalMuted(next);
    if (modalVideoRef.current) {
      modalVideoRef.current.muted = next;
      if (!next && modalVideoRef.current.paused) {
        modalVideoRef.current
          .play()
          .then(() => setModalPlaying(true))
          .catch(() => {});
      }
    }
  };

  return (
    <div className="w-full space-y-2.5">
      {/* Short title ABOVE the video frame */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#ea2804] shrink-0">
            {label}
          </span>
          {shortTitle && (
            <>
              <span aria-hidden="true" className="text-[#202020]/30 shrink-0">
                ·
              </span>
              <h3 className="font-display font-bold text-sm sm:text-base text-[#202020] truncate">
                {shortTitle}
              </h3>
            </>
          )}
        </div>
      </div>

      {/* Landscape 16:9 video card */}
      <div
        ref={containerRef}
        className={`relative w-full aspect-video rounded-[16px] overflow-hidden border border-[#ea2804] bg-[#202020] shadow-md flex flex-col justify-end transition-shadow duration-300 ${
          isPlaying ? 'video-playing-border' : ''
        }`}
      >
        {/* Lightweight blurred backdrop for non-16:9 videos (prevents dual decoder lock on desktop) */}
        {!is16x9 && poster ? (
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-65 pointer-events-none select-none"
          />
        ) : !is16x9 ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#2d1638] via-[#202020] to-[#ea2804]/30 pointer-events-none"
          />
        ) : null}

        {/* Primary crisp video — autoplays smoothly on both desktop & mobile */}
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          preload="auto"
          autoPlay
          playsInline
          muted
          loop
          onClick={handleTogglePlay}
          onCanPlay={() => {
            if (inView && !userPaused && !expanded && videoRef.current?.paused) {
              attemptPlay(!isUnmuted);
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="absolute inset-0 w-full h-full object-contain cursor-pointer"
          aria-label={title}
        />

        {/* Top-right Zoom / Expand button */}
        <button
          type="button"
          onClick={handleOpenFullscreen}
          aria-label={`Zoom in ${title}`}
          className="absolute top-2.5 right-2.5 z-10 h-8 px-2.5 rounded-full bg-black/65 hover:bg-[#ea2804] border border-white/30 text-white text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Expand</span>
        </button>

        {/* Bottom accessible status & Sound On / Play controls */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-3 py-2.5 bg-gradient-to-t from-black/82 via-black/42 to-transparent">
          <span className="text-[11px] font-mono-tech font-semibold text-[#f9f7f3] truncate">
            {isPlaying ? (isUnmuted ? 'Audio On' : 'Muted · Autoplay') : 'Paused'}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSound(id)}
              aria-label={isUnmuted ? `Mute ${title}` : `Turn sound on for ${title}`}
              className={`h-8 px-2.5 rounded-full border text-[11px] font-semibold flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                isUnmuted
                  ? 'bg-[#ea2804] border-[#ea2804] text-white'
                  : 'bg-black/65 hover:bg-black/90 border-white/30 text-white'
              }`}
            >
              {isUnmuted ? (
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{isUnmuted ? 'Mute' : 'Sound On'}</span>
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
              className="w-8 h-8 rounded-full bg-[#f9f7f3] hover:bg-[#ea2804] hover:text-white text-[#202020] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen Lightbox Player Modal — portaled to body so clip-path never traps it */}
      {expanded &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            onClick={handleCloseFullscreen}
          >
            <div
              className="w-full max-w-[980px] rounded-[20px] bg-[#202020] border border-[#ea2804]/70 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-white/12">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#f4a8a0]">
                    {label}
                  </p>
                  <h4 className="font-display font-bold text-sm sm:text-lg text-[#f9f7f3] truncate">
                    {title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleCloseFullscreen}
                  aria-label="Zoom out and close video"
                  className="h-9 px-3 rounded-full border border-white/30 bg-white/10 hover:bg-[#ea2804] hover:border-[#ea2804] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                >
                  <Minimize2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Zoom Out</span>
                  <X className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center">
                <video
                  ref={modalVideoRef}
                  src={src}
                  poster={poster}
                  autoPlay
                  playsInline
                  muted={modalMuted}
                  loop
                  onClick={toggleModalPlay}
                  onPlay={() => setModalPlaying(true)}
                  onPause={() => setModalPlaying(false)}
                  className="w-full max-h-[70vh] object-contain cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#0f0f0f]">
                <span className="text-xs font-mono-tech text-[#f9f7f3]/80">
                  {modalPlaying ? (modalMuted ? 'Muted · Playing' : 'Audio On') : 'Paused'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleModalMute}
                    className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {modalMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{modalMuted ? 'Sound On' : 'Mute'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleModalPlay}
                    className="px-3.5 py-2 rounded-full bg-[#ea2804] hover:bg-[#c72103] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {modalPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{modalPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseFullscreen}
                    className="px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Minimize2 className="w-4 h-4" />
                    <span>Close</span>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
