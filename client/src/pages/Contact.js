import React, { useState, useEffect, useRef } from 'react';
import { saveMessage } from '../utils/messageStore';
import { getContactDetails } from '../utils/contactStore';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Contact = () => {
  const pageRef = useRef(null);
  const [contactInfo, setContactInfo] = useState(getContactDetails());
  useScrollReveal(pageRef, []);

  useEffect(() => {
    setContactInfo(getContactDetails());
  }, []);

  const { address, phone, whatsappNumber, email, mapEmbedUrl } = contactInfo;
  const waDigits = (whatsappNumber || '').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}`;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    saveMessage(form);
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <main ref={pageRef} className='pb-5'>
      {/* ── Animated Hero Banner ── */}
      <section className='services-hero-banner text-white mb-5'>
        <div className='hero-bg-glow'></div>
        <div className='hero-bg-glow-secondary'></div>
        <div className='hero-bg-glow-tertiary'></div>
        <div className='hero-grid-overlay'></div>
        <div className='container text-center position-relative' style={{ zIndex: 1 }}>
          <div className='hero-stagger-1 d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-primary bg-opacity-25 border border-primary border-opacity-25 text-info mb-3'>
            <span className='footer-status-dot' aria-hidden='true'></span>
            <span className='fw-semibold small'>24/7 Engineering &amp; Support Desk</span>
          </div>
          <h1 className='hero-stagger-2 display-5 fw-bold text-white mb-3'>
            Let&apos;s Connect &amp; <span className='text-gradient'>Build Together</span>
          </h1>
          <p className='hero-stagger-3 text-white-50 max-w-650 mx-auto mb-0 fs-6'>
            We are ready to help you engineer software products, automate cloud infrastructure, and maintain enterprise hardware.
          </p>
        </div>
      </section>

      <section className='contact section pt-2 pb-5'>
        <div className='container'>
          {/* Contact Info Cards */}
          <div className='row gy-4 mb-5'>
            <div className='col-md-4' data-reveal='up' style={{ '--reveal-delay': '0ms' }}>
              <div className='surface-panel p-4 text-center h-100 rounded-4 border service-item'>
                <div className='service-icon-box mx-auto mb-3'>
                  <i className='bi bi-geo-alt fs-3'></i>
                </div>
                <h6 className='fw-bold mb-2' data-text-reveal='rise'>Office Address</h6>
                <p className='text-muted small mb-0' data-text-reveal='rise' style={{ '--reveal-delay': '60ms' }}>{address}</p>
              </div>
            </div>

            <div className='col-md-4' data-reveal='up' style={{ '--reveal-delay': '90ms' }}>
              <div className='surface-panel p-4 text-center h-100 rounded-4 border service-item'>
                <div className='service-icon-box mx-auto mb-3'>
                  <i className='bi bi-telephone fs-3'></i>
                </div>
                <h6 className='fw-bold mb-2' data-text-reveal='rise'>Call &amp; WhatsApp</h6>
                <p className='text-muted small mb-3' data-text-reveal='rise' style={{ '--reveal-delay': '60ms' }}>{phone}</p>
                <a
                  href={whatsappUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='btn btn-sm btn-outline-success rounded-pill px-3'
                >
                  <i className='bi bi-whatsapp me-1'></i> Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className='col-md-4' data-reveal='up' style={{ '--reveal-delay': '180ms' }}>
              <div className='surface-panel p-4 text-center h-100 rounded-4 border service-item'>
                <div className='service-icon-box mx-auto mb-3'>
                  <i className='bi bi-envelope fs-3'></i>
                </div>
                <h6 className='fw-bold mb-2' data-text-reveal='rise'>Email Us</h6>
                <p className='text-muted small mb-0' data-text-reveal='rise' style={{ '--reveal-delay': '60ms' }}>{email}</p>
              </div>
            </div>
          </div>

          <div className='row gy-4 align-items-stretch'>
            <div className='col-lg-6' data-reveal='left' style={{ '--reveal-delay': '80ms' }}>
              <div className='contact-map-frame h-100'>
                <iframe
                  title='IT Servicing Hub Location'
                  src={mapEmbedUrl}
                  width='100%'
                  height='100%'
                  style={{ border: 0, minHeight: '440px' }}
                  allowFullScreen
                  loading='lazy'
                ></iframe>
              </div>
            </div>

            <div className='col-lg-6' data-reveal='right' style={{ '--reveal-delay': '140ms' }}>
              <div className='contact-panel-card p-4 p-md-5 rounded-4 border shadow-sm h-100'>
                <h4 className='fw-bold mb-2' data-text-reveal='rise'>Send Us a Message</h4>
                <p className='text-muted small mb-4' data-text-reveal='rise' style={{ '--reveal-delay': '70ms' }}>
                  Fill out the form below and your inquiry will be delivered directly to our engineering management portal.
                </p>

                {submitted && (
                  <div className='alert alert-success alert-pop-in d-flex align-items-center gap-2 rounded-3 mb-4' role='alert'>
                    <i className='bi bi-check-circle-fill fs-5 flex-shrink-0'></i>
                    <div>
                      <strong>Message Sent Successfully!</strong> Thank you for reaching out. Our team will review your message and respond shortly.
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className='row gy-3'>
                    <div className='col-md-6'>
                      <input
                        type='text'
                        className='form-control'
                        placeholder='Your Name'
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className='col-md-6'>
                      <input
                        type='email'
                        className='form-control'
                        placeholder='Your Email'
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className='col-md-6'>
                      <input
                        type='text'
                        className='form-control'
                        placeholder='Phone / WhatsApp Number'
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div className='col-md-6'>
                      <input
                        type='text'
                        className='form-control'
                        placeholder='Subject / Service Required'
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      />
                    </div>
                    <div className='col-md-12'>
                      <textarea
                        className='form-control'
                        rows='4'
                        placeholder='Tell us about your project or technical requirement...'
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        required
                      ></textarea>
                    </div>
                    <div className='col-md-12'>
                      <button type='submit' className='btn btn-primary w-100 py-3 rounded-pill fw-bold'>
                        Send Message <i className='bi bi-send ms-2'></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
