import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onDownloadResume: () => void;
}

export function ContactSection({ onDownloadResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#0E1525] pt-24 pb-12 text-[#F8F5EF] lg:pt-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#DFC08B]">
              <span className="tabular-nums">08</span>
              <span className="h-[1px] w-6 bg-[#DFC08B]/70" aria-hidden="true" />
              <span>Get in Touch</span>
            </div>
            <h2 className="font-display mt-5 text-balance text-[clamp(2.3rem,4.6vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#F8F5EF]">
              Let&apos;s Create Something{' '}
              <span className="font-normal italic text-[#CBBFF5]">Meaningful.</span>
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.78] text-[#C6CEDE]">
              I&apos;m always excited to learn, collaborate and explore new opportunities. Have an
              internship, project or creative idea in mind? Let&apos;s connect!
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#F8F5EF] px-6 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#0E1525] transition-colors hover:bg-[#DFC08B]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#F8F5EF]/22 px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#F8F5EF] transition-colors hover:border-[#DFC08B] hover:text-[#DFC08B]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#F8F5EF]/22 px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#F8F5EF] transition-colors hover:border-[#DFC08B] hover:text-[#DFC08B]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#DFC08B]/55 bg-[#DFC08B]/10 px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#EBD3A7] transition-colors hover:bg-[#DFC08B] hover:text-[#0E1525] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl border border-[#F8F5EF]/14 bg-[#151F34] p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-lg border border-[#DFC08B]/14"
              />
              <div className="relative">
                <p className="font-display text-2xl font-medium text-[#F8F5EF]">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1.5 text-[11px] font-medium tracking-[0.16em] text-[#DFC08B]">
                  {PROFILE.availability}
                </p>

                <dl className="mt-7 space-y-4 border-t border-[#F8F5EF]/12 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC08B]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Location</dt>
                      <dd className="text-[#DCE2EE]">{PROFILE.location}</dd>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-[#DFC08B]" aria-hidden="true" />
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="truncate text-[#DCE2EE] hover:text-[#FFFFFF]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#F8F5EF]/20 text-[#DCE2EE] transition-colors hover:border-[#DFC08B] hover:text-[#DFC08B] cursor-pointer"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#DFC08B]" aria-hidden="true" />
                    <a
                      href={PROFILE.phoneHref}
                      className="tabular-nums text-[#DCE2EE] hover:text-[#FFFFFF]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </dl>

                {copied && (
                  <p className="mt-4 text-xs text-[#DFC08B]" role="status">
                    Email address copied to clipboard.
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#F8F5EF]/12 pt-8 text-xs tracking-[0.04em] text-[#A2ACC0] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · portfolio
          </p>
          <p>UI/UX Design · Visual Communication · Pimpri-Chinchwad, India</p>
        </div>
      </div>
    </footer>
  );
}
