import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { CREATIVE_SPECIMENS, type CreativeSpecimen } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

function SpecimenArtwork({
  variant,
  large = false,
}: {
  variant: CreativeSpecimen['variant'];
  large?: boolean;
}) {
  if (variant === 'cultural') {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#152036] text-[#FAF7F2] ${
          large ? 'aspect-[4/3] p-8 sm:p-10' : 'aspect-[4/3] p-6'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 320 240"
          className="pointer-events-none absolute -right-10 -top-8 h-64 w-64 opacity-25"
        >
          <circle cx="160" cy="120" r="100" fill="none" stroke="#B5925B" strokeWidth="1.2" />
          <circle cx="160" cy="120" r="76" fill="none" stroke="#B5925B" strokeWidth="1" />
          <circle cx="160" cy="120" r="52" fill="none" stroke="#ECE9F8" strokeWidth="1" />
          <circle cx="160" cy="120" r="24" fill="#B5925B" opacity="0.45" />
        </svg>
        <p className="relative text-[11px] font-medium tracking-[0.2em] text-[#D8B986]">
          Cultural Visual Study
        </p>
        <div className="relative">
          <p className="font-display text-3xl font-medium italic leading-tight sm:text-4xl">
            Rhythm &amp; Form
          </p>
          <p className="mt-2 max-w-[26ch] text-xs leading-relaxed text-[#D8DCE6]">
            Editorial poster hierarchy pairing classical concentric rings with modern serif type.
          </p>
        </div>
        <div className="relative flex items-center justify-between border-t border-[#FAF7F2]/15 pt-3 text-[10px] tracking-[0.16em] text-[#D8DCE6]">
          <span>Poster Composition</span>
          <span>Event Visuals</span>
        </div>
      </div>
    );
  }

  if (variant === 'social') {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#ECE9F8] text-[#152036] ${
          large ? 'aspect-[4/3] p-8 sm:p-10' : 'aspect-[4/3] p-6'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-[#6C63B5]/20"
        />
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6C63B5]">
          Campus Feed Layout
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((slide) => (
            <div
              key={slide}
              className={`rounded-xl border border-[#FFFFFF] p-3 shadow-sm ${
                slide === 1 ? 'bg-[#152036] text-[#FAF7F2]' : 'bg-[#FFFFFF] text-[#152036]'
              }`}
            >
              <div
                className={`h-1.5 w-8 rounded-full ${
                  slide === 1 ? 'bg-[#B5925B]' : 'bg-[#6C63B5]'
                }`}
              />
              <div className="mt-3 space-y-1.5">
                <div
                  className={`h-2 w-full rounded ${
                    slide === 1 ? 'bg-[#FAF7F2]/70' : 'bg-[#152036]/20'
                  }`}
                />
                <div
                  className={`h-2 w-3/4 rounded ${
                    slide === 1 ? 'bg-[#FAF7F2]/40' : 'bg-[#152036]/12'
                  }`}
                />
              </div>
              <p className="tabular-nums mt-5 text-[10px] opacity-70">0{slide + 1}</p>
            </div>
          ))}
        </div>
        <p className="text-xs font-medium text-[#2D3648]">
          Modular social carousel system for readable student announcements
        </p>
      </div>
    );
  }

  if (variant === 'deck') {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#E9EFF7] text-[#152036] ${
          large ? 'aspect-[4/3] p-8 sm:p-10' : 'aspect-[4/3] p-6'
        }`}
      >
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4A6FA5]">
          Presentation Grid Study
        </p>
        <div className="grid grid-cols-12 gap-3 rounded-xl border border-[#FFFFFF] bg-[#FFFFFF] p-4 shadow-sm">
          <div className="col-span-5 flex flex-col justify-between">
            <div className="h-3 w-4/5 rounded bg-[#152036]" />
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-full rounded bg-[#D8D1C3]" />
              <div className="h-2 w-5/6 rounded bg-[#D8D1C3]" />
              <div className="h-2 w-2/3 rounded bg-[#D8D1C3]" />
            </div>
            <div className="mt-4 h-5 w-16 rounded-full bg-[#4A6FA5]/20" />
          </div>
          <div className="col-span-7 grid grid-cols-2 gap-2">
            <div className="h-20 rounded-lg bg-[#F3EEE5]" />
            <div className="h-20 rounded-lg bg-[#ECE9F8]" />
          </div>
        </div>
        <p className="text-xs font-medium text-[#2D3648]">
          Clean horizontal balance and margin discipline for academic decks
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#F3EEE5] text-[#152036] ${
        large ? 'aspect-[4/3] p-8 sm:p-10' : 'aspect-[4/3] p-6'
      }`}
    >
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6D3A]">
        Visual Documentation
      </p>
      <div className="space-y-2.5 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-4">
        {['Event Overview', 'Coordination Schedule', 'Visual Highlights'].map((row, i) => (
          <div
            key={row}
            className="flex items-center justify-between border-b border-[#EEE8DC] pb-2 last:border-b-0 last:pb-0"
          >
            <span className="text-xs font-medium text-[#152036]">{row}</span>
            <span className="tabular-nums text-[10px] font-medium text-[#566074]">0{i + 1}</span>
          </div>
        ))}
      </div>
      <p className="text-xs font-medium text-[#2D3648]">
        Organised recap sheets capturing event timelines and highlights
      </p>
    </div>
  );
}

export function CreativeGallery() {
  const [selected, setSelected] = useState<CreativeSpecimen | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#566074]">
            Project 03 · Visual Communication · Creative Work
          </p>
          <h3 className="font-display mt-2 text-2xl font-medium text-[#152036] sm:text-3xl">
            Creative Design &amp; Event Activities
          </h3>
        </div>
        <p className="max-w-[44ch] text-xs leading-relaxed text-[#566074]">
          Layout studies and visual composition formats reflecting student-team, presentation, and
          cultural-event activities. Click any specimen to inspect larger.
        </p>
      </div>

      <div className="mt-9 grid gap-7 md:grid-cols-2">
        {CREATIVE_SPECIMENS.map((item) => (
          <TiltCard key={item.id} maxTilt={3.5} className="rounded-xl">
            <button
              type="button"
              onClick={() => setSelected(item)}
              className="atelier-card group flex w-full flex-col overflow-hidden rounded-xl border border-[#DDD5C7] bg-[#FFFFFF] p-2.5 text-left transition-colors hover:border-[#9E7D47] cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg border border-[#EAE4D8]">
                <SpecimenArtwork variant={item.variant} />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-[#FFFFFF]/95 text-[#0F172A] opacity-90 transition-transform duration-200 group-hover:scale-105">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>
              <div className="px-4 py-5">
                <p className="text-[11px] font-medium tracking-[0.12em] text-[#565F70]">
                  {item.format} · {item.context}
                </p>
                <h4 className="font-display mt-2 text-xl font-medium tracking-[-0.015em] text-[#0F172A]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#565F70]">{item.summary}</p>
              </div>
            </button>
          </TiltCard>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#152036]/65 p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E4DDD0] bg-[#FAF7F2] shadow-2xl"
            >
              <div className="relative">
                <SpecimenArtwork variant={selected.variant} large />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close preview"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#152036] shadow-md hover:bg-[#6C63B5] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[#6C63B5]">
                  {selected.format} · {selected.context}
                </p>
                <h4
                  id="lightbox-title"
                  className="font-display mt-1.5 text-2xl font-medium text-[#152036]"
                >
                  {selected.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#2D3648]">{selected.summary}</p>
                <p className="mt-4 border-t border-[#E4DDD0] pt-3 text-xs text-[#566074]">
                  Palette note: {selected.paletteLabel}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
