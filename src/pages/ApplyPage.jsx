import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  RiSendPlaneLine,
  RiWhatsappLine,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCheckLine,
  RiErrorWarningLine,
  RiSparklingLine,
} from 'react-icons/ri';
import PageHero from '../components/shared/PageHero';
import { contactInfo } from '../contents/index';

const STORAGE_KEY = 'scicom_apply_draft';

const PROGRAMME_DETAILS = {
  'Strata Control (SCO)': {
    badge: '15 days online classes • For May & October Exams',
    note: 'Covers core Strata Control theory, underground support principles, and exam technique.',
  },
  'Rock Mechanics Paper 1': {
    badge: '10 days online classes • For May & October Exams',
    note: 'Intensive Rock Mechanics Paper 1 preparation and structured problem-solving.',
  },
  'Expert Mentorship': {
    badge: 'Career & Exam Guidance • Ongoing Support',
    note: 'Personalised direction from production into rock engineering, study planning, and Q&A.',
  },
  'Other / General Enquiry': {
    badge: 'Flexible Pathway',
    note: 'Tell us your background and our tutors will recommend the right starting point.',
  },
};

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  programme: '',
  experience: '',
  preferredTiming: 'For May & October Exams',
  goals: '',
  consent: false,
};

const ApplyPage = () => {
  const formRef = useRef(null);
  const navigationTimeoutRef = useRef(null);
  const submitTimeoutRef = useRef(null);
  const [step, setStep] = useState(1);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      return saved ? { ...INITIAL_FORM, ...JSON.parse(saved) } : INITIAL_FORM;
    } catch {
      return INITIAL_FORM;
    }
  });
  const [errors, setErrors] = useState({});
  const [dispatchChannel, setDispatchChannel] = useState(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {
      // ignore storage errors
    }
  }, [form]);

  useEffect(() => {
    if (!formRef.current?.children?.length) return;
    gsap.fromTo(
      formRef.current.children,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.45, ease: 'power2.out' }
    );
  }, [step]);

  const updateField = ({ target }) => {
    const { name, value, type, checked } = target;
    const fieldValue = type === 'checkbox' ? checked : value;
    setForm((current) => ({ ...current, [name]: fieldValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateStep = (targetStep) => {
    const errs = {};
    if (targetStep === 1) {
      if (!form.name.trim()) errs.name = 'Full name is required';
      if (!form.email.trim()) {
        errs.email = 'Email address is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errs.email = 'Please enter a valid email address';
      }
      if (!form.phone.trim()) errs.phone = 'Phone / WhatsApp number is required';
    }

    if (targetStep === 2) {
      if (!form.programme) errs.programme = 'Please select a programme';
      if (!form.experience) errs.experience = 'Please select your experience level';
    }

    if (targetStep === 3) {
      if (!form.preferredTiming) errs.preferredTiming = 'Please select a target exam period';
      if (!form.goals.trim()) errs.goals = 'Please share your goals or questions';
      if (!form.consent) {
        errs.consent = 'Please confirm POPIA consent before sending your application';
      }
    }
    return errs;
  };

  useEffect(() => {
    return () => {
      if (navigationTimeoutRef.current) clearTimeout(navigationTimeoutRef.current);
      if (submitTimeoutRef.current) clearTimeout(submitTimeoutRef.current);
    };
  }, []);

  const nextStep = () => {
    if (isNavigating) return;
    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setIsNavigating(true);
    setStep((current) => Math.min(current + 1, 3));
    navigationTimeoutRef.current = setTimeout(() => {
      setIsNavigating(false);
    }, 450);
  };

  const previousStep = () => {
    if (isNavigating) return;
    setErrors({});
    setIsNavigating(true);
    setStep((current) => Math.max(current - 1, 1));
    navigationTimeoutRef.current = setTimeout(() => {
      setIsNavigating(false);
    }, 450);
  };

  const jumpToStep = (target) => {
    if (isNavigating || target >= step) return;
    setErrors({});
    setIsNavigating(true);
    setStep(target);
    navigationTimeoutRef.current = setTimeout(() => {
      setIsNavigating(false);
    }, 450);
  };

  const buildApplicationMessage = () =>
    [
      'SCI-COM ACADEMY APPLICATION',
      '===========================',
      '',
      'APPLICANT DETAILS',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      '',
      'PROGRAMME & READINESS',
      `Programme: ${form.programme}`,
      `Experience Level: ${form.experience}`,
      `Target Exam Period: ${form.preferredTiming}`,
      '',
      'GOALS & QUESTIONS',
      form.goals.trim(),
      '',
      'Sent from the Sci-Com Academy onboarding portal',
    ].join('\n');

  const handleDispatch = (channel, event) => {
    if (event) event.preventDefault();
    if (isSubmitting) return;

    const stepErrors = validateStep(3);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    setIsSubmitting(true);
    setDispatchChannel(channel);
    const message = buildApplicationMessage();

    if (channel === 'whatsapp') {
      const phoneDigits = (contactInfo[0]?.PhoneNumber || '+27 76 286 1868').replace(/\D/g, '');
      const waUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      const academyEmail = contactInfo[1]?.Email || 'ScicomAcademy1@gmail.com';
      const subject = `Application enquiry: ${form.programme} - ${form.name.trim()}`;
      window.location.href = `mailto:${academyEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }

    // Cooldown prevents spam clicking while allowing user to retry after 2.5s if needed
    submitTimeoutRef.current = setTimeout(() => {
      setIsSubmitting(false);
    }, 2500);
  };

  const selectedProgrammeMeta = PROGRAMME_DETAILS[form.programme];

  return (
    <main>
      <PageHero
        eyebrow="Start Learning"
        title={<span>Apply <span className="highlight">Now</span></span>}
        subtitle="Complete our guided 3-step onboarding and send your details directly via Email or WhatsApp."
      />
      <section className="section" aria-label="Application onboarding">
        <div className="container">
          <div className="apply-grid">
            <aside className="apply-aside">
              <span>Onboarding in 3 steps</span>
              <h2>Tell us where you want to grow.</h2>
              <p>
                Answer a few quick questions and choose whether to send your prefilled application via Email or WhatsApp.
              </p>

              <div className="apply-progress" aria-label={`Step ${step} of 3`}>
                {[
                  { num: 1, label: 'About You' },
                  { num: 2, label: 'Programme' },
                  { num: 3, label: 'Goals & Send' },
                ].map(({ num, label }) => {
                  const isDone = num < step;
                  const isActive = num === step;
                  return (
                    <button
                      type="button"
                      key={num}
                      onClick={() => jumpToStep(num)}
                      className={`apply-progress-item ${isActive || isDone ? 'active' : ''} ${isDone ? 'clickable' : ''}`}
                      disabled={num > step || isNavigating}
                    >
                      <b>{isDone ? <RiCheckLine aria-hidden="true" /> : num}</b>
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {selectedProgrammeMeta && (
                <div className="apply-smart-hint">
                  <div className="apply-smart-hint-title">
                    <RiSparklingLine aria-hidden="true" />
                    <span>{form.programme}</span>
                  </div>
                  <small>{selectedProgrammeMeta.badge}</small>
                  <p>{selectedProgrammeMeta.note}</p>
                </div>
              )}
            </aside>

            <form
              ref={formRef}
              id="application-form"
              onSubmit={(e) => handleDispatch('email', e)}
              noValidate
              aria-label="Application onboarding form"
            >
              {step === 1 && (
                <div className="apply-step">
                  <span className="apply-step-eyebrow">Step 1 of 3</span>
                  <h2>About you</h2>

                  <div className="form-field">
                    <label htmlFor="name">
                      Full Name <span style={{ color: 'var(--red)' }}>*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={updateField}
                      placeholder="e.g. Fumani Vukeya"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      style={errors.name ? { borderColor: 'var(--red)' } : {}}
                    />
                    {errors.name && (
                      <span className="field-error">
                        <RiErrorWarningLine aria-hidden="true" /> {errors.name}
                      </span>
                    )}
                  </div>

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
                        placeholder="you@email.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        style={errors.email ? { borderColor: 'var(--red)' } : {}}
                      />
                      {errors.email && (
                        <span className="field-error">
                          <RiErrorWarningLine aria-hidden="true" /> {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone">
                        Phone / WhatsApp <span style={{ color: 'var(--red)' }}>*</span>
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
                        <span className="field-error">
                          <RiErrorWarningLine aria-hidden="true" /> {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-primary apply-next"
                    onClick={nextStep}
                    disabled={isNavigating}
                  >
                    Continue <RiArrowRightLine aria-hidden="true" />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="apply-step">
                  <span className="apply-step-eyebrow">Step 2 of 3</span>
                  <h2>Your programme</h2>

                  <div className="form-field">
                    <label htmlFor="programme">
                      Programme of interest <span style={{ color: 'var(--red)' }}>*</span>
                    </label>
                    <select
                      id="programme"
                      name="programme"
                      value={form.programme}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.programme)}
                      style={errors.programme ? { borderColor: 'var(--red)' } : {}}
                    >
                      <option value="" disabled>Select a programme</option>
                      <option value="Strata Control (SCO)">Strata Control (SCO) — 15 days online</option>
                      <option value="Rock Mechanics Paper 1">Rock Mechanics Paper 1 — 10 days online</option>
                      <option value="Expert Mentorship">Expert Mentorship</option>
                      <option value="Other / General Enquiry">Other / Not sure yet</option>
                    </select>
                    {errors.programme && (
                      <span className="field-error">
                        <RiErrorWarningLine aria-hidden="true" /> {errors.programme}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="experience">
                      Current experience or level <span style={{ color: 'var(--red)' }}>*</span>
                    </label>
                    <select
                      id="experience"
                      name="experience"
                      value={form.experience}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.experience)}
                      style={errors.experience ? { borderColor: 'var(--red)' } : {}}
                    >
                      <option value="" disabled>Select your experience level</option>
                      <option value="New to the programme">New to the programme</option>
                      <option value="Studying or currently preparing">Studying or currently preparing</option>
                      <option value="Working in the mining industry">Working in the mining industry</option>
                      <option value="Experienced / seeking advancement">Experienced / seeking advancement</option>
                    </select>
                    {errors.experience && (
                      <span className="field-error">
                        <RiErrorWarningLine aria-hidden="true" /> {errors.experience}
                      </span>
                    )}
                  </div>

                  <div className="apply-actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={previousStep}
                      disabled={isNavigating}
                    >
                      <RiArrowLeftLine aria-hidden="true" /> Back
                    </button>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={nextStep}
                      disabled={isNavigating}
                    >
                      Continue <RiArrowRightLine aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="apply-step">
                  <span className="apply-step-eyebrow">Step 3 of 3</span>
                  <h2>Goals &amp; submission</h2>

                  <div className="apply-summary-card">
                    <div>
                      <span>Applicant</span>
                      <strong>{form.name}</strong>
                    </div>
                    <div>
                      <span>Programme</span>
                      <strong>{form.programme}</strong>
                    </div>
                    <div>
                      <span>Level</span>
                      <strong>{form.experience}</strong>
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="preferredTiming">Target examination period</label>
                    <select
                      id="preferredTiming"
                      name="preferredTiming"
                      value={form.preferredTiming}
                      onChange={updateField}
                    >
                      <option value="For May & October Exams">For May &amp; October Exams</option>
                      <option value="May Examination Period">May Examination Period</option>
                      <option value="October Examination Period">October Examination Period</option>
                      <option value="Just gathering information">Just gathering information</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="goals">
                      What would you like to achieve? <span style={{ color: 'var(--red)' }}>*</span>
                    </label>
                    <textarea
                      id="goals"
                      name="goals"
                      rows={4}
                      value={form.goals}
                      onChange={updateField}
                      placeholder="Tell us about your goals, exam or career plans..."
                      aria-invalid={Boolean(errors.goals)}
                      style={errors.goals ? { borderColor: 'var(--red)' } : {}}
                    />
                    {errors.goals && (
                      <span className="field-error">
                        <RiErrorWarningLine aria-hidden="true" /> {errors.goals}
                      </span>
                    )}
                  </div>

                  <div className={`apply-consent-box ${errors.consent ? 'has-error' : ''}`}>
                    <label htmlFor="consent" className="apply-confirm">
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={updateField}
                      />
                      <span>
                        <strong>POPIA Consent:</strong> I agree that Sci-Com Academy may process my personal information for educational correspondence and enrolment in accordance with our{' '}
                        <Link to="/privacy-policy" target="_blank" style={{ color: 'var(--red)', textDecoration: 'underline' }}>
                          POPIA &amp; Privacy Policy
                        </Link>.
                      </span>
                    </label>
                    {errors.consent && (
                      <span className="field-error" style={{ marginLeft: '1.65rem' }}>
                        <RiErrorWarningLine aria-hidden="true" /> {errors.consent}
                      </span>
                    )}
                  </div>

                  {dispatchChannel && (
                    <div className="apply-success-banner">
                      <RiCheckLine aria-hidden="true" />
                      <span>
                        {dispatchChannel === 'whatsapp'
                          ? 'WhatsApp has been opened with your prefilled application. Press send in WhatsApp to finish.'
                          : 'Your email app has been opened with your prefilled application. Press send to finish.'}
                      </span>
                    </div>
                  )}

                  <div className="apply-actions apply-actions-submit">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={previousStep}
                      disabled={isNavigating || isSubmitting}
                    >
                      <RiArrowLeftLine aria-hidden="true" /> Back
                    </button>
                    <div className="apply-submit-group">
                      <button
                        type="button"
                        className="btn-whatsapp"
                        id="application-whatsapp-btn"
                        onClick={() => handleDispatch('whatsapp')}
                        disabled={isSubmitting}
                      >
                        <RiWhatsappLine aria-hidden="true" />{' '}
                        {isSubmitting && dispatchChannel === 'whatsapp' ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
                      </button>
                      <button
                        type="submit"
                        className="btn-primary"
                        id="application-submit-btn"
                        disabled={isSubmitting}
                      >
                        <RiSendPlaneLine aria-hidden="true" />{' '}
                        {isSubmitting && dispatchChannel === 'email' ? 'Opening Email...' : 'Send via Email'}
                      </button>
                    </div>
                  </div>
                  <p className="apply-email-note">
                    Choose WhatsApp or Email — your details are prefilled so you can review and send right away.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ApplyPage;
