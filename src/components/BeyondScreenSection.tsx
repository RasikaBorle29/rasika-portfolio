import { motion } from 'framer-motion';
import { CREATIVE_INTERESTS } from '../data/portfolioData';

export function BeyondScreenSection() {
  return (
    <section id="creative-side" className="bg-transparent py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#9E7D47]">
              <span className="tabular-nums">07</span>
              <span className="h-[1px] w-6 bg-[#9E7D47]/70" aria-hidden="true" />
              <span>Creative Side</span>
            </div>
            <h2 className="font-display mt-4 text-balance text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
              Beyond the Screen
            </h2>
            <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.78] text-[#2B3345]">
              Classical art, cultural coordination, and visual design share the same foundation:
              rhythm, patience, presence, and attention to subtle detail.
            </p>

            <div className="mt-10 divide-y divide-[#DDD5C7] border-y border-[#DDD5C7]">
              {CREATIVE_INTERESTS.map((interest, idx) => (
                <div key={interest.title} className="py-5.5">
                  <div className="flex items-baseline gap-5">
                    <span className="tabular-nums text-[11px] font-semibold tracking-[0.12em] text-[#9E7D47]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-[#0F172A]">
                        {interest.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#565F70]">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Editorial Kathak / Taal Rhythm Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#24304A] bg-[#0E1525] p-8 text-[#F8F5EF] shadow-[0_34px_80px_-28px_rgba(15,23,42,0.42)] sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#C6A76F]/18"
              />

              {/* Concentric orbital geometry echoing Kathak chakkars & ghungroo cadence */}
              <div className="relative mx-auto aspect-square w-full max-w-[350px]">
                <svg
                  viewBox="0 0 360 360"
                  className="h-full w-full"
                  aria-label="Geometric artwork inspired by classical Kathak rhythm cycles"
                >
                  <defs>
                    <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C6A76F" stopOpacity="0.22" />
                      <stop offset="65%" stopColor="#5B549E" stopOpacity="0.09" />
                      <stop offset="100%" stopColor="#0E1525" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="180" cy="180" r="165" fill="url(#warmGlow)" />

                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 180 180"
                      to="360 180 180"
                      dur="76s"
                      repeatCount="indefinite"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="146"
                      fill="none"
                      stroke="#C6A76F"
                      strokeWidth="0.7"
                      strokeDasharray="5 11"
                      opacity="0.6"
                    />
                    {Array.from({ length: 16 }).map((_, i) => {
                      const angle = (i / 16) * Math.PI * 2;
                      const cx = 180 + Math.cos(angle) * 146;
                      const cy = 180 + Math.sin(angle) * 146;
                      return (
                        <circle
                          key={i}
                          cx={cx}
                          cy={cy}
                          r={i % 4 === 0 ? 3.8 : 1.8}
                          fill={i % 4 === 0 ? '#E3C794' : '#E8E6F4'}
                          opacity={i % 4 === 0 ? 0.92 : 0.52}
                        />
                      );
                    })}
                  </g>

                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="360 180 180"
                      to="0 180 180"
                      dur="56s"
                      repeatCount="indefinite"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="106"
                      fill="none"
                      stroke="#8D85D1"
                      strokeWidth="0.7"
                      opacity="0.55"
                    />
                    <ellipse
                      cx="180"
                      cy="180"
                      rx="106"
                      ry="42"
                      fill="none"
                      stroke="#C6A76F"
                      strokeWidth="0.6"
                      opacity="0.5"
                    />
                    <ellipse
                      cx="180"
                      cy="180"
                      rx="42"
                      ry="106"
                      fill="none"
                      stroke="#C6A76F"
                      strokeWidth="0.6"
                      opacity="0.5"
                    />
                  </g>

                  <circle
                    cx="180"
                    cy="180"
                    r="56"
                    fill="none"
                    stroke="#F8F5EF"
                    strokeWidth="0.6"
                    opacity="0.28"
                  />
                  <circle cx="180" cy="180" r="8" fill="#DFC08B" />
                </svg>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <p className="font-display mt-24 text-lg font-normal italic tracking-[0.04em] text-[#F8F5EF]">
                    Art · Rhythm · Design
                  </p>
                </div>
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-[#F8F5EF]/12 pt-5 text-[11px] tracking-[0.08em] text-[#C8D0DF]">
                <span>Classical Kathak &amp; Cultural Expression</span>
                <span className="italic text-[#DFC08B]">16-beat rhythmic study</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
