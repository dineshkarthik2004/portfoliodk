import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const About: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={`${PROFILE.name} — Video Editor and Mobile Filmmaker`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(245,158,11,0.18),rgba(14,14,14,1)_75%)] p-8 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-[#1C1C1C] text-[#F59E0B]">
                      <Camera className="h-7 w-7" />
                    </span>
                    <p className="mt-5 font-display text-lg font-semibold text-[#F5F5F5]">
                      Portrait Placeholder
                    </p>
                    <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#A1A1AA]">
                      Drop your photo at{' '}
                      <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[10px] text-[#FBBF24]">
                        public/images/portrait-placeholder.jpg
                      </code>{' '}
                      to update this frame.
                    </p>
                  </div>
                )}

                {/* Subtle editorial vignette & viewfinder badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0A0A]/75 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                      <MapPin className="h-3 w-3 text-[#F59E0B]" />
                      {PROFILE.location}
                    </p>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B] shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
                </div>
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] lg:text-left">
              Editorial stand-in · Replace with your portrait in public/images/
            </p>
          </motion.div>

          {/* Bio & Stats column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F59E0B]">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
              Passionate about frames that make people pause.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {PROFILE.extendedBio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Work Experience Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.experience.map((exp) => (
                <div
                  key={exp.title}
                  className="rounded-xl border border-white/[0.08] bg-[#141414] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
                      {exp.title}
                    </h3>
                    <span className="rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#FBBF24]">
                      {exp.count}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                    {exp.focus}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
                    {exp.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-white/[0.06] pt-3">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-[#D4D4D8]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Stats grid */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.06] bg-[#141414] p-4"
                >
                  <p className="font-display text-2xl font-bold tracking-tight text-[#F59E0B] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#F5F5F5]">{stat.label}</p>
                  {stat.note && (
                    <p className="mt-1 font-mono text-[10px] text-[#71717A]">{stat.note}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
