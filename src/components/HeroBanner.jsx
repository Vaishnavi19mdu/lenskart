import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Ruler,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/editorial.js';

export default function HeroBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRefs = useRef({});

  const slide = HERO_SLIDES[index];
  const hasVideo = Boolean(slide.video);

  // Sync play/pause & mute on active video element
  useEffect(() => {
    HERO_SLIDES.forEach((s, i) => {
      const el = videoRefs.current[s.id];
      if (!el) return;
      el.muted = muted;
      if (i === index && !paused) {
        el.play().catch(() => {
          // Autoplay may be blocked by browser policy until user interaction
        });
      } else {
        el.pause();
      }
    });
  }, [index, paused, muted]);

  // Auto-advance image slides; video slides stay on the campaign film unless user skips
  useEffect(() => {
    if (paused || hasVideo) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, hasVideo, index]);

  const prev = () => setIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section
      id="top"
      className="relative h-screen max-h-[100dvh] min-h-[540px] w-full overflow-hidden bg-black text-white"
    >
      {/* Background slides — real Lenskart hero videos with poster fallback */}
      {HERO_SLIDES.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {s.video ? (
              <video
                ref={(node) => {
                  if (node) videoRefs.current[s.id] = node;
                }}
                src={s.video}
                poster={s.image}
                autoPlay={i === 0}
                muted={muted}
                loop
                playsInline
                preload={i === 0 ? 'auto' : 'metadata'}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <img
                src={s.image}
                alt={s.title}
                style={{ objectPosition: s.objectPosition || 'center' }}
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />
          </div>
        );
      })}

      {/* Content — cleanly proportioned to fit entirely inside desktop viewports */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 sm:px-8 lg:px-12 pt-[84px] pb-7 sm:pb-9 lg:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl xl:max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
              {slide.eyebrow}
            </p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl xl:text-[58px] font-medium leading-[1.04] tracking-[-0.02em]">
              {slide.title}
            </h1>
            <p className="mt-3 max-w-lg text-[14px] sm:text-[15px] text-white/85 leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to={slide.ctaLink}
                className="inline-flex items-center gap-2 bg-white text-black px-5 sm:px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-200 transition-colors"
              >
                {slide.ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={slide.secondaryLink}
                className="inline-flex items-center gap-2 border border-white/60 bg-black/25 backdrop-blur-[2px] text-white px-5 sm:px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-colors"
              >
                {slide.secondaryLabel}
              </Link>
            </div>
          </div>

          {/* Floating FrameFit Prompt Card */}
          <Link
            to="/framefit"
            className="hidden sm:flex items-center gap-3.5 bg-white text-[#111111] px-4 py-3.5 shadow-2xl border border-black/10 hover:translate-y-[-2px] transition-transform max-w-[290px]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-black text-white">
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                Signature Tool
              </p>
              <p className="text-[13px] font-semibold leading-snug">FrameFit — Find Your Size</p>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto shrink-0" />
          </Link>
        </div>

        {/* Bottom Controls */}
        <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-[2px] transition-all ${
                  i === index ? 'w-12 bg-white' : 'w-6 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {hasVideo && (
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute video' : 'Mute video'}
                className="h-9 w-9 border border-white/35 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play video' : 'Pause video'}
              className="h-9 w-9 border border-white/35 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="h-9 w-9 border border-white/35 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="h-9 w-9 border border-white/35 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
