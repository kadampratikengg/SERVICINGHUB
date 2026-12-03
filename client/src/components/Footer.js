import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getContactDetails } from '../utils/contactStore';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Footer = () => {
  const footerRef = useRef(null);
  const [logoVisible, setLogoVisible] = useState(true);
  const [contactInfo, setContactInfo] = useState(getContactDetails());
  const logoPath = '/assets/img/logo.png';

  useScrollReveal(footerRef, []);

  useEffect(() => {
    setContactInfo(getContactDetails());
  }, []);

  return (
    <footer id='footer' ref={footerRef} className='footer'>
      <div className='container'>
        <div className='footer-surface' data-reveal='up'>
          <div className='footer-glow-1' aria-hidden='true'></div>
          <div className='footer-glow-2' aria-hidden='true'></div>

          <div className='row gy-4'>
            <div className='col-lg-4 col-md-6' data-reveal='up' style={{ '--reveal-delay': '40ms' }}>
              <Link to='/' className='logo d-inline-flex align-items-center mb-3'>
                {logoVisible ? (
                  <img
                    src={logoPath}
                    alt='IT Servicing Hub'
                    width='195'
                    height='72'
                    loading='lazy'
                    decoding='async'
                    onError={() => setLogoVisible(false)}
                    className='logo-image'
                  />
                ) : (
                  <span className='logo-text-only'>IT Servicing Hub</span>
                )}
              </Link>

              <p className='footer-copy mb-3' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
                IT Servicing Hub designs and supports modern digital systems,
                cloud infrastructure, software products, and electronics services with
                a practical, delivery-focused approach.
              </p>

              <div className='mb-3'>
                <span className='footer-status-pill'>
                  <span className='footer-status-dot' aria-hidden='true'></span>
                  24/7 NOC &amp; Engineering Support Online
                </span>
              </div>

              <div className='social-links mt-3'>
                <a
                  href='https://twitter.com/itservicinghub'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Twitter'
                >
                  <i className='bi bi-twitter-x'></i>
                </a>
                <a
                  href='https://facebook.com/itservicinghub'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Facebook'
                >
                  <i className='bi bi-facebook'></i>
                </a>
                <a
                  href='https://instagram.com/itservicinghub'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Instagram'
                >
                  <i className='bi bi-instagram'></i>
                </a>
                <a
                  href='https://linkedin.com/company/itservicinghub'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='LinkedIn'
                >
                  <i className='bi bi-linkedin'></i>
                </a>
              </div>
            </div>

            <div className='col-lg-2 col-md-3' data-reveal='up' style={{ '--reveal-delay': '110ms' }}>
              <h4 data-text-reveal='rise' style={{ '--reveal-delay': '120ms' }}>Quick Links</h4>
              <ul className='footer-links-list'>
                <li>
                  <Link to='/'>Home</Link>
                </li>
                <li>
                  <Link to='/about'>About</Link>
                </li>
                <li>
                  <Link to='/services'>Services</Link>
                </li>
                <li>
                  <Link to='/blog'>Blog</Link>
                </li>
                <li>
                  <Link to='/contact'>Contact</Link>
                </li>
              </ul>
            </div>

            <div className='col-lg-3 col-md-3' data-reveal='up' style={{ '--reveal-delay': '180ms' }}>
              <h4 data-text-reveal='rise' style={{ '--reveal-delay': '180ms' }}>Technology Services</h4>
              <ul className='footer-links-list'>
                <li>
                  <Link to='/services/software-development'>Software Development</Link>
                </li>
                <li>
                  <Link to='/services/ci-cd-pipeline-setup'>DevOps Automation</Link>
                </li>
                <li>
                  <Link to='/services/aws-cloud-setup'>Cloud Architecture</Link>
                </li>
                <li>
                  <Link to='/services/backup-solutions'>Hosting &amp; Maintenance</Link>
                </li>
              </ul>
            </div>

            <div className='col-lg-3 col-md-4' data-reveal='up' style={{ '--reveal-delay': '240ms' }}>
              <h4 data-text-reveal='rise' style={{ '--reveal-delay': '240ms' }}>Contact</h4>
              <div className='footer-contact-card'>
                <p className='mb-2' data-text-reveal='rise' style={{ '--reveal-delay': '260ms' }}>
                  {contactInfo.address}
                </p>
                <p className='mb-2' data-text-reveal='rise' style={{ '--reveal-delay': '300ms' }}>
                  <strong>Phone:</strong> {contactInfo.phone}
                </p>
                <p className='mb-0' data-text-reveal='rise' style={{ '--reveal-delay': '340ms' }}>
                  <strong>Email:</strong> {contactInfo.email}
                </p>
              </div>
            </div>
          </div>

          <div className='copyright text-center' data-text-reveal='rise' style={{ '--reveal-delay': '160ms' }}>
            <p className='mb-1'>
              &copy; {new Date().getFullYear()} IT Servicing Hub. All rights reserved.
            </p>
            <small>Designed for a clean, modern, technology-first experience.</small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
