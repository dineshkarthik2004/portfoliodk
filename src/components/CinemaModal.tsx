import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Film, X } from 'lucide-react';
import {
  getDrivePreviewUrl,
  getDriveViewUrl,
  type VideoProject,
} from '../data/videos';
import { GOOGLE_DRIVE_FOLDER_URL } from '../data/profile';

interface CinemaModalProps {
  project: VideoProject | null;
  onClose: () => void;
}

export const CinemaModal: React.FC<CinemaModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const previewUrl = project ? getDrivePreviewUrl(project.driveFileId) : null;
  const viewUrl = project ? getDriveViewUrl(project.driveFileId) : GOOGLE_DRIVE_FOLDER_URL;
  const isVertical = project?.aspectRatio === '9:16';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-xl sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/80"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#F59E0B]" />
                  <p className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    {project.category} · {project.aspectRatio}
                  </p>
                </div>
              <button
                type="button"
                onClick={onClose}
                className="ml-4 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1A1A1A] text-[#F5F5F5] transition-colors hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
                aria-label="Close video modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              {/* Player stage */}
              <div className="flex items-center justify-center bg-[#070707] p-4 sm:p-6 lg:col-span-8">
                <div
                  className={`relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0E0E0E] ${
                    isVertical ? 'aspect-[9/16] max-h-[66vh] max-w-[340px]' : 'aspect-video'
                  }`}
                >
                  {project.localVideoUrl ? (
                    <video
                      src={project.localVideoUrl}
                      poster={project.thumbnailUrl}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full bg-black object-contain"
                    />
                  ) : previewUrl ? (
                    <iframe
                      src={previewUrl}
                      title={project.title}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#0E0E0E] p-6 text-center">
                      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#F59E0B]">
                        <Film className="h-5 w-5" />
                      </span>
                      <a
                        href={GOOGLE_DRIVE_FOLDER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FBBF24]"
                      >
                        Open Drive Folder
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Metadata panel */}
              <div className="flex flex-col justify-between border-t border-white/[0.08] bg-[#141414] p-6 lg:col-span-4 lg:border-l lg:border-t-0">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B]">
                    {project.client} · {project.year}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#F5F5F5]">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>

                  <dl className="mt-6 space-y-4 border-t border-white/[0.08] pt-5 text-sm">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                        Role
                      </dt>
                      <dd className="mt-1 font-medium text-[#F5F5F5]">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                        Tools &amp; Gear
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-white/[0.08] bg-[#1C1C1C] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                          >
                            {tool}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                        Source
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={viewUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F59E0B] hover:text-[#FBBF24]"
                        >
                          Open original file on Google Drive
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-col gap-2.5 pt-4">
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F59E0B]"
                  >
                    Book a Similar Project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-white/10 py-2.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F5]"
                  >
                    Close Preview (Esc)
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
