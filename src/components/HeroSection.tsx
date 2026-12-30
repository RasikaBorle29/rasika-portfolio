import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Compass, Download, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Hero3DCanvas } from './Hero3DCanvas';
import { TiltCard } from './TiltCard';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const captionFloatY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip bg-transparent pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Subtle museum warm light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-[-4%] h-[580px] w-[540px] rounded-full bg-[#ECEAF6]/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 flex items-center gap-4 text-[11px] font-medium tracking-[0.2em] text-[#565F70]"
            >
              <span className="h-[1px] w-8 bg-[#9E7D47]" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="mb-2.5 text-xs font-medium tracking-[0.18em] text-[#446593]"
            >
              {PROFILE.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display max-w-xl text-balance text-[clamp(2.75rem,5.4vw,4.55rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[#0F172A]"
            >
              {PROFILE.fullName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="font-display mt-5 text-balance text-xl font-normal italic leading-snug text-[#5B549E] sm:text-[23px]"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[13px] font-medium tracking-[0.04em] text-[#2B3345]"
            >
              {PROFILE.roles}
            </motion.p>

            <motion.p
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.78] text-[#565F70]"
            >
              “{PROFILE.lead}”
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md bg-[#0F172A] px-7 py-3 text-[13px] font-medium tracking-[0.04em] text-[#F8F5EF] shadow-[0_14px_30px_-16px_rgba(15,23,42,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5B549E]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md border border-[#C9C0B0] bg-[#FFFFFF]/80 px-7 py-3 text-[13px] font-medium tracking-[0.04em] text-[#0F172A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F172A] hover:bg-[#FFFFFF] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </div>

          {/* Right Fine-Art Matted Portrait + Interactive 3D Composition */}
          <div className="relative flex min-h-[470px] items-center justify-center sm:min-h-[550px] lg:col-span-6 lg:min-h-[590px]">
            <Hero3DCanvas />

            <motion.div
              style={{ y: portraitParallaxY }}
              className="relative z-10 w-full max-w-[355px] sm:max-w-[390px]"
            >
              <TiltCard maxTilt={4.5} className="rounded-xl">
                {/* Museum double-mat frame */}
                <div className="relative rounded-xl border border-[#DDD5C7] bg-[#FFFFFF] p-3.5 shadow-[0_34px_80px_-28px_rgba(15,23,42,0.26)]">
                  <div className="relative overflow-hidden rounded-lg border border-[#EAE4D8] bg-[#EFE9DD]">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={PROFILE.portraitPath}
                        alt="Portrait photograph of Rasika Yadav Borle"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between px-0.5 text-[11px] text-[#565F70]">
                    <span className="font-display italic text-[#0F172A]">Rasika Yadav Borle</span>
                    <span className="tracking-[0.08em]">Pimpri-Chinchwad</span>
                  </div>
                </div>
              </TiltCard>

              {/* Quiet floating glass margin note — bottom-left edge (clear of portrait face) */}
              <motion.div
                style={{ y: captionFloatY }}
                className="pointer-events-none absolute -bottom-4 -left-7 hidden rounded-lg border border-[#DDD5C7]/90 bg-[#F8F5EF]/95 px-4 py-2.5 shadow-[0_16px_34px_-18px_rgba(15,23,42,0.22)] sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#ECEAF6] text-[#5B549E]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11.5px] font-semibold tracking-[0.02em] text-[#0F172A]">
                      UI/UX &amp; Visual Design
                    </p>
                    <p className="text-[10.5px] text-[#565F70]">Figma · Canva · Typography</p>
                  </div>
                </div>
              </motion.div>

              {/* Quiet floating gallery index note — top-right edge */}
              <motion.div
                style={{ y: captionFloatY }}
                className="pointer-events-none absolute -right-5 top-8 hidden rounded-lg border border-[#DDD5C7]/90 bg-[#F8F5EF]/95 px-3.5 py-2 shadow-[0_16px_34px_-18px_rgba(15,23,42,0.18)] sm:block"
              >
                <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-[#0F172A]">
                  <Compass className="h-3.5 w-3.5 text-[#9E7D47]" aria-hidden="true" />
                  <span className="tabular-nums">BCA · 2027</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Quiet gallery index strip */}
        <div className="mt-20 grid gap-8 border-t border-[#DDD5C7] pt-8 sm:grid-cols-3 lg:mt-24">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#9E7D47]">
              Academic Focus
            </p>
            <p className="mt-2 text-sm font-medium text-[#0F172A]">
              Bachelor of Computer Applications (Sem VI)
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#9E7D47]">
              Internship Focus
            </p>
            <p className="mt-2 text-sm font-medium text-[#0F172A]">
              UI/UX, Product, Visual &amp; Project Coordination
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#9E7D47]">
              Selected Study
            </p>
            <p className="mt-2 text-sm font-medium text-[#0F172A]">
              Comfy Services · Visual &amp; Event Activities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
