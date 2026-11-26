import PageHero from '../components/shared/PageHero';
import { RiShieldCheckLine, RiLockPasswordLine, RiUserSmileLine, RiMailLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';

const PrivacyPolicyPage = () => (
  <main>
    <PageHero
      eyebrow="Compliance &amp; Governance"
      title={
        <span>
          POPIA &amp; Data <span className="highlight">Privacy</span>
        </span>
      }
      subtitle="How Sci-Com Academy collects, processes, and protects your personal information under South Africa's Protection of Personal Information Act (POPIA)."
    />

    <section className="section">
      <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {/* Key Summary Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.25rem',
            }}
          >
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderLeft: '4px solid var(--red)',
                borderRadius: '8px',
                padding: '1.5rem',
              }}
            >
              <RiShieldCheckLine style={{ color: 'var(--red)', fontSize: '1.75rem', marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>POPIA Compliant</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--muted)', margin: 0 }}>
                We process your personal information strictly according to lawful conditions under Act 4 of 2013.
              </p>
            </div>

            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderLeft: '4px solid var(--red)',
                borderRadius: '8px',
                padding: '1.5rem',
              }}
            >
              <RiLockPasswordLine style={{ color: 'var(--red)', fontSize: '1.75rem', marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Strict Confidentiality</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--muted)', margin: 0 }}>
                Your contact and enrolment data is never sold, rented, or shared with unauthorized third parties.
              </p>
            </div>

            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderLeft: '4px solid var(--red)',
                borderRadius: '8px',
                padding: '1.5rem',
              }}
            >
              <RiUserSmileLine style={{ color: 'var(--red)', fontSize: '1.75rem', marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Candidate Rights</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--muted)', margin: 0 }}>
                You have the right to request access, correction, or deletion of your personal records at any time.
              </p>
            </div>
          </div>

          {/* Policy Detailed Sections */}
          <article
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              lineHeight: '1.75',
            }}
          >
            <section>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>
                1. Purpose of this Policy
              </h2>
              <p style={{ color: 'var(--white-2)', fontSize: '0.95rem' }}>
                Sci-Com Academy is dedicated to safeguarding your privacy in compliance with South Africa's
                <strong> Protection of Personal Information Act, 2013 (POPIA)</strong>. This policy explains what
                information we collect, why we collect it, how it is secured, and your rights as a candidate or visitor.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>
                2. What Information We Collect
              </h2>
              <p style={{ color: 'var(--white-2)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                When you enquire about or register for our Strata Control (SCO), Rock Mechanics Paper 1 (RMC), or mentorship programmes, we collect:
              </p>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--muted)', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <li>Full name and surname</li>
                <li>Email address and telephone/mobile number</li>
                <li>Selected programme of interest, current study level, and target examination period</li>
                <li>Candidate notes, learning background, or specific examination preparation goals</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>
                3. Purpose of Processing &amp; Lawful Basis
              </h2>
              <p style={{ color: 'var(--white-2)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                Under Section 11 of POPIA, we process candidate information solely on the basis of consent and for legitimate educational purposes, including:
              </p>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--muted)', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <li>Processing candidate course applications and enrolment correspondence.</li>
                <li>Communicating examination schedules, live class links, and mentorship timetables.</li>
                <li>Providing academic support, technical Q&amp;A, and candidate guidance.</li>
                <li>Administrative record keeping and accounting requirements.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>
                4. Data Protection &amp; Direct Email Dispatch
              </h2>
              <p style={{ color: 'var(--white-2)', fontSize: '0.95rem' }}>
                Our registration interface utilizes a client-side prefilled email workflow. Your submission is not stored in an unsecured public database; rather, it prepares a message that you review and dispatch directly through your authenticated email client to our secure academy address (<code>ScicomAcademy1@gmail.com</code>).
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>
                5. Third-Party Disclosures
              </h2>
              <p style={{ color: 'var(--white-2)', fontSize: '0.95rem' }}>
                Sci-Com Academy does <strong>not</strong> sell, rent, trade, or distribute your personal information to third parties. Information is accessed strictly by authorized tutors and administrators on a need-to-know basis.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>
                6. Your Rights Under POPIA
              </h2>
              <p style={{ color: 'var(--white-2)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                As a data subject under POPIA, you have the right to:
              </p>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--muted)', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <li>Request access to any personal information we hold regarding you.</li>
                <li>Request the rectification or updating of inaccurate, outdated, or incomplete details.</li>
                <li>Request the destruction or deletion of your personal records at any time.</li>
                <li>Object to the processing of your personal information where applicable.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>
                7. Information Officer &amp; Inquiries
              </h2>
              <p style={{ color: 'var(--white-2)', fontSize: '0.95rem', marginBottom: '1rem' }}>
                If you have any questions or wish to exercise your rights under POPIA, please reach out directly:
              </p>
              <div
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <RiMailLine style={{ color: 'var(--red)', fontSize: '1.5rem', flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--white)' }}>Sci-Com Academy Information Officer</strong>
                  <a href="mailto:ScicomAcademy1@gmail.com" style={{ color: 'var(--red)', fontSize: '0.9rem', textDecoration: 'underline' }}>
                    ScicomAcademy1@gmail.com
                  </a>
                </div>
              </div>
            </section>
          </article>

          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <Link to="/apply" className="btn-primary" style={{ display: 'inline-flex' }}>
              Proceed to Registration
            </Link>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default PrivacyPolicyPage;
