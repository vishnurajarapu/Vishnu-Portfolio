import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ArrowRight, ArrowUpRight } from './EditorialIcons';
import './FeaturedProject.css';

export function FeaturedProject() {
  const { featuredProject } = PORTFOLIO_DATA;
  const [headerRef, headerVisible] = useReveal();
  const [cardRef, cardVisible] = useReveal();
  const [plateRef, plateVisible] = useReveal();

  return (
    <section id="projects" className="section-forest project" aria-labelledby="project-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-eyebrow reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow-index">{featuredProject.index}</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>Featured Project</span>
          <span className="section-eyebrow-meta">Selected Work</span>
        </div>

        <article className="project__showcase">
          {/* Left Editorial Column */}
          <div
            ref={cardRef}
            className={`project__editorial reveal reveal-delay-1${cardVisible ? ' is-visible' : ''}`}
          >
            <div>
              <div className="project__badge-row">
                <span className="project__badge">{featuredProject.achievement}</span>
                <span className="project__edition">
                  <span>Case Monograph &middot; 01</span>
                  <ArrowUpRight size={12} />
                </span>
              </div>

              <h2 id="project-heading" className="project__title">
                {featuredProject.title}
              </h2>
              <p className="project__subtitle">{featuredProject.subtitle}</p>

              <p className="project__description">{featuredProject.description}</p>
            </div>

            <div className="project__features-block">
              <h3 className="project__features-label">Key Features</h3>
              <ul className="project__features-list">
                {featuredProject.features.map((feature, idx) => (
                  <li
                    key={feature.index}
                    className="project__feature-item reveal-item"
                    style={{ '--stagger': `${100 + idx * 65}ms` }}
                  >
                    <span className="project__feature-index tabular-nums">
                      {feature.index}
                    </span>
                    <div className="project__feature-copy">
                      <span className="project__feature-title">{feature.title}</span>
                      <span className="project__feature-note">{feature.note}</span>
                    </div>
                    <span className="project__feature-arrow" aria-hidden="true">
                      <ArrowRight size={13} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Typographic Architectural Plate (honest conceptual overview, no fake UI screenshot) */}
          <div
            ref={plateRef}
            className={`project__plate-reveal reveal reveal-delay-2${plateVisible ? ' is-visible' : ''}`}
          >
            <div
              className="project__plate-frame"
              aria-label="Conceptual feature overview for MediAnalyzeAI"
            >
              <div className="project__plate-clip">
                <div className="project__plate">
                  <div className="project__plate-header">
                    <span>System Overview</span>
                    <span>2026</span>
                  </div>

                  <div className="project__plate-center">
                    <span className="project__plate-kicker">Workflow Architecture</span>
                    <div className="project__flow" aria-hidden="true">
                      <div
                        className="project__flow-node project__flow-node--input reveal-item"
                        style={{ '--stagger': '160ms' }}
                      >
                        <span className="project__flow-tag">Input</span>
                        <span className="project__flow-name">Medical Report</span>
                      </div>
                      <span className="project__flow-connector project__flow-connector--1" />
                      <div
                        className="project__flow-node project__flow-node--core reveal-item"
                        style={{ '--stagger': '250ms' }}
                      >
                        <span className="project__flow-tag">Analysis</span>
                        <span className="project__flow-name">MediAnalyzeAI</span>
                        <span className="project__flow-sub">Simplified Summaries</span>
                      </div>
                      <span className="project__flow-connector project__flow-connector--2" />
                      <div
                        className="project__flow-grid reveal-item"
                        style={{ '--stagger': '340ms' }}
                      >
                        <span>Abnormal Detection</span>
                        <span>Health Suggestions</span>
                        <span>Report History</span>
                        <span>Hospital Guidance</span>
                      </div>
                      <span className="project__flow-connector project__flow-connector--3" />
                      <div
                        className="project__flow-node project__flow-node--output reveal-item"
                        style={{ '--stagger': '430ms' }}
                      >
                        <span className="project__flow-tag">Interface</span>
                        <span className="project__flow-name">Interactive Dashboard</span>
                      </div>
                    </div>
                  </div>

                  <div className="project__plate-footer">
                    <span>{featuredProject.achievement}</span>
                    <span className="project__plate-caption">
                      <span>Conceptual Diagram</span>
                      <ArrowUpRight size={11} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
