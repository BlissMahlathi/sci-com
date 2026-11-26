import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  RiArrowRightLine,
} from 'react-icons/ri';
import { Badge } from '../ui/badge';
import SectionHeader from '../shared/SectionHeader';
import { PROGRAMMES, contactInfo } from '../../contents/index';

gsap.registerPlugin(ScrollTrigger);



const Programmes = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.programme-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.programmes-grid',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section bg-surface-2" id="programmes" ref={sectionRef} aria-labelledby="programmes-title">
      <div className="container">
        <SectionHeader
          eyebrow="Learning Pathways"
          title={<span id="programmes-title">Our <span style={{ color: 'var(--red)' }}>Programmes</span></span>}
          subtitle="Professional study with mining context. Explore focused courses and mentorship pathways designed for serious learners."
        />

        <div className="programmes-grid">
          {PROGRAMMES.map(({ id, icon:Icon, title, desc, details, price, examBadge }) => {
            const academyEmail = contactInfo[1]?.Email || 'ScicomAcademy1@gmail.com';
            const enquirySubject = `Enquiry on ${title}`;
            const enquiryBody = [
              'Hello Sci-Com Academy Team,',
              '',
              `I would like to learn more and enquire about the ${title} course (${details.join(' • ')}).`,
              '',
              'Name:',
              'Phone Number:',
              'Target Exam Period (May / October):',
              'Questions:',
            ].join('\n');
            const mailtoUrl = `mailto:${academyEmail}?subject=${encodeURIComponent(enquirySubject)}&body=${encodeURIComponent(enquiryBody)}`;

            return (
              <div className="programme-card" key={id} id={`programme-${id}`}>
                <div className="programme-icon">
                  <Icon size={32} />
                </div>
                <h3 className="programme-title">{title}</h3>
                <p className="programme-desc">{desc}</p>

                <div className="programme-details">
                  {details.map((detail) => (
                    <Badge
                      key={detail}
                      variant={examBadge ? 'accent' : 'default'}
                      className="level-badge"
                    >
                      {detail}
                    </Badge>
                  ))}
                </div>

                {price && <div className="programme-price">{price}</div>}
                <a
                  href={mailtoUrl}
                  className="programme-link"
                  id={`programme-learn-more-${id}`}
                  aria-label={`Learn more about ${title} via email`}
                >
                  Learn More <RiArrowRightLine aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Programmes;
