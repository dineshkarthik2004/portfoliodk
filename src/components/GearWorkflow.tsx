import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mic, MonitorPlay, Move, Smartphone } from 'lucide-react';
import { PROFILE, type GearItem } from '../data/profile';

const CATEGORY_ICON: Record<GearItem['category'], React.FC<{ className?: string }>> = {
  Capture: Smartphone,
  Stabilization: Move,
  Audio: Mic,
  'Edit & Grade': MonitorPlay,
};

export const GearWorkflow: React.FC = () => {
  return (
    <section
      id="workflow"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Part 1: 4-Step Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F59E0B]">
            Workflow
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
            From brief to final master.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            A streamlined four-step process engineered so marketing teams and agencies
            always know what happens next.
          </p>
        </motion.div>

        <div className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROFILE.workflow.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-[#F59E0B]">
                    STEP {item.step}
                  </span>
                  {idx < PROFILE.workflow.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-[#52525B] lg:block" />
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                {item.timeline}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Part 2: Gear & Software Stack */}
        <div className="mt-20 border-t border-white/[0.06] pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F59E0B]">
                Gear &amp; Post-Production Stack
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#F5F5F5] sm:text-3xl">
                Compact kit. Cinema output.
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#A1A1AA]">
              Every piece of gear earns its place in the bag—giving me speed on location
              and finishing control in the edit suite.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.gear.map((gear, idx) => {
              const Icon = CATEGORY_ICON[gear.category];
              return (
                <motion.div
                  key={gear.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.05 }}
                  className="rounded-xl border border-white/[0.07] bg-[#141414]/80 p-5 transition-colors hover:border-white/20"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1C1C1C] text-[#F59E0B]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      {gear.category}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-lg font-semibold text-[#F5F5F5]">
                    {gear.name}
                  </h4>
                  <p className="mt-0.5 font-mono text-[11px] text-[#FBBF24]/85">
                    {gear.spec}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {gear.purpose}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
