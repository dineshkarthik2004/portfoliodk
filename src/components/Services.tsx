import React from 'react';
import { motion } from 'framer-motion';
import { Check, Palette, Scissors, Smartphone, Zap } from 'lucide-react';
import { PROFILE, type ServiceItem } from '../data/profile';

const ICON_MAP: Record<ServiceItem['icon'], React.FC<{ className?: string }>> = {
  smartphone: Smartphone,
  scissors: Scissors,
  palette: Palette,
  zap: Zap,
};

export const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F59E0B]">
              Services &amp; Value
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
              Agency-level video.
              <br className="hidden sm:block" /> Zero production drag.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Lean mobile shoots combined with disciplined post-production—built for brands
            that need sharper content, faster turnaround, and consistent visual quality.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROFILE.services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] p-7 transition-all duration-300 hover:border-[#F59E0B]/40 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#1C1C1C] text-[#F59E0B] transition-colors group-hover:border-[#F59E0B]/50 group-hover:bg-[#F59E0B]/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] text-[#52525B]">
                      {service.number}
                    </span>
                  </div>

                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B]/90">
                    {service.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#1A1A1A] px-3 py-1 text-xs text-[#D4D4D8]"
                    >
                      <Check className="h-3 w-3 text-[#F59E0B]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
