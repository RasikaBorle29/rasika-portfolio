import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Compass, Layers, Search, UserCheck } from 'lucide-react';
import { EXPLORATION_STAGES } from '../data/portfolioData';

function StagePreviewWireframe({ stageId }: { stageId: string }) {
  if (stageId === 'home') {
    return (
      <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-5">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 rounded-full bg-[#152036]" />
          <div className="h-6 w-6 rounded-full bg-[#ECE9F8]" />
        </div>
        <div className="mt-4 h-10 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF]" />
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="h-20 rounded-xl bg-[#ECE9F8]" />
          <div className="h-20 rounded-xl bg-[#E9EFF7]" />
          <div className="h-20 rounded-xl bg-[#F5EFE2]" />
          <div className="h-20 rounded-xl bg-[#FFFFFF] border border-[#E4DDD0]" />
        </div>
      </div>
    );
  }
  if (stageId === 'selection') {
    return (
      <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-5 space-y-3">
        {[1, 2, 3].map((row) => (
          <div
            key={row}
            className="flex items-center justify-between rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-3.5"
          >
            <div className="flex items-center gap-3">
              <div
                className={`h-9 w-9 rounded-lg ${
                  row === 1 ? 'bg-[#ECE9F8]' : row === 2 ? 'bg-[#E9EFF7]' : 'bg-[#F5EFE2]'
                }`}
              />
              <div>
                <div className="h-2.5 w-24 rounded-full bg-[#152036]" />
                <div className="mt-2 h-2 w-36 rounded-full bg-[#D8D1C3]" />
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#6C63B5]" aria-hidden="true" />
          </div>
        ))}
      </div>
    );
  }
  if (stageId === 'discovery') {
    return (
      <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#566074]">
          <Search className="h-3.5 w-3.5 text-[#4A6FA5]" aria-hidden="true" />
          <span>Structured Provider Card Concept</span>
        </div>
        <div className="mt-4 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E9EFF7] text-[#4A6FA5]">
              <UserCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <div className="h-3 w-32 rounded-full bg-[#152036]" />
              <div className="mt-2 h-2 w-40 rounded-full bg-[#D8D1C3]" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#EEE8DC] pt-3.5">
            <div className="h-7 rounded-lg bg-[#F3EEE5]" />
            <div className="h-7 rounded-lg bg-[#6C63B5]/15" />
          </div>
        </div>
      </div>
    );
  }
  if (stageId === 'booking') {
    return (
      <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-5">
        <div className="grid grid-cols-3 gap-2">
          <div className="h-2 rounded-full bg-[#6C63B5]" />
          <div className="h-2 rounded-full bg-[#6C63B5]" />
          <div className="h-2 rounded-full bg-[#E4DDD0]" />
        </div>
        <div className="mt-4 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-20 rounded-full bg-[#566074]/40" />
            <div className="h-2.5 w-24 rounded-full bg-[#152036]" />
          </div>
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-24 rounded-full bg-[#566074]/40" />
            <div className="h-2.5 w-20 rounded-full bg-[#152036]" />
          </div>
          <div className="pt-3">
            <div className="flex h-9 items-center justify-center rounded-full bg-[#152036] text-[11px] font-medium text-[#FAF7F2]">
              Confirm Selection
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-5">
      <div className="flex items-center justify-between gap-2">
        {['Need', 'Browse', 'Select', 'Review'].map((step, i) => (
          <div key={step} className="flex flex-1 flex-col items-center text-center">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                i === 3
                  ? 'bg-[#6C63B5] text-white'
                  : 'border border-[#D4CBBA] bg-[#FFFFFF] text-[#152036]'
              }`}
            >
              {i + 1}
            </div>
            <span className="mt-2 text-[11px] font-medium text-[#2D3648]">{step}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#ECE9F8]/70 px-3.5 py-2.5 text-xs text-[#2D3648]">
        <Compass className="h-4 w-4 shrink-0 text-[#6C63B5]" aria-hidden="true" />
        <span>Early-stage concept flow outlining clear resident touchpoints.</span>
      </div>
    </div>
  );
}

export function DesignExploration() {
  const [activeId, setActiveId] = useState(EXPLORATION_STAGES[0].id);
  const current = EXPLORATION_STAGES.find((s) => s.id === activeId) ?? EXPLORATION_STAGES[0];

  return (
    <div className="atelier-card rounded-2xl border border-[#DDD5C7] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAE3D7] pb-7 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#565F70]">
            Project 02 · Conceptual Design Exploration
          </p>
          <h3 className="font-display mt-2 text-2xl font-medium tracking-[-0.015em] text-[#0F172A] sm:text-3xl">
            Home Services Design Exploration
          </h3>
        </div>
        <p className="max-w-[40ch] text-xs leading-relaxed text-[#565F70]">
          Presented strictly as early-stage screen concepts and flow studies—without claiming
          completed production research or metrics.
        </p>
      </div>

      {/* Interactive Stage Tabs */}
      <div
        role="tablist"
        aria-label="Home services design exploration stages"
        className="mt-7 flex flex-wrap gap-2"
      >
        {EXPLORATION_STAGES.map((stage) => {
          const active = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(stage.id)}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md border px-4 py-2 text-xs font-medium tracking-[0.02em] transition-colors cursor-pointer ${
                active
                  ? 'border-[#0F172A] bg-[#0F172A] text-[#F8F5EF]'
                  : 'border-[#E2DACB] bg-[#F8F5EF] text-[#2B3345] hover:border-[#9E7D47] hover:text-[#0F172A]'
              }`}
            >
              <span className="tabular-nums opacity-70">{stage.step}</span>
              <span>{stage.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid items-center gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6C63B5]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{current.focus}</span>
            </div>
            <h4 className="font-display mt-2 text-xl font-medium text-[#152036] sm:text-2xl">
              {current.step}. {current.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#566074]">{current.caption}</p>

            <ul className="mt-5 space-y-2.5">
              {current.notes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-sm text-[#2D3648]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4A6FA5]"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <StagePreviewWireframe stageId={current.id} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
