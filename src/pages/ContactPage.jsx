import { Link } from 'react-router-dom';
import {
  RiArrowRightLine,
  RiPhoneLine,
  RiMailLine,
} from 'react-icons/ri';
import PageHero from '../components/shared/PageHero';
import { contactInfo , bankInfo} from '../contents/index';


const ContactPage = () => (
  <main>
    <PageHero
      eyebrow="Get In Touch"
      title={<span>Contact <span className="highlight">Us</span></span>}
      subtitle="SCO • RMC Paper 1 • Mentorship"
      titleId="contact-title"
    />
    <section className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-intro">
          <span>Start a conversation</span>
          <h2>Ask about SCO, Rock Mechanics Paper 1, mentorship, dates, fees or the right preparation path for you.</h2>
        </div>

        <div className="contact-details">
          <a className="contact-detail-card" href="tel:+27762861868" id="contact-phone">
            <RiPhoneLine aria-hidden="true" />
            <div>
              <p>Contact us</p>
              <strong>{contactInfo[0].PhoneNumber}</strong>
              <span>Call to discuss your training.</span>
            </div>
          </a>

          <a className="contact-detail-card" href="mailto:ScicomAcademy1@gmail.com" id="contact-email">
            <RiMailLine aria-hidden="true" />
            <div>
              <p>Email</p>
              <strong>{contactInfo[1].Email}</strong>
              <span>Send your enquiry by email.</span>
            </div>
          </a>
        </div>

        <aside className="contact-banking-card" aria-labelledby="banking-title">
          <h2 id="banking-title">Banking details</h2>
          <dl>
            <div><dt>Bank</dt><dd>{bankInfo.BankType}</dd></div>
            <div><dt>Acc No</dt><dd>{bankInfo.AcoountNumber}</dd></div>
            <div><dt>Branch code</dt><dd>{bankInfo.BranchCode}</dd></div>
          </dl>
        </aside>

        <div className="contact-course-banner">
          <div>
            <span>Find the right programme</span>
            <h2>Tell us what you are preparing for.</h2>
            <p>The academy can guide your enquiry toward the right preparation path.</p>
            <Link to="/programmes" className="btn-primary" id="contact-view-courses">
              View Courses <RiArrowRightLine aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default ContactPage;
