import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Certifications.css';

const FILTERS = ['All', 'Certification', 'Workshop', 'Achievement'];

export function Certifications() {
  const { credentials } = PORTFOLIO_DATA;
  const [activeFilter, setActiveFilter] = useState('All');
  const [headerRef, headerVisible] = useReveal();
  const [headRef, headVisible] = useReveal();
  const [listRef, listVisible] = useReveal();

  const filteredCredentials =
    activeFilter === 'All'
      ? credentials
      : credentials.filter((item) => item.type === activeFilter);

  return (
    <section id="certificates" className="section-ivory certs" aria-labelledby="certs-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-eyebrow reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow-index">05</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>Certifications &amp; Achievements</span>
          <span className="section-eyebrow-meta">Credentials Ledger</span>
        </div>

        <div
          ref={headRef}
          className={`certs__head reveal reveal-delay-1${headVisible ? ' is-visible' : ''}`}
        >
          <h2 id="certs-heading" className="certs__title">
            Certificates &amp; <em>Recognition</em>
          </h2>

          <div className="certs__filters" role="tablist" aria-label="Filter credentials">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                aria-controls="certs-ledger"
                className={`certs__filter${activeFilter === filter ? ' is-active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={listRef}
          className={`certs__list-wrap reveal${listVisible ? ' is-visible' : ''}`}
        >
          <ul
            id="certs-ledger"
            key={activeFilter}
            className="certs__list"
            role="tabpanel"
            aria-label={`${activeFilter} credentials`}
          >
            {filteredCredentials.map((item, idx) => (
              <li
                key={item.title}
                className="certs__row certs__row--animated"
                style={{ '--row-delay': `${idx * 45}ms` }}
              >
                <span className="certs__index tabular-nums">{item.index}</span>

                <div className="certs__main">
                  <h3 className="certs__item-title">{item.title}</h3>
                  <p className="certs__issuer">{item.issuer}</p>
                </div>

                <div className="certs__meta">
                  <span className="certs__type">{item.type}</span>
                  <span className="certs__year tabular-nums">{item.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
