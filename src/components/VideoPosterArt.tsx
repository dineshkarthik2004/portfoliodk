import React from 'react';
import type { VideoProject } from '../data/videos';

interface VideoPosterArtProps {
  project: VideoProject;
  compact?: boolean;
}

/**
 * High-craft cinematic poster artwork rendered as a crisp fallback whenever a
 * real thumbnail image isn't provided (or fails to load). Uses warm amber +
 * obsidian A24-inspired lighting, subtle viewfinder guides, and project-specific
 * visual motifs so the portfolio always looks studio-grade.
 */
export const VideoPosterArt: React.FC<VideoPosterArtProps> = ({
  project,
  compact = false,
}) => {
  const isVertical = project.aspectRatio === '9:16';

  const gradientById: Record<string, string> = {
    'showreel-2026':
      'radial-gradient(circle at 72% 35%, rgba(245,158,11,0.30) 0%, rgba(120,53,15,0.16) 36%, rgba(10,10,10,1) 78%)',
    'artisan-espresso-reel':
      'radial-gradient(circle at 50% 40%, rgba(217,119,6,0.34) 0%, rgba(120,53,15,0.18) 38%, rgba(12,12,12,1) 82%)',
    'noir-audio-launch':
      'radial-gradient(circle at 28% 28%, rgba(245,158,11,0.22) 0%, rgba(39,39,42,0.35) 40%, rgba(10,10,10,1) 80%)',
    'streetwear-drop-reel':
      'radial-gradient(circle at 50% 18%, rgba(251,191,36,0.26) 0%, rgba(39,39,42,0.28) 42%, rgba(10,10,10,1) 80%)',
    'hyderabad-launch-aftermovie':
      'radial-gradient(ellipse at 50% 100%, rgba(245,158,11,0.32) 0%, rgba(146,64,14,0.14) 38%, rgba(10,10,10,1) 76%)',
    'iron-discipline-reel':
      'radial-gradient(circle at 70% 25%, rgba(245,158,11,0.28) 0%, rgba(24,24,27,0.45) 45%, rgba(10,10,10,1) 82%)',
    'log-to-cinema-grade':
      'linear-gradient(90deg, rgba(63,63,70,0.42) 0%, rgba(39,39,42,0.38) 49.7%, rgba(245,158,11,0.32) 50.3%, rgba(18,12,6,0.96) 100%)',
  };

  const bgStyle =
    gradientById[project.id] ||
    'radial-gradient(circle at 60% 35%, rgba(245,158,11,0.22) 0%, rgba(14,14,14,1) 78%)';

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0E0E0E]"
      style={{ backgroundImage: bgStyle }}
      aria-hidden="true"
    >
      {/* Subtle architectural grid / matte texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: isVertical ? '42px 42px' : '56px 56px',
        }}
      />

      {/* Project-specific visual motif */}
      {project.id === 'log-to-cinema-grade' && (
        <>
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#F5F5F5]/70 shadow-[0_0_16px_rgba(245,158,11,0.45)]" />
          <div className="absolute left-[14%] top-[24%] rounded-sm border border-white/15 bg-black/40 px-2 py-1 font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] backdrop-blur-sm">
            APPLE LOG
          </div>
          <div className="absolute right-[14%] top-[24%] rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-2 py-1 font-mono text-[10px] tracking-[0.18em] text-[#FBBF24] backdrop-blur-sm">
            GRADED
          </div>
          <svg
            viewBox="0 0 400 160"
            className="absolute inset-x-0 bottom-0 h-[55%] w-full opacity-55"
            preserveAspectRatio="none"
          >
            <path
              d="M0 130 Q 80 108 160 122 T 320 98 T 400 112 L 400 160 L 0 160 Z"
              fill="rgba(0,0,0,0.55)"
            />
            <circle cx="290" cy="74" r="32" fill="rgba(245,158,11,0.28)" />
            <circle cx="110" cy="74" r="28" fill="rgba(161,161,170,0.18)" />
          </svg>
        </>
      )}

      {project.id === 'showreel-2026' && (
        <svg
          viewBox="0 0 600 340"
          className="absolute inset-0 h-full w-full opacity-45"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="420"
            cy="145"
            r="118"
            fill="none"
            stroke="rgba(245,158,11,0.35)"
            strokeWidth="1"
          />
          <circle
            cx="420"
            cy="145"
            r="78"
            fill="none"
            stroke="rgba(245,245,245,0.16)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle cx="420" cy="145" r="26" fill="rgba(245,158,11,0.14)" />
          <line x1="0" y1="262" x2="600" y2="262" stroke="rgba(255,255,255,0.08)" />
        </svg>
      )}

      {project.id === 'hyderabad-launch-aftermovie' && (
        <svg
          viewBox="0 0 600 340"
          className="absolute inset-0 h-full w-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
        >
          <polygon points="150,0 260,340 60,340" fill="rgba(245,158,11,0.10)" />
          <polygon points="300,0 440,340 160,340" fill="rgba(251,191,36,0.13)" />
          <polygon points="450,0 540,340 340,340" fill="rgba(245,158,11,0.09)" />
          <rect x="0" y="285" width="600" height="55" fill="rgba(0,0,0,0.45)" />
        </svg>
      )}

      {project.id === 'noir-audio-launch' && (
        <svg
          viewBox="0 0 600 340"
          className="absolute inset-0 h-full w-full opacity-50"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect
            x="170"
            y="80"
            width="260"
            height="180"
            rx="18"
            fill="none"
            stroke="rgba(245,245,245,0.12)"
            strokeWidth="1"
          />
          <circle
            cx="300"
            cy="170"
            r="68"
            fill="rgba(10,10,10,0.65)"
            stroke="rgba(245,158,11,0.35)"
            strokeWidth="1.5"
          />
          <circle
            cx="300"
            cy="170"
            r="38"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
        </svg>
      )}

      {(project.id === 'artisan-espresso-reel' ||
        project.id === 'streetwear-drop-reel' ||
        project.id === 'iron-discipline-reel') && (
        <svg
          viewBox="0 0 360 640"
          className="absolute inset-0 h-full w-full opacity-45"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="180"
            cy="255"
            r="128"
            fill="none"
            stroke="rgba(245,158,11,0.22)"
            strokeWidth="1"
          />
          <circle
            cx="180"
            cy="255"
            r="84"
            fill="none"
            stroke="rgba(245,245,245,0.12)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          {project.id === 'streetwear-drop-reel' && (
            <>
              <line x1="88" y1="0" x2="88" y2="640" stroke="rgba(255,255,255,0.06)" />
              <line x1="272" y1="0" x2="272" y2="640" stroke="rgba(255,255,255,0.06)" />
            </>
          )}
          {project.id === 'iron-discipline-reel' && (
            <>
              <line x1="40" y1="420" x2="320" y2="120" stroke="rgba(245,158,11,0.18)" strokeWidth="2" />
              <line x1="90" y1="460" x2="340" y2="180" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
            </>
          )}
        </svg>
      )}

      {/* Cinema viewfinder corner marks */}
      {!compact && (
        <>
          <span className="absolute left-3.5 top-3.5 h-3 w-3 border-l border-t border-white/25" />
          <span className="absolute right-3.5 top-3.5 h-3 w-3 border-r border-t border-white/25" />
          <span className="absolute bottom-3.5 left-3.5 h-3 w-3 border-b border-l border-white/25" />
          <span className="absolute bottom-3.5 right-3.5 h-3 w-3 border-b border-r border-white/25" />
        </>
      )}

      {/* Subtle bottom-left editorial slate watermark (clear of center play button & top pills) */}
      {!compact && (
        <div className="absolute bottom-4 left-5 right-16 z-10 text-left">
          <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#FBBF24]/75">
            {project.aspectRatio === '9:16' ? 'VERTICAL SLATE' : 'CINEMA SLATE'} · 4K
          </p>
          <p className="mt-1 truncate font-display text-sm font-medium tracking-tight text-[#F5F5F5]/45 sm:text-base">
            {project.client}
          </p>
        </div>
      )}

      {/* Bottom vignette for crisp text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/92 via-[#0A0A0A]/25 to-[#0A0A0A]/30" />
    </div>
  );
};
