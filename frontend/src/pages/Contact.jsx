import { useState } from 'react';
import { Clock, Mail, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import useCatalog from '../hooks/useCatalog';
import { businessInfo } from '../data/businessInfo';

export default function Contact() {
  const { demoMode, loading } = useCatalog();
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setSubmitting(true);
    try {
      await api.post('/contact', values);
      form.reset();
      toast.success('Thank you! Your message has been received.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to send your message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero"><div><span className="eyebrow" style={{ color: '#f2ca83' }}>We are here to help</span><h1>Contact Us</h1></div></section>
      <section className="section"><div className="container contact-grid">
        <div>
          <span className="eyebrow">Get in touch</span><h2 className="section-title">We would love to hear from you</h2>
          <p style={{ color: '#715f57', lineHeight: 1.85 }}>Ask us about a sweet, a gift box, or an order. For ingredient or allergen questions, please check with us before ordering.</p>
          <div style={{ display: 'grid', gap: 14, marginTop: 24 }}>
            <a className="panel" href={`tel:${businessInfo.phone}`} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
              <span className="feature-icon" style={{ margin: 0, width: 44, height: 44 }}><Phone size={19} /></span>
              <span><strong>Call us</strong><span style={{ display: 'block', marginTop: 3, color: '#806f64', fontSize: 13 }}>{businessInfo.phone}</span></span>
            </a>
            <a className="panel" href={`mailto:${businessInfo.email}`} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
              <span className="feature-icon" style={{ margin: 0, width: 44, height: 44 }}><Mail size={19} /></span>
              <span><strong>Email us</strong><span style={{ display: 'block', marginTop: 3, color: '#806f64', fontSize: 13 }}>{businessInfo.email}</span></span>
            </a>
            <div className="panel" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
              <span className="feature-icon" style={{ margin: 0, width: 44, height: 44 }}><Clock size={19} /></span>
              <span><strong>Opening hours</strong><span style={{ display: 'block', marginTop: 3, color: '#806f64', fontSize: 13 }}>{businessInfo.openingHours}</span></span>
            </div>
          </div>
          {demoMode && !loading && <p className="panel" role="status" style={{ color: '#715f57', lineHeight: 1.7 }}>Message submissions are unavailable in demo mode. Connect the store database to save enquiries.</p>}
        </div>
        <div className="panel"><h2>Send a message</h2><form onSubmit={submit} className="form-grid">
          <div className="field"><label htmlFor="contact-name">Name</label><input id="contact-name" className="input" required name="name" disabled={demoMode || loading || submitting} /></div><div className="field"><label htmlFor="contact-email">Email</label><input id="contact-email" className="input" type="email" required name="email" disabled={demoMode || loading || submitting} /></div><div className="field"><label htmlFor="contact-phone">Phone</label><input id="contact-phone" className="input" name="phone" disabled={demoMode || loading || submitting} /></div><div className="field"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" className="input" required name="subject" disabled={demoMode || loading || submitting} /></div><div className="field field-full"><label htmlFor="contact-message">Message</label><textarea id="contact-message" className="input" required name="message" disabled={demoMode || loading || submitting} /></div><button className="btn btn-primary" type="submit" disabled={demoMode || loading || submitting} style={{ gridColumn: '1 / -1', opacity: demoMode || loading || submitting ? .65 : 1 }}>{submitting ? 'Sending…' : demoMode ? 'Unavailable in demo mode' : 'Send Message'}</button>
        </form></div>
      </div></section>
    </>
  );
}
