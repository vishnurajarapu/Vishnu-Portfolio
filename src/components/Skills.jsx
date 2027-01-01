import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Skills.css';

export function Skills() {
  const { skills } = PORTFOLIO_DATA;
  const [headerRef, headerVisible] = useReveal();
  const [headRef, headVisible] = useReveal();
  const [matrixRef, matrixVisible] = useReveal();

  return (
    <section id="skills" className="section-ivory skills" aria-labelledby="skills-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-eyebrow reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow-index">03</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>Technical Skills</span>
          <span className="section-eyebrow-meta">Core Capabilities</span>
        </div>

        <div
          ref={headRef}
          className={`skills__head reveal reveal-delay-1${headVisible ? ' is-visible' : ''}`}
        >
          <h2 id="skills-heading" className="skills__title">
            Tools &amp; <em>Disciplines</em>
          </h2>
          <p className="skills__note">
            An honest index of languages, web foundations, databases, and developer tools I work with—listed plainly without arbitrary proficiency scores.
          </p>
        </div>

        <div
          ref={matrixRef}
          className={`skills__matrix reveal${matrixVisible ? ' is-visible' : ''}`}
        >
          {skills.map((group, groupIdx) => (
            <div
              key={group.category}
              className="skills__row reveal-item"
              style={{ '--stagger': `${60 + groupIdx * 65}ms` }}
            >
              <div className="skills__category">
                <span className="skills__index tabular-nums">{group.index}</span>
                <h3 className="skills__category-name">{group.category}</h3>
              </div>

              <ul className="skills__items" aria-label={group.category}>
                {group.items.map((item, itemIdx) => (
                  <li
                    key={item}
                    className="skills__item reveal-item"
                    style={{ '--stagger': `${100 + groupIdx * 65 + itemIdx * 40}ms` }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
