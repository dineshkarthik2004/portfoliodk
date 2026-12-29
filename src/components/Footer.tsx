import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0A] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
        <div>
          <p className="font-display text-base font-semibold text-[#F5F5F5]">
            {PROFILE.name}
            <span className="text-[#F59E0B]">.</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#A1A1AA]">
          <a href="#work" className="transition-colors hover:text-[#F5F5F5]">
            Work
          </a>
          <a href="#awards" className="transition-colors hover:text-[#F5F5F5]">
            Awards
          </a>
          <a href="#services" className="transition-colors hover:text-[#F5F5F5]">
            Services
          </a>
          <a href="#workflow" className="transition-colors hover:text-[#F5F5F5]">
            Workflow
          </a>
          <a href="#contact" className="transition-colors hover:text-[#F5F5F5]">
            Contact
          </a>
          <a
            href="#top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#F5F5F5] transition-colors hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/[0.05] px-5 pt-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#52525B] sm:px-8 lg:px-10">
        © {new Date().getFullYear()} {PROFILE.name} · Shot on iPhone. Built for Brands.
      </div>
    </footer>
  );
};
