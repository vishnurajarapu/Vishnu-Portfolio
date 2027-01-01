import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowRight, DownloadIcon } from './EditorialIcons';
import './Hero.css';

export function Hero() {
  const { brand } = PORTFOLIO_DATA;

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__depth" aria-hidden="true" />
      <div className="container hero__container">
        {/* Top Metadata Strip */}
        <div className="hero__meta-bar">
          <span className="hero__greeting">{brand.greeting}</span>
          <span className="hero__availability">
            <span className="hero__availability-dot" aria-hidden="true" />
            <span>{brand.availability}</span>
          </span>
        </div>

        {/* Monumental Typographic Title */}
        <div className="hero__title-wrap">
          <h1 className="hero__name">
            <span className="hero__name-mask">
              <span className="hero__name-line hero__name-line--first">
                {brand.displayFirst}
              </span>
            </span>
            <span className="hero__name-mask hero__name-mask--last">
              <span className="hero__name-line hero__name-line--last">
                {brand.displayLast}
              </span>
            </span>
          </h1>
        </div>

        {/* Editorial Headline Rule */}
        <div className="hero__headline-row">
          <span className="hero__issue-mark">Portfolio — Ed. 2026</span>
          <p className="hero__headline">&ldquo;{brand.headline}&rdquo;</p>
        </div>

        {/* Asymmetric Lower Spread */}
        <div className="hero__lower">
          <div className="hero__intro">
            <div className="hero__roles">
              <p className="hero__role-primary">{brand.roleLineOne}</p>
              <p className="hero__role-secondary">{brand.roleLineTwo}</p>
            </div>

            <p className="hero__summary">{brand.summary}</p>

            <div className="hero__actions">
              <a href="#projects" className="btn-editorial btn-editorial--primary">
                <span>View My Projects</span>
                <ArrowRight size={14} />
              </a>
              <a
                href={brand.resumePath}
                download={brand.resumeFileName}
                className="btn-editorial btn-editorial--outline btn-editorial--download"
              >
                <span>Download Resume</span>
                <DownloadIcon size={14} />
              </a>
            </div>
          </div>

          {/* Typographic Editorial Plate (no stock photos or fake portraits) */}
          <aside className="hero__plate" aria-label="Personal monogram plate">
            <div className="hero__plate-clip">
              <div className="hero__plate-inner">
                <div className="hero__plate-top">
                  <span>AI &amp; DS</span>
                  <span>01</span>
                </div>
                <div className="hero__plate-monogram" aria-hidden="true">
                  VR<span className="hero__plate-period">.</span>
                </div>
                <div className="hero__plate-bottom">
                  <p>Kakinada Institute of Engineering &amp; Technology</p>
                  <span>JNTU Kakinada &middot; 2025&ndash;Present</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Scroll Line */}
        <div className="hero__foot">
          <a href="#about" className="hero__scroll-cue">
            <span>Scroll to explore</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </a>
          <span className="hero__foot-coords">Andhra Pradesh, India</span>
        </div>
      </div>
    </section>
  );
}
