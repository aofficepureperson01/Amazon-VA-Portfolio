import React, {useEffect, useRef, useState} from 'react';
import {Pause, Play, Video, Volume2, VolumeX} from 'lucide-react';

interface MediaPlayerProps {
  src: string | null;
  poster?: string | null;
  stepLabel: string;
  title: string;
  description: string;
  aspectClass?: string;
  autoPlayMuted?: boolean;
  loop?: boolean;
  showSoundLabel?: boolean;
  fitMode?: 'contain' | 'cover';
}

export const MediaPlayer: React.FC<MediaPlayerProps> = ({
  src,
  poster,
  stepLabel,
  title,
  description,
  aspectClass = 'aspect-[16/9]',
  autoPlayMuted = false,
  loop = false,
  showSoundLabel = false,
  fitMode = 'contain',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(!autoPlayMuted);

  const showRealVideo = Boolean(src) && !hasError;

  useEffect(() => {
    setHasError(false);
  }, [src]);

  // Observe viewport visibility so video plays only while visible and pauses off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      {threshold: 0.28},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showRealVideo || !videoRef.current) return;
    if (inView && !userPaused) {
      videoRef.current.muted = isMuted;
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          if (!videoRef.current) return;
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    } else if (!inView && !videoRef.current.paused) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [showRealVideo, inView, userPaused, isMuted]);

  const togglePlay = () => {
    if (showRealVideo && videoRef.current) {
      if (videoRef.current.paused) {
        setUserPaused(false);
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setUserPaused(true);
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (showRealVideo && videoRef.current) {
      const next = !isMuted;
      videoRef.current.muted = next;
      setIsMuted(next);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-[16px] bg-[#0f0f0f] border border-white/15 ${aspectClass} flex flex-col justify-between shadow-lg transition-shadow duration-300 ${
        isPlaying ? 'video-playing-border' : ''
      }`}
    >
      {showRealVideo ? (
        <video
          ref={videoRef}
          src={src ?? undefined}
          poster={poster ?? undefined}
          preload="metadata"
          playsInline
          muted={isMuted}
          loop={loop}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 w-full h-full ${
            fitMode === 'cover' ? 'object-cover' : 'object-contain'
          } bg-[#0f0f0f]`}
          aria-label={title}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          {poster ? (
            <img
              src={poster}
              alt={`${title} poster preview`}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
          ) : null}
          <div className="relative z-10 flex flex-col items-center gap-2.5 max-w-[34ch]">
            <div className="w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center">
              <Video className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <p className="font-display font-semibold text-base text-white">{title}</p>
            <p className="text-xs text-[#f3f0e8]/80 leading-relaxed">{description}</p>
          </div>
        </div>
      )}

      {/* Top subtle metadata bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3 pb-6 text-xs font-mono-tech font-semibold uppercase tracking-wide text-[#f9f7f3] bg-gradient-to-b from-black/70 to-transparent pointer-events-none">
        <span>{stepLabel}</span>
        {!showRealVideo && <span>Awaiting Upload</span>}
      </div>

      {/* Bottom playback & visible sound toggle controls */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 py-3 bg-gradient-to-t from-black/82 via-black/42 to-transparent">
        <span className="text-xs font-mono-tech font-semibold text-[#f9f7f3] truncate">
          {showRealVideo
            ? isPlaying
              ? isMuted
                ? 'Muted · Autoplay'
                : 'Audio On'
              : 'Paused'
            : 'Video ready'}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? `Turn sound on for ${title}` : `Mute ${title}`}
            className={`${
              showSoundLabel ? 'px-3.5 h-10 sm:h-9 gap-1.5 text-xs font-semibold' : 'w-10 h-10 sm:w-9 sm:h-9'
            } rounded-full bg-black/65 hover:bg-black/90 border border-white/30 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ea2804] whitespace-nowrap cursor-pointer`}
          >
            {isMuted ? <VolumeX className="w-4 h-4 shrink-0" /> : <Volume2 className="w-4 h-4 shrink-0" />}
            {showSoundLabel && <span>{isMuted ? 'Sound On' : 'Mute'}</span>}
          </button>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-[#ea2804] hover:bg-[#c72103] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
