import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Clapperboard, Expand, Users, X } from 'lucide-react';
import { PROFILE, type ShortFilmItem, type TeamPhotoItem } from '../data/profile';

interface LightboxItem {
  src: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export const Achievements: React.FC = () => {
  const [selected, setSelected] = useState<LightboxItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const openFilm = (film: ShortFilmItem) =>
    setSelected({
      src: film.posterUrl,
      title: film.title,
      subtitle: `${film.role} · ${film.banner}`,
      description: `${film.description} Credits: ${film.credits}.`,
      badge: film.award,
    });

  const openPhoto = (photo: TeamPhotoItem) =>
    setSelected({
      src: photo.imageUrl,
      title: photo.title,
      subtitle: photo.location,
      description: photo.caption,
      badge: 'Team & Award Moment',
    });

  return (
    <section
      id="awards"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F59E0B]">
              <Award className="h-3.5 w-3.5" />
              Achievements · IIITDM Kancheepuram
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
              2× Award-Winning
              <br className="hidden sm:block" /> Short Film Director.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Before editing for brands and live events, I honed story, pacing, and direction
            by directing two award-winning short films at{' '}
            <span className="text-[#F5F5F5]">IIITDM Kancheepuram</span> with Team Skibidi
            Squad.
          </p>
        </motion.div>

        {/* Short Film Posters */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROFILE.shortFilms.map((film, idx) => (
            <motion.article
              key={film.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] transition-all duration-300 hover:border-[#F59E0B]/45"
            >
              <button
                type="button"
                onClick={() => openFilm(film)}
                className="relative block w-full overflow-hidden bg-[#090909] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                aria-label={`View full poster for ${film.title}`}
              >
                <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden p-4 sm:p-6">
                  <img
                    src={film.posterUrl}
                    alt={`${film.title} — Official Short Film Poster`}
                    loading="lazy"
                    className="h-full w-full rounded-lg object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#0A0A0A]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBBF24] backdrop-blur-md">
                    <Award className="h-3 w-3" />
                    {film.award}
                  </span>
                  <span className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0A]/75 text-[#F5F5F5] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>

              <div className="border-t border-white/[0.08] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F59E0B]">
                      <Clapperboard className="h-3.5 w-3.5" />
                      {film.banner}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
                      {film.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-2 text-xs font-medium text-[#D4D4D8]">{film.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {film.description}
                </p>
                <p className="mt-4 border-t border-white/[0.06] pt-3.5 font-mono text-[11px] text-[#71717A]">
                  {film.credits}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Award Stage & Team Moments */}
        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              <Users className="h-3.5 w-3.5 text-[#F59E0B]" />
              Award Moments &amp; Crew
            </p>
            <span className="font-mono text-[11px] text-[#52525B]">
              Click any photo to enlarge
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROFILE.teamPhotos.map((photo, idx) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => openPhoto(photo)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] text-left transition-all duration-300 hover:border-[#F59E0B]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0E0E]">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0A]/75 text-[#F5F5F5] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F59E0B]">
                    {photo.location}
                  </p>
                  <h4 className="mt-1 font-display text-base font-semibold text-[#F5F5F5]">
                    {photo.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Poster & Photo Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F59E0B]">
                  {selected.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#1A1A1A] text-[#F5F5F5] hover:border-[#F59E0B]/60 hover:text-[#F59E0B]"
                  aria-label="Close image preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex max-h-[68vh] items-center justify-center overflow-hidden bg-[#070707] p-4">
                <img
                  src={selected.src}
                  alt={selected.title}
                  className="max-h-[64vh] w-auto rounded-lg object-contain"
                />
              </div>
              <div className="border-t border-white/[0.08] bg-[#141414] px-6 py-4">
                <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                  {selected.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#D4D4D8]">
                  {selected.subtitle}
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">{selected.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
