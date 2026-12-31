import { useEffect, useRef } from 'react';
import { AppLink } from '../routing/AppRouter';

const LINKS = [
  { label: 'Work', hash: '#work' },
  { label: 'Capabilities', hash: '#capabilities' },
  { label: 'About', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
];

interface PortfolioHeaderProps {
  mobileMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  /** On the homepage links scroll; elsewhere they route home first. */
  isHome?: boolean;
}

export default function PortfolioHeader({ mobileMenuOpen, onToggleMenu, onCloseMenu, isHome = true }: PortfolioHeaderProps) {
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onCloseMenu();
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen, onCloseMenu]);

  const links = LINKS.map(({ label, hash }) => (
    isHome
      ? <a key={hash} href={hash} onClick={onCloseMenu}>{label}</a>
      : <AppLink key={hash} to={`/${hash}`} onClick={onCloseMenu}>{label}</AppLink>
  ));

  return (
    <header className={`site-nav${isHome ? ' sticky top-0' : ''}${mobileMenuOpen ? ' is-open' : ''}`}>
      <div className="site-nav-bar">
        <AppLink to="/" aria-label="Khushbu Patel home" className="site-nav-name" onClick={() => { if (isHome) window.scrollTo({ top: 0 }); }}>
          <img src="/assets/khushbu-badhiwala-logo.png" alt="" width={36} height={48} />
          Khushbu Patel
        </AppLink>
        <nav className="site-nav-links" aria-label="Primary navigation">{links}</nav>
        <button
          ref={menuButtonRef}
          type="button"
          className="site-nav-toggle"
          onClick={onToggleMenu}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span /><span />
        </button>
      </div>
      {mobileMenuOpen && <nav id="mobile-navigation" className="site-nav-sheet" aria-label="Mobile navigation">{links}</nav>}
    </header>
  );
}
