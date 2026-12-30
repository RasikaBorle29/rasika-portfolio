import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { COMFY_PROJECT } from '../data/portfolioData';
import { ComfyPhoneMockup } from './ComfyPhoneMockup';
import { DesignExploration } from './DesignExploration';
import { CreativeGallery } from './CreativeGallery';

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-transparent py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#9E7D47]">
              <span className="tabular-nums">03</span>
              <span className="h-[1px] w-6 bg-[#9E7D47]/70" aria-hidden="true" />
              <span>Selected Work</span>
            </div>
            <h2 className="font-display mt-4 text-balance text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#565F70]">
            A focused look at Comfy Services, its conceptual interface exploration, and visual
            communication studies across campus activities.
          </p>
        </div>

        {/* PROJECT 01: COMFY SERVICES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="atelier-card mt-14 rounded-2xl border border-[#DDD5C7] bg-[#F0ECE3]/80 p-8 sm:p-10 lg:p-14"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#565F70]">
                Project {COMFY_PROJECT.number} · {COMFY_PROJECT.category}
              </p>
              <h3 className="font-display mt-3 text-balance text-3xl font-medium tracking-[-0.02em] text-[#0F172A] sm:text-[40px] sm:leading-[1.1]">
                {COMFY_PROJECT.title}
              </h3>
              <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.78] text-[#2B3345]">
                {COMFY_PROJECT.description}
              </p>

              <div className="mt-8 border-t border-[#D8D0C0] pt-6">
                <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#9E7D47]">
                  Key Focus Areas
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {COMFY_PROJECT.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5B549E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={COMFY_PROJECT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md bg-[#0F172A] px-6 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#F8F5EF] transition-colors hover:bg-[#5B549E]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-6">
              <ComfyPhoneMockup />
            </div>
          </div>
        </motion.div>

        {/* PROJECT 02: HOME SERVICES DESIGN EXPLORATION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14"
        >
          <DesignExploration />
        </motion.div>

        {/* PROJECT 03: CREATIVE DESIGN & EVENT ACTIVITIES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 border-t border-[#DDD5C7] pt-16"
        >
          <CreativeGallery />
        </motion.div>
      </div>
    </section>
  );
}
