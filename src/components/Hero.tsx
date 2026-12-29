import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Play, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { VideoProject } from '../data/videos';
import { VideoPosterArt } from './VideoPosterArt';

interface HeroProps {
  showreel: VideoProject;
  onOpenVideo: (project: VideoProject) => void;
}

export const Hero: React.FC<HeroProps> = ({ showreel, onOpenVideo }) => {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(showreel.thumbnailUrl) && !imgError;
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle warm amber cinema wash */}
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Editorial copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#141414]/90 px-4 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F59E0B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F59E0B]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4D4D8]">
                {PROFILE.location} · {PROFILE.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.75rem] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F5F5] sm:text-6xl lg:text-[4.65rem]"
            >
              Shot on iPhone.
              <br />
              <span className="text-[#F59E0B]">Built for Brands.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              Hyderabad-based video editor specializing in{' '}
              <span className="text-[#F5F5F5]">Event Reels</span> and{' '}
              <span className="text-[#F5F5F5]">Digital Marketing Reels</span>—shot and
              edited on iPhone for local brands, weddings, and fast-moving social campaigns.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-all hover:bg-[#FBBF24]"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch My Work
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414]/80 px-7 py-3.5 text-sm font-semibold text-[#F5F5F5] backdrop-blur-sm transition-all hover:border-[#F59E0B]/60 hover:bg-[#1C1C1C]"
              >
                Book a Project
                <ArrowDownRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#F59E0B]" />
              </a>
            </motion.div>

            {/* Compact capability strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                2× Award-Winning Director · IIITDM
              </span>
              <span>iPhone 15 Pro · 4K</span>
              <span>9:16 &amp; 16:9 Social-First</span>
            </motion.div>
          </div>

          {/* Right: Interactive Showreel Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <button
              type="button"
              onClick={() => onOpenVideo(showreel)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141414] text-left shadow-2xl shadow-black/60 transition-all duration-300 hover:border-[#F59E0B]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              aria-label={`Play ${showreel.title}`}
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  {showImage ? (
                    <img
                      src={showreel.thumbnailUrl}
                      alt={showreel.title}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <VideoPosterArt project={showreel} />
                  )}
                </div>

                {/* Center play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-[#0A0A0A]/65 text-[#F5F5F5] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-[#0A0A0A]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>

                {/* Top right badge */}
                <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-[#0A0A0A]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] backdrop-blur-md">
                  Real Edit · 16:9
                </span>
              </div>

              {/* Card footer metadata */}
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#141414] px-5 py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B]">
                    Featured Reel · From Drive
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#F5F5F5]">
                    {showreel.title}
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-[#1C1C1C] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA] transition-colors group-hover:border-[#F59E0B]/40 group-hover:text-[#F5F5F5]">
                  Play Reel
                </span>
              </div>
            </button>

            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A] lg:text-right">
              Click to preview in cinema mode · No auto-play lag
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
