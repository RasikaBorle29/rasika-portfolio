import { motion } from 'framer-motion';
import { Compass, Layout, Palette, Users } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const ICON_MAP = {
  tools: Palette,
  uiux: Layout,
  creative: Compass,
  professional: Users,
} as const;

const ACCENT_STYLES: Record<SkillCategory['accent'], { numText: string; rule: string }> = {
  lavender: { numText: 'text-[#5B549E]', rule: 'bg-[#5B549E]' },
  steel: { numText: 'text-[#446593]', rule: 'bg-[#446593]' },
  brass: { numText: 'text-[#8C6D3A]', rule: 'bg-[#9E7D47]' },
  navy: { numText: 'text-[#0F172A]', rule: 'bg-[#0F172A]' },
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-y border-[#E3DCCF] bg-[#F0ECE3] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#9E7D47]">
              <span className="tabular-nums">02</span>
              <span className="h-[1px] w-6 bg-[#9E7D47]/70" aria-hidden="true" />
              <span>Capabilities</span>
            </div>
            <h2 className="font-display mt-4 text-balance text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
              Skills &amp; Expertise
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#565F70]">
            A growing blend of visual design tools, interface thinking, creative communication,
            and reliable team coordination—presented honestly without arbitrary scores.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.id as keyof typeof ICON_MAP] ?? Layout;
            const accent = ACCENT_STYLES[category.accent];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard maxTilt={3.5} className="h-full rounded-xl">
                  <article className="atelier-card flex h-full flex-col rounded-xl border border-[#DDD5C7] bg-[#FFFFFF] p-8 sm:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className={`tabular-nums text-[11px] font-semibold tracking-[0.18em] ${accent.numText}`}>
                          {category.number}
                        </p>
                        <h3 className="font-display mt-1.5 text-2xl font-medium tracking-[-0.015em] text-[#0F172A]">
                          {category.title}
                        </h3>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E6DFD2] bg-[#F8F5EF] text-[#0F172A]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#565F70]">
                      {category.summary}
                    </p>

                    <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[#ECE6DA] pt-6 sm:grid-cols-2">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-[13.5px] font-medium text-[#2B3345]"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-[1px] w-3 shrink-0 ${accent.rule}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
