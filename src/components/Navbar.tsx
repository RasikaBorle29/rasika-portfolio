import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onDownloadResume: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onDownloadResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[#DDD5C7] bg-[#F8F5EF]/95'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:h-[76px] lg:px-8">
        {/* Zone 1: Classic refined serif wordmark */}
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-[21px] font-medium tracking-[-0.02em] text-[#0F172A]"
        >
          {PROFILE.brandMark.split(' ')[0]}{' '}
          <span className="font-normal italic text-[#5B549E]">
            {PROFILE.brandMark.split(' ')[1]}
          </span>
        </a>

        {/* Zone 2: Quiet spaced editorial navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap shrink-0 py-1 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                  isActive
                    ? 'text-[#0F172A]'
                    : 'text-[#565F70] hover:text-[#0F172A]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1px] bg-[#9E7D47] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Tailored architectural Resume action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onDownloadResume}
            className="hidden items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#0F172A] bg-transparent px-4.5 py-2 text-xs font-medium tracking-[0.06em] text-[#0F172A] transition-colors duration-200 hover:bg-[#0F172A] hover:text-[#F8F5EF] md:inline-flex cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DDD5C7] bg-[#FFFFFF] text-[#0F172A] md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DDD5C7] bg-[#F8F5EF] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="border-b border-[#EAE3D7] py-2.5 text-sm font-medium tracking-[0.03em] text-[#0F172A] last:border-b-0 hover:text-[#5B549E]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDownloadResume();
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0F172A] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#F8F5EF] hover:bg-[#5B549E] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
