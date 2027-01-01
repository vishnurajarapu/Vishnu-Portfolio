import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUp } from './EditorialIcons';
import './Footer.css';

export function Footer() {
  const { brand, navLinks } = PORTFOLIO_DATA;

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <a href="#home" className="footer__brand" aria-label="Back to top">
            <span className="footer__monogram">{brand.monogram}</span>
            <span className="footer__name">{brand.fullName}</span>
          </a>

          <nav className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="footer__link editorial-underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href={brand.resumePath}
              download={brand.resumeFileName}
              className="footer__link footer__link--resume editorial-underline"
            >
              Resume
            </a>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} {brand.fullName}. All rights reserved.
          </p>
          <a href="#home" className="footer__top-link">
            <span>Back to top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
