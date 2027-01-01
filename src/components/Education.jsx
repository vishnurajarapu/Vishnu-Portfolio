import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Education.css';

export function Education() {
  const { education } = PORTFOLIO_DATA;
  const [headerRef, headerVisible] = useReveal();
  const [introRef, introVisible] = useReveal();
  const [timelineRef, timelineVisible] = useReveal();

  return (
    <section id="education" className="section-ivory education" aria-labelledby="education-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-eyebrow reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow-index">02</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>Education</span>
          <span className="section-eyebrow-meta">Academic Timeline</span>
        </div>

        <div
          ref={introRef}
          className={`education__intro reveal reveal-delay-1${introVisible ? ' is-visible' : ''}`}
        >
          <h2 id="education-heading" className="education__title">
            Academic <em>Foundation</em>
          </h2>
          <p className="education__subtitle">
            A progressive path from secondary schooling and diploma computer science into artificial intelligence and data science.
          </p>
        </div>

        <ol
          ref={timelineRef}
          className={`education__timeline reveal${timelineVisible ? ' is-visible' : ''}`}
        >
          {education.map((entry, idx) => (
            <li
              key={entry.qualification}
              className="education__row reveal-item"
              style={{ '--stagger': `${80 + idx * 95}ms` }}
            >
              <div className="education__period-col">
                <span className="education__marker" aria-hidden="true" />
                <span className="education__period tabular-nums">{entry.period}</span>
                <span className="education__status">{entry.status}</span>
              </div>

              <div className="education__details-col">
                <span className="education__order tabular-nums">0{idx + 1}</span>
                <h3 className="education__qualification">{entry.qualification}</h3>
                <p className="education__institution">{entry.institution}</p>
                <p className="education__board">{entry.board}</p>
              </div>

              <div className="education__result-col">
                <span className="education__result-label">Result</span>
                <span className="education__result tabular-nums">{entry.result}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
