import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export function About() {
  const { about } = PORTFOLIO_DATA;
  const [headerRef, headerVisible] = useReveal();
  const [bodyRef, bodyVisible] = useReveal();
  const [listRef, listVisible] = useReveal();

  return (
    <section id="about" className="section-forest about" aria-labelledby="about-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-eyebrow reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow-index">{about.index}</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>{about.label}</span>
          <span className="section-eyebrow-meta">Profile &amp; Focus</span>
        </div>

        <div
          ref={bodyRef}
          className={`about__grid reveal reveal-delay-1${bodyVisible ? ' is-visible' : ''}`}
        >
          <div className="about__lead">
            <h2 id="about-heading" className="about__quote">
              {about.pullQuote}
            </h2>
          </div>

          <div className="about__prose">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="reveal-item"
                style={{ '--stagger': `${90 + index * 90}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div
          ref={listRef}
          className={`about__interests reveal${listVisible ? ' is-visible' : ''}`}
        >
          <div className="about__interests-header">
            <span>Core Areas of Interest</span>
            <span>05 Disciplines</span>
          </div>
          <ul className="about__interest-list">
            {about.interests.map((item, idx) => (
              <li
                key={item.number}
                className="about__interest-item reveal-item"
                style={{ '--stagger': `${60 + idx * 55}ms` }}
              >
                <span className="about__interest-num tabular-nums">{item.number}</span>
                <span className="about__interest-title">{item.title}</span>
                <span className="about__interest-detail">{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
