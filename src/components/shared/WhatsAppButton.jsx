import { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { RiWhatsappLine, RiCloseLine, RiSendPlaneFill } from 'react-icons/ri';
import { contactInfo } from '../../contents/index';

const QUICK_TOPICS = [
  {
    id: 'sco',
    label: 'Strata Control (SCO)',
    message: 'Hello Sci-Com Academy, I would like to enquire about the Strata Control (SCO) 15-day online classes for the May & October exams.',
  },
  {
    id: 'rmc',
    label: 'RMC Paper 1',
    message: 'Hello Sci-Com Academy, I would like to enquire about the RMC Paper 1 10-day online classes for the May & October exams.',
  },
  {
    id: 'mentorship',
    label: 'Mentorship',
    message: 'Hello Sci-Com Academy, I would like to learn more about your Rock Engineering mentorship programme.',
  },
  {
    id: 'general',
    label: 'General Enquiry',
    message: 'Hello Sci-Com Academy, I would like to ask a question about your programmes and registration.',
  },
];

const WhatsAppButton = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const defaultTopic = useMemo(() => {
    if (pathname.includes('mentorship')) return QUICK_TOPICS[2];
    if (pathname.includes('programmes')) return QUICK_TOPICS[0];
    return QUICK_TOPICS[3];
  }, [pathname]);

  const [selectedTopic, setSelectedTopic] = useState(defaultTopic.id);
  const [customMessage, setCustomMessage] = useState('');

  const phoneDigits = (contactInfo[0]?.PhoneNumber || '+27 76 286 1868').replace(/\D/g, '');
  const activeTopicObj = QUICK_TOPICS.find((t) => t.id === selectedTopic) || defaultTopic;
  const finalMessage = customMessage.trim() || activeTopicObj.message;
  const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(finalMessage)}`;

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic.id);
    setCustomMessage('');
  };

  const handleStartChat = (e) => {
    if (isSending) {
      e.preventDefault();
      return;
    }
    setIsSending(true);
    setTimeout(() => {
      setOpen(false);
      setIsSending(false);
    }, 1200);
  };

  return (
    <div className="whatsapp-widget">
      {open && (
        <div
          className="whatsapp-popover"
          role="dialog"
          aria-label="WhatsApp Quick Chat"
        >
          <div className="whatsapp-popover-header">
            <div className="whatsapp-popover-title">
              <RiWhatsappLine aria-hidden="true" />
              <div>
                <strong>Sci-Com Academy</strong>
                <span>Typically replies shortly</span>
              </div>
            </div>
            <button
              type="button"
              className="whatsapp-popover-close"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
            >
              <RiCloseLine aria-hidden="true" />
            </button>
          </div>

          <div className="whatsapp-popover-body">
            <p className="whatsapp-popover-prompt">Choose a topic or write your message:</p>
            <div className="whatsapp-topic-chips">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  className={`whatsapp-topic-chip ${selectedTopic === topic.id && !customMessage.trim() ? 'active' : ''}`}
                  onClick={() => handleTopicSelect(topic)}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              className="whatsapp-popover-input"
              placeholder={activeTopicObj.message}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              aria-label="Custom WhatsApp message"
            />

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`whatsapp-popover-send ${isSending ? 'disabled' : ''}`}
              onClick={handleStartChat}
              aria-disabled={isSending}
            >
              <RiSendPlaneFill aria-hidden="true" />
              {isSending ? 'Opening WhatsApp...' : 'Start WhatsApp Chat'}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        className="whatsapp-button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Chat with Sci-Com Academy on WhatsApp"
      >
        {open ? <RiCloseLine aria-hidden="true" /> : <RiWhatsappLine aria-hidden="true" />}
        <span>{open ? 'Close' : 'Chat on WhatsApp'}</span>
      </button>
    </div>
  );
};

export default WhatsAppButton;
