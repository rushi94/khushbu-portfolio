import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Wordmark from './Wordmark';

interface PortfolioHeaderProps {
  mobileMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  ready?: boolean;
}

export default function PortfolioHeader({
  mobileMenuOpen,
  onToggleMenu,
  onCloseMenu,
  ready,
}: PortfolioHeaderProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleScroll = () => {
    const sections = ['work', 'capabilities', 'about', 'contact'];
    const activationLine = 88;
    const currentSection = sections.find((section) => {
      const element = document.getElementById(section);
      if (!element) return false;
      const { top, bottom } = element.getBoundingClientRect();
      return top <= activationLine && bottom > activationLine;
    }) ?? '';

    setActiveSection(currentSection);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleMenuEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onCloseMenu();
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', handleMenuEscape);
    return () => window.removeEventListener('keydown', handleMenuEscape);
  }, [mobileMenuOpen, onCloseMenu]);

  const navigationItems = [
    { label: 'Projects', hash: '#work' },
    { label: 'Capabilities', hash: '#capabilities' },
    { label: 'About', hash: '#about' },
    { label: 'Contact', hash: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#E5E7EB]/80">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="/" aria-label="Khushbu Patel home" className="text-sm sm:text-base font-medium tracking-tight text-[#111827] flex items-center gap-2 shrink-0">
          <img
            src="/assets/khushbu-badhiwala-logo.png"
            alt="Khushbu Patel logo"
            className="h-10 w-10 object-contain rounded-sm"
            width="40"
            height="40"
          />
          <Wordmark ready={ready} />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-[#52525B]" aria-label="Primary navigation">
          {navigationItems.map(({ label, hash }) => (
            <a
              key={hash}
              href={hash}
              onClick={() => setActiveSection(hash.slice(1))}
              className={`transition-colors hover:text-[#93315E] hover:font-bold ${
                activeSection === hash.slice(1)
                  ? 'text-[#93315E] font-bold'
                  : 'text-[#52525B] font-medium'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={onToggleMenu}
          className="md:hidden min-h-11 min-w-11 p-2.5 -mr-2 text-[#111827] hover:text-[#93315E] transition-colors rounded-lg"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="md:hidden border-t border-[#E5E7EB] bg-[#FAFAFA] px-4 sm:px-6 py-4 space-y-2 text-sm text-[#52525B]"
          aria-label="Mobile navigation"
        >
          {navigationItems.map(({ label, hash }) => (
            <a
              key={hash}
              href={hash}
              onClick={() => {
                setActiveSection(hash.slice(1));
                onCloseMenu();
              }}
              className={`block min-h-11 py-3 px-3 rounded-lg hover:text-[#93315E] hover:font-bold transition-colors ${
                activeSection === hash.slice(1)
                  ? 'text-[#93315E] font-bold'
                  : 'text-[#52525B] font-medium'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
