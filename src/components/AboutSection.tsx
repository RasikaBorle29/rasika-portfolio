import { motion } from 'framer-motion';
import { ABOUT_PARAGRAPHS, MARQUEE_ITEMS } from '../data/portfolioData';
import { About3DCanvas } from './About3DCanvas';

export function AboutSection() {
  return (
    <>
      {/* Whisper-quiet editorial marquee rule */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#DDD5C7] bg-[#F0ECE3] py-4"
      >
        <div className="marquee-track flex items-center gap-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-12 whitespace-nowrap text-[11px] font-medium tracking-[0.22em] text-[#565F70]"
            >
              <span className="font-display italic text-[13px] tracking-[0.04em] text-[#0F172A]">
                {item}
              </span>
              <span className="h-[1px] w-4 bg-[#9E7D47]/70" />
            </span>
          ))}
        </div>
      </div>

      <section id="about" className="bg-transparent py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-14">
            {/* Framed Interactive 3D Sculpture */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 rounded-xl border border-[#DDD5C7] bg-[#F0ECE3]/75 px-6 py-9 lg:order-1 lg:col-span-5"
            >
              <About3DCanvas />
            </motion.div>

            {/* About Narrative Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 lg:col-span-7"
            >
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#9E7D47]">
                <span className="tabular-nums">01</span>
                <span className="h-[1px] w-6 bg-[#9E7D47]/70" aria-hidden="true" />
                <span>Introduction</span>
              </div>
              <h2 className="font-display mt-4 text-balance text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
                A Little About Me
              </h2>

              <div className="mt-8 space-y-5 text-[15.5px] leading-[1.8] text-[#2B3345]">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'font-display max-w-[54ch] text-[19px] font-normal leading-[1.6] text-[#0F172A]'
                        : 'max-w-[60ch]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 grid gap-7 border-t border-[#DDD5C7] pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-lg font-medium italic text-[#0F172A]">
                    Curiosity
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#565F70]">
                    Exploring how users notice, read, and navigate everyday digital tools.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-medium italic text-[#0F172A]">
                    Collaboration
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#565F70]">
                    Grounded in student-team leadership, events, and steady communication.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-medium italic text-[#0F172A]">
                    Craft
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#565F70]">
                    Building clean visual hierarchy, balanced layouts, and thoughtful detail.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
