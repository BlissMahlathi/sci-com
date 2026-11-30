import { Link } from 'react-router-dom';
import {
  RiArrowRightLine,
  RiPhoneLine,
  RiMailLine,
  RiWhatsappLine,
} from 'react-icons/ri';
import PageHero from '../components/shared/PageHero';
import { contactInfo , bankInfo} from '../contents/index';


const ContactPage = () => {
  const phoneNumber = contactInfo[0]?.PhoneNumber || '+27 76 286 1868';
  const emailAddress = contactInfo[1]?.Email || 'ScicomAcademy1@gmail.com';
  const phoneDigits = phoneNumber.replace(/\D/g, '');
  const telHref = `tel:${phoneNumber.replace(/\s+/g, '')}`;
  const whatsappHref = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    'Hello Sci-Com Academy, I would like to ask about your training.'
  )}`;
  const mailtoHref = `mailto:${emailAddress}?subject=${encodeURIComponent(
    'Course & Training Enquiry'
  )}&body=${encodeURIComponent(
    'Hello Sci-Com Academy,\n\nI would like to enquire about your courses (SCO / RMC Paper 1 / Mentorship).\n\nName:\nPhone:\nMessage:\n'
  )}`;

  return (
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

          <div className="contact-details contact-details-three">
            <a
              className="contact-detail-card contact-whatsapp-card"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp"
            >
              <RiWhatsappLine aria-hidden="true" />
              <div>
                <p>WhatsApp</p>
                <strong>{phoneNumber}</strong>
                <span>Message the academy directly on WhatsApp.</span>
              </div>
            </a>

            <a className="contact-detail-card" href={telHref} id="contact-phone">
              <RiPhoneLine aria-hidden="true" />
              <div>
                <p>Call us</p>
                <strong>{phoneNumber}</strong>
                <span>Tap or click to call and discuss your training.</span>
              </div>
            </a>

            <a className="contact-detail-card" href={mailtoHref} id="contact-email">
              <RiMailLine aria-hidden="true" />
              <div>
                <p>Email</p>
                <strong>{emailAddress}</strong>
                <span>Click to send an enquiry by email.</span>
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
};

export default ContactPage;
