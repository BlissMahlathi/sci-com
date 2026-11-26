import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RiSendPlaneLine, RiMailLine, RiPhoneLine, RiCheckLine, RiErrorWarningLine, RiShieldCheckLine } from 'react-icons/ri';
import PageHero from '../components/shared/PageHero';
import { contactInfo } from '../contents/index';

const ApplyPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    programme: 'Strata Control (SCO)',
    experience: 'New to the programme',
    preferredTiming: 'For May & October Exams',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) {
      errs.name = 'Full name is required';
    }
    if (!form.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!form.phone.trim()) {
      errs.phone = 'Contact number is required';
    }
    if (!form.programme) {
      errs.programme = 'Please select a programme';
    }
    if (!form.message.trim()) {
      errs.message = 'Please provide details or goals for your enquiry';
    }
    if (!form.consent) {
      errs.consent = 'Please confirm that you agree to POPIA personal data processing for your registration enquiry';
    }
    return errs;
  };

  const updateField = ({ target }) => {
    const { name, value, type, checked } = target;
    const fieldValue = type === 'checkbox' ? checked : value;
    setForm((current) => ({ ...current, [name]: fieldValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);

    const subject = `Registration Enquiry: ${form.programme} - ${form.name}`;
    const body = [
      'SCI-COM ACADEMY REGISTRATION ENQUIRY',
      '===================================',
      '',
      'APPLICANT DETAILS',
      `Full Name: ${form.name.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      '',
      'PROGRAMME SELECTION',
      `Programme: ${form.programme}`,
      `Experience Level: ${form.experience}`,
      `Target Timing: ${form.preferredTiming}`,
      '',
      'ADDITIONAL DETAILS & GOALS',
      form.message.trim(),
      '',
      '-----------------------------------',
      'Sent via Sci-Com Academy Registration Portal',
    ].join('\n');

    const mailtoUrl = `mailto:ScicomAcademy1@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // Open user's email client
    window.location.href = mailtoUrl;
  };

  return (
    <main>
      <PageHero
        eyebrow="Start Learning"
        title={
          <span>
            Register <span className="highlight">Now</span>
          </span>
        }
        subtitle="Complete your details below to prepare your registration email to Sci-Com Academy."
      />

      <section className="section" aria-label="Registration form section">
        <div className="container">
          <div className="apply-grid">
            {/* Aside with Info */}
            <aside className="apply-aside">
              <span>Quick Registration</span>
              <h2>Ready to take the next step?</h2>
              <p>
                Fill in the form with your details. Once submitted, your email application will open
                with all information prefilled so you can review and send it directly to our admissions team.
              </p>

              <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                  <RiMailLine style={{ color: 'var(--red)', fontSize: '1.25rem', marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', display: 'block' }}>Email Enquiries</span>
                    <strong style={{ color: 'var(--white)', fontSize: '0.9rem' }}>ScicomAcademy1@gmail.com</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                  <RiPhoneLine style={{ color: 'var(--red)', fontSize: '1.25rem', marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', display: 'block' }}>Call Us</span>
                    <strong style={{ color: 'var(--white)', fontSize: '0.9rem' }}>{contactInfo[0]?.PhoneNumber || '+27 76 286 1868'}</strong>
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: '2rem',
                  padding: '1rem',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderLeft: '3px solid var(--red)',
                  borderRadius: '4px',
                }}
              >
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)', margin: 0, lineHeight: 1.6 }}>
                  Targeted preparation for <strong>May &amp; October examinations</strong> with 15-day and 10-day online intensive classes.
                </p>
              </div>
            </aside>

            {/* Single Page Form */}
            <form
              id="registration-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Registration form"
            >
              <div className="apply-step">
                <span className="apply-step-eyebrow">Candidate Information</span>
                <h2>Your Registration Details</h2>

                {submitted && (
                  <div
                    style={{
                      padding: '0.85rem 1rem',
                      background: 'rgba(39, 174, 96, 0.12)',
                      border: '1px solid rgba(39, 174, 96, 0.4)',
                      borderRadius: '6px',
                      color: '#27ae60',
                      fontSize: '0.88rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <RiCheckLine style={{ fontSize: '1.2rem', flexShrink: 0 }} />
                    <span>Your email app has been opened with your prefilled details. Review and send it to complete registration.</span>
                  </div>
                )}

                {/* Name */}
                <div className="form-field">
                  <label htmlFor="name">
                    Full Name <span style={{ color: 'var(--red)' }}>*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={updateField}
                    placeholder="e.g. Sipho Ndlovu"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    style={errors.name ? { borderColor: 'var(--red)' } : {}}
                  />
                  {errors.name && (
                    <span style={{ color: 'var(--red)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <RiErrorWarningLine /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email and Phone in a Row */}
                <div className="form-field-row">
                  <div className="form-field">
                    <label htmlFor="email">
                      Email Address <span style={{ color: 'var(--red)' }}>*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={updateField}
                      placeholder="sipho@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      style={errors.email ? { borderColor: 'var(--red)' } : {}}
                    />
                    {errors.email && (
                      <span style={{ color: 'var(--red)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <RiErrorWarningLine /> {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone">
                      Phone Number <span style={{ color: 'var(--red)' }}>*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={updateField}
                      placeholder="+27 76 000 0000"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      style={errors.phone ? { borderColor: 'var(--red)' } : {}}
                    />
                    {errors.phone && (
                      <span style={{ color: 'var(--red)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <RiErrorWarningLine /> {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                {/* Programme Selection */}
                <div className="form-field-row">
                  <div className="form-field">
                    <label htmlFor="programme">Programme of Interest</label>
                    <select
                      id="programme"
                      name="programme"
                      value={form.programme}
                      onChange={updateField}
                    >
                      <option value="Strata Control (SCO)">Strata Control (SCO) - 15 Days</option>
                      <option value="Rock Mechanics Paper 1">Rock Mechanics Paper 1 - 10 Days</option>
                      <option value="Expert Mentorship">Expert Mentorship</option>
                      <option value="Other / General Enquiry">Other / General Enquiry</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="experience">Experience Level</label>
                    <select
                      id="experience"
                      name="experience"
                      value={form.experience}
                      onChange={updateField}
                    >
                      <option value="New to the programme">New to the programme</option>
                      <option value="Studying / preparing for exams">Studying / preparing for exams</option>
                      <option value="Working in the mining industry">Working in the mining industry</option>
                      <option value="Experienced professional">Experienced professional</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Exam Timing */}
                <div className="form-field">
                  <label htmlFor="preferredTiming">Target Examination Period</label>
                  <select
                    id="preferredTiming"
                    name="preferredTiming"
                    value={form.preferredTiming}
                    onChange={updateField}
                  >
                    <option value="For May & October Exams">For May &amp; October Exams</option>
                    <option value="May Examination Period">May Examination Period</option>
                    <option value="October Examination Period">October Examination Period</option>
                    <option value="General Preparation / Undecided">General Preparation / Undecided</option>
                  </select>
                </div>

                {/* Goals / Message */}
                <div className="form-field">
                  <label htmlFor="message">
                    Goals &amp; Information Needed <span style={{ color: 'var(--red)' }}>*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={updateField}
                    placeholder="Tell us about your mining background, target examination, or any specific questions you have..."
                    aria-invalid={Boolean(errors.message)}
                    style={errors.message ? { borderColor: 'var(--red)' } : {}}
                  />
                  {errors.message && (
                    <span style={{ color: 'var(--red)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <RiErrorWarningLine /> {errors.message}
                    </span>
                  )}
                </div>

                {/* POPIA Consent Checkbox */}
                <div
                  style={{
                    padding: '0.9rem',
                    background: 'var(--surface-2)',
                    border: errors.consent ? '1px solid var(--red)' : '1px solid var(--border)',
                    borderRadius: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                  }}
                >
                  <label
                    htmlFor="consent"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      color: 'var(--white-2)',
                      fontSize: '0.85rem',
                      lineHeight: '1.5',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={updateField}
                      style={{ marginTop: '0.2rem', accentColor: 'var(--red)', width: '1rem', height: '1rem' }}
                    />
                    <span>
                      <strong>POPIA Consent:</strong> I agree that Sci-Com Academy may process my personal information solely for educational correspondence, enrolment, and examination guidance in accordance with our{' '}
                      <Link to="/privacy-policy" target="_blank" style={{ color: 'var(--red)', textDecoration: 'underline' }}>
                        POPIA &amp; Privacy Policy
                      </Link>.
                    </span>
                  </label>
                  {errors.consent && (
                    <span style={{ color: 'var(--red)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem', marginLeft: '1.65rem' }}>
                      <RiErrorWarningLine /> {errors.consent}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <div className="apply-actions" style={{ marginTop: '1rem' }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    id="application-submit-btn"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <RiSendPlaneLine aria-hidden="true" /> Send via Email
                  </button>
                </div>

                <p className="apply-email-note">
                  Submitting validates your details and opens your email application with a prefilled message addressed to ScicomAcademy1@gmail.com. You can review and manually send it.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ApplyPage;
