import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';

const MISSION_ITEMS = [
  { icon: 'bi-code-slash', text: 'Software development and modern websites' },
  { icon: 'bi-cloud-check', text: 'Cloud architecture and infrastructure' },
  { icon: 'bi-diagram-3', text: 'DevOps automation and CI/CD pipelines' },
  { icon: 'bi-tools', text: 'Electronics repair and maintenance services' },
];

const PILLARS = [
  {
    icon: 'bi-layers',
    title: 'What We Do',
    desc: 'We build digital products, manage infrastructure, and support field service operations with one practical service stack.',
  },
  {
    icon: 'bi-lightning-charge',
    title: 'How We Work',
    desc: 'We focus on fast delivery, clean implementation, and support that fits the scale of each client.',
  },
  {
    icon: 'bi-compass',
    title: 'Where We Fit',
    desc: 'From startups to local businesses, we cover the software and operations layer that keeps systems running.',
  },
];

const About = () => {
  const pageRef = useRef(null);
  const metricsRef = useRef(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  useScrollReveal(pageRef, []);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMetricsVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const productsCount = useCountUp(300, { duration: 1200, active: metricsVisible });
  const servicesCount = useCountUp(32, { duration: 1000, active: metricsVisible });
  const portalsCount = useCountUp(8, { duration: 900, active: metricsVisible });

  return (
    <main ref={pageRef} className='pb-5'>
      {/* ── Hero Banner ── */}
      <section className='services-hero-banner text-white mb-0'>
        <div className='hero-bg-glow'></div>
        <div className='hero-bg-glow-secondary'></div>
        <div className='hero-bg-glow-tertiary'></div>
        <div className='hero-grid-overlay'></div>
        <div className='container text-center position-relative' style={{ zIndex: 1 }}>
          <div className='hero-stagger-1 d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-primary bg-opacity-25 border border-primary border-opacity-25 text-info mb-3'>
            <i className='bi bi-building-gear'></i>
            <span className='fw-semibold small'>About IT Servicing Hub</span>
          </div>
          <h1 className='hero-stagger-2 display-5 fw-bold text-white mb-3'>
            Technology-First <span className='text-gradient'>Engineering &amp; Servicing</span> Partner
          </h1>
          <p className='hero-stagger-3 text-white-50 max-w-750 mx-auto mb-0 fs-6'>
            Technology-first delivery for software, cloud, and electronics services — built for homes, startups, and growing enterprises.
          </p>
        </div>
      </section>

      {/* ── Animated Metrics Strip ── */}
      <section ref={metricsRef} className='py-4 multicolor-band'>
        <div className='container'>
          <div className='row text-center gy-3'>
            <div className='col-6 col-md-3' data-reveal='up' style={{ '--reveal-delay': '0ms' }}>
              <h3 className='fw-bold mb-0 text-primary'>{productsCount}+</h3>
              <small className='text-muted text-uppercase fw-semibold'>Products Delivered</small>
            </div>
            <div className='col-6 col-md-3' data-reveal='up' style={{ '--reveal-delay': '70ms' }}>
              <h3 className='fw-bold mb-0 text-primary'>{servicesCount}</h3>
              <small className='text-muted text-uppercase fw-semibold'>Specialized Services</small>
            </div>
            <div className='col-6 col-md-3' data-reveal='up' style={{ '--reveal-delay': '140ms' }}>
              <h3 className='fw-bold mb-0 text-primary'>{portalsCount}+</h3>
              <small className='text-muted text-uppercase fw-semibold'>Live Client Portals</small>
            </div>
            <div className='col-6 col-md-3' data-reveal='up' style={{ '--reveal-delay': '210ms' }}>
              <h3 className='fw-bold mb-0 text-primary'>24 / 7</h3>
              <small className='text-muted text-uppercase fw-semibold'>Cloud &amp; Field Support</small>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Capabilities ── */}
      <section className='section'>
        <div className='container'>
          <div className='row gy-4 align-items-center mb-5'>
            <div className='col-lg-6' data-reveal='left' style={{ '--reveal-delay': '60ms' }}>
              <div className='surface-panel p-3 p-lg-4 about-img-frame'>
                <img
                  src='https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=500&fit=crop&auto=format'
                  alt='About IT Servicing Hub — Technology Team'
                  width='800'
                  height='500'
                  decoding='async'
                  className='img-fluid rounded'
                />
              </div>
            </div>
            <div className='col-lg-6' data-reveal='right' style={{ '--reveal-delay': '120ms' }}>
              <span className='bento-badge float-ambient' data-reveal='scale'>Our Mission</span>
              <h2 className='fw-bold mb-3' data-text-reveal='rise'>
                Practical Technology &amp; Reliable Maintenance
              </h2>
              <p className='mb-4 text-muted' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
                We simplify technology and maintenance services for homes, businesses,
                and enterprises by delivering reliable, modern, and affordable solutions.
              </p>

              <div className='surface-panel p-3 p-md-4 rounded-4'>
                <ul className='list-unstyled mb-0 d-flex flex-column gap-2'>
                  {MISSION_ITEMS.map((item, idx) => (
                    <li
                      key={item.text}
                      className='about-check-item'
                      data-reveal='up'
                      style={{ '--reveal-delay': `${idx * 70}ms` }}
                    >
                      <span
                        className='service-icon-box flex-shrink-0'
                        style={{ width: '36px', height: '36px', fontSize: '1rem' }}
                      >
                        <i className={`bi ${item.icon}`}></i>
                      </span>
                      <span className='fw-medium'>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className='row gy-4 mb-5'>
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className='col-lg-4'
                data-reveal='up'
                style={{ '--reveal-delay': `${idx * 90}ms` }}
              >
                <div className='service-item h-100'>
                  <div className='service-icon-box mb-3'>
                    <i className={`bi ${pillar.icon} fs-3`}></i>
                  </div>
                  <h4 data-text-reveal='rise'>{pillar.title}</h4>
                  <p className='mb-0 text-muted' data-text-reveal='rise' style={{ '--reveal-delay': '70ms' }}>
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className='ambient-cta-card' data-reveal='scale'>
            <span className='bento-badge bg-white text-dark mb-3'>Work With Us</span>
            <h2 className='display-6 fw-bold text-white mb-3' data-text-reveal='rise'>
              Ready to Build or Scale Your <span className='text-gradient'>IT Stack</span>?
            </h2>
            <p className='text-white-50 max-w-650 mx-auto mb-4 fs-6' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
              Explore our 32 specialized services or speak directly with our engineering team for a tailored roadmap.
            </p>
            <div className='d-flex gap-3 justify-content-center flex-wrap'>
              <Link to='/services' className='btn btn-primary btn-lg px-4 py-3 rounded-pill shadow'>
                Explore Services <i className='bi bi-arrow-right ms-2'></i>
              </Link>
              <Link to='/contact' className='btn btn-outline-light btn-lg px-4 py-3 rounded-pill'>
                Contact Team <i className='bi bi-envelope ms-2'></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
