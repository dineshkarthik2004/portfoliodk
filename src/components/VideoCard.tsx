import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import type { VideoProject } from '../data/videos';
import { VideoPosterArt } from './VideoPosterArt';

interface VideoCardProps {
  project: VideoProject;
  onSelect: (project: VideoProject) => void;
  index?: number;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  project,
  onSelect,
  index = 0,
}) => {
  const [imgError, setImgError] = useState(false);
  const isVertical = project.aspectRatio === '9:16';
  const showImage = Boolean(project.thumbnailUrl) && !imgError;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] text-left transition-all duration-300 hover:border-[#F59E0B]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        aria-label={`Open ${project.title} in cinema player`}
      >
        {/* Aspect-aware media frame */}
        <div
          className={`relative w-full overflow-hidden bg-[#0E0E0E] ${
            isVertical ? 'aspect-[9/16]' : 'aspect-video'
          }`}
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
            {showImage ? (
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <VideoPosterArt project={project} />
            )}
          </div>

          {/* Dark cinematic scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/15 to-[#0A0A0A]/25 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Top badges */}
          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/15 bg-[#0A0A0A]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] backdrop-blur-md">
              {project.category}
            </span>
            <span className="rounded-full border border-white/15 bg-[#0A0A0A]/75 px-2.5 py-1 font-mono text-[10px] text-[#D4D4D8] backdrop-blur-md">
              {project.localVideoUrl ? 'LOCAL MP4' : 'DRIVE HD'}
            </span>
          </div>

          {/* Center play trigger */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#0A0A0A]/65 text-[#F5F5F5] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-[#0A0A0A]">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>

          {/* Aspect indicator bottom-right */}
          <span className="absolute bottom-3 right-3.5 rounded border border-white/10 bg-[#0A0A0A]/70 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#A1A1AA] backdrop-blur-sm">
            {project.aspectRatio}
          </span>
        </div>

        {/* Clean card info */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#F59E0B]">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">{project.client}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] pt-3.5">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="rounded-md bg-[#1C1C1C] px-2 py-1 font-mono text-[10px] text-[#A1A1AA]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </button>
    </motion.article>
  );
};
