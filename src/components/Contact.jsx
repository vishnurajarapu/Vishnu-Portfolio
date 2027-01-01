import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ArrowRight, ArrowUpRight, CheckIcon, CopyIcon } from './EditorialIcons';
import './Contact.css';

export function Contact() {
  const { contact } = PORTFOLIO_DATA;
  const [headerRef, headerVisible] = useReveal();
  const [headlineRef, headlineVisible] = useReveal();
  const [bodyRef, bodyVisible] = useReveal();

  const [copiedField, setCopiedField] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(''), 2200);
    } catch {
      setCopiedField('');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailTrimmed = formState.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({ ...formState });
    setFormState({ name: '', email: '', message: '' });
    setErrors({});
  };

  return (
    <section id="contact" className="section-forest contact" aria-labelledby="contact-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-eyebrow reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow-index">06</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>Contact</span>
          <span className="section-eyebrow-meta">Get in Touch</span>
        </div>

        <div
          ref={headlineRef}
          className={`contact__headline-wrap reveal reveal-delay-1${headlineVisible ? ' is-visible' : ''}`}
        >
          <h2 id="contact-heading" className="contact__headline">
            {contact.headline}
          </h2>
          <p className="contact__subtext">{contact.subtext}</p>
        </div>

        <div
          ref={bodyRef}
          className={`contact__grid reveal${bodyVisible ? ' is-visible' : ''}`}
        >
          {/* Direct Contact Directory */}
          <div className="contact__details">
            <div className="contact__item reveal-item" style={{ '--stagger': '60ms' }}>
              <span className="contact__label">Email</span>
              <div className="contact__value-row">
                <a href={`mailto:${contact.email}`} className="contact__link">
                  <span className="contact__link-text">{contact.email}</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className={`contact__copy${copiedField === 'email' ? ' is-copied' : ''}`}
                  onClick={() => handleCopy('email', contact.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <>
                      <CheckIcon size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact__item reveal-item" style={{ '--stagger': '120ms' }}>
              <span className="contact__label">Phone</span>
              <div className="contact__value-row">
                <a href={`tel:${contact.phone}`} className="contact__link tabular-nums">
                  <span className="contact__link-text">{contact.phone}</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className={`contact__copy${copiedField === 'phone' ? ' is-copied' : ''}`}
                  onClick={() => handleCopy('phone', contact.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <CheckIcon size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact__item reveal-item" style={{ '--stagger': '180ms' }}>
              <span className="contact__label">LinkedIn</span>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact__link"
              >
                <span className="contact__link-text">{contact.linkedinDisplay}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="contact__item reveal-item" style={{ '--stagger': '240ms' }}>
              <span className="contact__label">GitHub</span>
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact__link"
              >
                <span className="contact__link-text">{contact.githubDisplay}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Editorial Contact Form */}
          <div className="contact__form-wrap reveal-item" style={{ '--stagger': '140ms' }}>
            {submittedData ? (
              <div className="contact__success" role="status" aria-live="polite">
                <span className="contact__success-kicker">Message Ready</span>
                <h3 className="contact__success-title">
                  Thank you, {submittedData.name}.
                </h3>
                <p className="contact__success-text">
                  Your message has been prepared. Since this portfolio runs as a static website, send it directly through your email client below to reach {contact.email}.
                </p>
                <div className="contact__success-actions">
                  <a
                    href={buildMailtoHref(submittedData)}
                    className="btn-editorial btn-editorial--ivory btn-editorial--diagonal"
                  >
                    <span>Open in Email Client</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <button
                    type="button"
                    className="contact__reset editorial-underline"
                    onClick={() => setSubmittedData(null)}
                  >
                    Write another message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__field">
                  <label htmlFor="contact-name" className="contact__field-label">
                    Name
                  </label>
                  <div className="contact__input-wrap">
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`contact__input${errors.name ? ' has-error' : ''}`}
                    />
                  </div>
                  {errors.name && (
                    <span id="error-name" className="contact__error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__field-label">
                    Email
                  </label>
                  <div className="contact__input-wrap">
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`contact__input${errors.email ? ' has-error' : ''}`}
                    />
                  </div>
                  {errors.email && (
                    <span id="error-email" className="contact__error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message" className="contact__field-label">
                    Message
                  </label>
                  <div className="contact__input-wrap">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      placeholder="Share your idea, opportunity, or note..."
                      value={formState.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`contact__input contact__textarea${errors.message ? ' has-error' : ''}`}
                    />
                  </div>
                  {errors.message && (
                    <span id="error-message" className="contact__error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn-editorial btn-editorial--ivory contact__submit">
                  <span>Send Message</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
