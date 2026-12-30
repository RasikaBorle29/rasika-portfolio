import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_ITEMS, EXPERIENCE_ITEMS } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function JourneySection() {
  return (
    <section id="journey" className="border-y border-[#E3DCCF] bg-[#F0ECE3] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Experience & Leadership */}
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#9E7D47]">
              <span className="tabular-nums">04</span>
              <span className="h-[1px] w-6 bg-[#9E7D47]/70" aria-hidden="true" />
              <span>Involvement</span>
            </div>
            <h2 className="font-display mt-4 text-balance text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
              Experience &amp; Leadership
            </h2>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#565F70]">
              Student leadership, cultural volunteering, and academic participation demonstrating
              teamwork, responsibility, coordination, and creativity.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative space-y-6 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-[1px] before:bg-[#D2C9B7] sm:before:left-[19px]">
              {EXPERIENCE_ITEMS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-11 sm:pl-14"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-[10px] top-7 h-2.5 w-2.5 rotate-45 border border-[#9E7D47] bg-[#F0ECE3] sm:left-[14.5px]"
                  />
                  <div className="atelier-card rounded-xl border border-[#DDD5C7] bg-[#FFFFFF] p-7 sm:p-8">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5B549E]">
                        {item.organization}
                      </p>
                      <p className="tabular-nums text-xs font-medium text-[#565F70]">
                        {item.period} · {item.category}
                      </p>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-medium tracking-[-0.015em] text-[#0F172A] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#2B3345]">
                      {item.description}
                    </p>
                    <p className="mt-2.5 text-xs italic leading-relaxed text-[#565F70]">
                      {item.detail}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-24 border-t border-[#DCD3C3] pt-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#446593]">
                <span className="tabular-nums">05</span>
                <span className="h-[1px] w-6 bg-[#446593]/70" aria-hidden="true" />
                <span>Academics</span>
              </div>
              <h2 className="font-display mt-4 text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
                Education
              </h2>
            </div>
            <p className="text-xs tracking-[0.06em] text-[#565F70]">
              Pimpri-Chinchwad, Maharashtra
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {EDUCATION_ITEMS.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard maxTilt={3.5} className="h-full rounded-xl">
                  <article className="atelier-card flex h-full flex-col justify-between rounded-xl border border-[#DDD5C7] bg-[#FFFFFF] p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E6DFD2] bg-[#F8F5EF] text-[#446593]">
                          <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <p className="tabular-nums text-[11px] font-semibold tracking-[0.08em] text-[#446593]">
                          {edu.period}
                        </p>
                      </div>
                      <h3 className="font-display mt-6 text-xl font-medium leading-snug text-[#0F172A]">
                        {edu.degree}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#2B3345]">
                        {edu.institution}
                      </p>
                    </div>
                    <p className="mt-7 border-t border-[#ECE6DA] pt-4 text-xs font-medium text-[#565F70]">
                      {edu.status}
                    </p>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-24 border-t border-[#DCD3C3] pt-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#9E7D47]">
                <span className="tabular-nums">06</span>
                <span className="h-[1px] w-6 bg-[#9E7D47]/70" aria-hidden="true" />
                <span>Continuous Learning</span>
              </div>
              <h2 className="font-display mt-4 text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
                Certifications
              </h2>
            </div>
            <p className="max-w-[38ch] text-xs leading-relaxed text-[#565F70]">
              Focused short-form trainings strengthening digital design tools, AI awareness, and
              online safety fundamentals.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard maxTilt={4} className="h-full rounded-xl">
                  <article className="atelier-card relative flex h-full flex-col justify-between rounded-xl border border-[#D4C7AE] bg-[#FAF7F1] p-8">
                    {/* Fine-art double-bordered diploma frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#E6DEC9]"
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E0D4BC] bg-[#FFFFFF] text-[#9E7D47]">
                          <Award className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <span className="tabular-nums text-[10.5px] font-semibold tracking-[0.16em] text-[#9E7D47]">
                          No. {cert.index}
                        </span>
                      </div>

                      <h3 className="font-display mt-7 text-[22px] font-medium leading-snug tracking-[-0.015em] text-[#0F172A]">
                        {cert.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2B3345]">{cert.issuer}</p>
                    </div>

                    <div className="relative mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4DAC6] pt-4 text-xs text-[#565F70]">
                      <span className="tabular-nums font-medium text-[#0F172A]">{cert.date}</span>
                      {cert.duration && <span className="italic">{cert.duration}</span>}
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
