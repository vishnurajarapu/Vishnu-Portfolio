import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import './Navbar.css';

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const updateNav = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      if (progressRef.current) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      rafId = 0;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNav);
      }
    };

    updateNav();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      const handleKey = (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKey);

      const focusTimer = window.setTimeout(() => {
        closeRef.current?.focus();
      }, 60);

      return () => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKey);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleRef.current?.focus();
    }
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
        aria-hidden={menuOpen || undefined}
      >
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            aria-label="Vishnu Rajarapu — Back to top"
            onClick={handleLinkClick}
          >
            <span className="navbar__monogram">{PORTFOLIO_DATA.brand.monogram}</span>
            <span className="navbar__brand-name">{PORTFOLIO_DATA.brand.fullName}</span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`navbar__link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={`navbar__toggle${menuOpen ? ' is-open' : ''}`}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            tabIndex={menuOpen ? -1 : 0}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar__toggle-line" />
            <span className="navbar__toggle-line" />
          </button>
        </div>

        <span
          ref={progressRef}
          className="navbar__progress"
          aria-hidden="true"
        />
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal={menuOpen || undefined}
        aria-label="Site navigation"
      >
        <div className="mobile-drawer__inner">
          <div className="mobile-drawer__top">
            <span className="mobile-drawer__label">Navigation</span>
            <button
              ref={closeRef}
              type="button"
              className="mobile-drawer__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              tabIndex={menuOpen ? 0 : -1}
            >
              Close
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
            {PORTFOLIO_DATA.navLinks.map((link, idx) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`mobile-drawer__link${isActive ? ' is-active' : ''}`}
                  style={{ transitionDelay: `${menuOpen ? 90 + idx * 38 : 0}ms` }}
                  onClick={handleLinkClick}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className="mobile-drawer__index tabular-nums">0{idx + 1}</span>
                  <span className="mobile-drawer__text">{link.label}</span>
                  {isActive && <span className="mobile-drawer__active-dot" aria-hidden="true" />}
                </a>
              );
            })}
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href={PORTFOLIO_DATA.brand.resumePath}
              download={PORTFOLIO_DATA.brand.resumeFileName}
              className="mobile-drawer__resume editorial-underline"
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              Download Resume (PDF)
            </a>
            <p className="mobile-drawer__email">{PORTFOLIO_DATA.contact.email}</p>
          </div>
        </div>
      </div>
    </>
  );
}
