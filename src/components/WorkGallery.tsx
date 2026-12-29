import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { DRIVE_SUBFOLDERS, GOOGLE_DRIVE_FOLDER_URL } from '../data/profile';
import {
  VIDEO_CATEGORIES,
  VIDEOS,
  type VideoCategory,
  type VideoProject,
} from '../data/videos';
import { VideoCard } from './VideoCard';

interface WorkGalleryProps {
  onSelectVideo: (project: VideoProject) => void;
}

export const WorkGallery: React.FC<WorkGalleryProps> = ({ onSelectVideo }) => {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('All');

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return VIDEOS;
    return VIDEOS.filter((video) => video.category === activeCategory);
  }, [activeCategory]);

  const landscapeVideos = useMemo(
    () => filteredVideos.filter((v) => v.aspectRatio === '16:9'),
    [filteredVideos]
  );

  const verticalVideos = useMemo(
    () => filteredVideos.filter((v) => v.aspectRatio === '9:16'),
    [filteredVideos]
  );

  return (
    <section
      id="work"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F59E0B]">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
              Crafted to hold attention.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Real edited videos pulled straight from my Google Drive—covering{' '}
              <span className="text-[#F5F5F5]">Digital Marketing Reels</span>,{' '}
              <span className="text-[#F5F5F5]">Event Reels</span>, and creative mobile
              cuts in their native 9:16 and 16:9 framing.
            </p>
          </motion.div>

          <a
            href={GOOGLE_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-2.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#F59E0B]/50 hover:text-[#F5F5F5]"
          >
            <FolderOpen className="h-4 w-4 text-[#F59E0B]" />
            Full Drive Archive
            <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F59E0B]" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-5"
          role="tablist"
          aria-label="Filter videos by category"
        >
          {VIDEO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? VIDEOS.length
                : VIDEOS.filter((v) => v.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive ? 'text-[#0A0A0A]' : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#F59E0B]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {category}
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-[#0A0A0A]/75' : 'text-[#71717A]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Aspect-ratio-aware gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 space-y-12"
          >
            {/* Widescreen 16:9 Films */}
            {landscapeVideos.length > 0 && (
              <div>
                {activeCategory === 'All' && (
                  <div className="mb-5 flex items-center justify-between">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                      Widescreen Cinema · 16:9
                    </p>
                    <span className="font-mono text-[11px] text-[#52525B]">
                      {landscapeVideos.length} film
                    </span>
                  </div>
                )}
                <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6">
                  {landscapeVideos.map((project, idx) => (
                    <VideoCard
                      key={project.id}
                      project={project}
                      onSelect={onSelectVideo}
                      index={idx}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Vertical 9:16 Reels & Shorts */}
            {verticalVideos.length > 0 && (
              <div>
                {activeCategory === 'All' && (
                  <div className="mb-5 flex items-center justify-between">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                      Vertical Reels &amp; Shorts · 9:16
                    </p>
                    <span className="font-mono text-[11px] text-[#52525B]">
                      {verticalVideos.length} reels
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {verticalVideos.map((project, idx) => (
                    <VideoCard
                      key={project.id}
                      project={project}
                      onSelect={onSelectVideo}
                      index={idx}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Full Drive Subfolder Archive Strip */}
        <div className="mt-14 rounded-2xl border border-white/[0.08] bg-[#141414] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F59E0B]">
                Complete Google Drive Archive
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F5F5]">
                Explore all 56 edited videos by folder
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {DRIVE_SUBFOLDERS.map((folder) => (
                <a
                  key={folder.href}
                  href={folder.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#1C1C1C] px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#F59E0B]/60 hover:bg-[#F59E0B] hover:text-[#0A0A0A]"
                >
                  <span>{folder.label}</span>
                  <span className="font-mono text-[10px] text-[#A1A1AA] group-hover:text-[#0A0A0A]/75">
                    {folder.count}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A] group-hover:text-[#0A0A0A]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
