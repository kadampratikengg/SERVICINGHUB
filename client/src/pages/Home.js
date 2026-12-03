import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';
import { getContactDetails } from '../utils/contactStore';

const TERMINAL_TABS = {
  cluster: {
    label: 'Cluster',
    status: 'sys-cluster-status: ACTIVE',
    lines: [
      { type: 'cmd', prompt: 'sh-cli$', text: 'servicinghub cluster --status' },
      { type: 'out', text: 'Connecting to AWS & Azure Nodes...' },
      { type: 'ok', badge: '[OK]', text: 'Node 01 (AWS Mumbai): Operational (12ms)' },
      { type: 'ok', badge: '[OK]', text: 'Node 02 (Azure Cloud): Operational (15ms)' },
      { type: 'cmd', prompt: 'sh-cli$', text: 'deploy --service=ecommerce-api' },
      { type: 'ok', badge: '[SUCCESS]', text: 'Build #4092 Deployed via CI/CD Pipeline' },
    ],
  },
  cicd: {
    label: 'CI/CD',
    status: 'pipeline-runner: GREEN',
    lines: [
      { type: 'cmd', prompt: 'gitops$', text: 'gh workflow run prod-release.yml' },
      { type: 'out', text: 'Building multi-stage Docker image (node:20-alpine)...' },
      { type: 'ok', badge: '[PASS]', text: 'Unit & Integration Suite: 148/148 passed' },
      { type: 'ok', badge: '[PASS]', text: 'Terraform Plan: 0 drift, 3 pods autoscaled' },
      { type: 'cmd', prompt: 'gitops$', text: 'kubectl rollout status deploy/api-gw' },
      { type: 'ok', badge: '[LIVE]', text: 'Zero-downtime blue/green switch complete' },
    ],
  },
  security: {
    label: 'Security',
    status: 'waf-shield: ENFORCED',
    lines: [
      { type: 'cmd', prompt: 'sec-ops$', text: 'shield audit --edge --ssl' },
      { type: 'out', text: 'Scanning OWASP Top 10 & TLS 1.3 cipher suites...' },
      { type: 'ok', badge: '[SECURE]', text: 'Cloudflare WAF + DDoS Mitigation Active' },
      { type: 'ok', badge: '[SECURE]', text: 'SSL Wildcard Cert Valid (Auto-Renew ON)' },
      { type: 'cmd', prompt: 'sec-ops$', text: 'backup snapshot --verify-checksum' },
      { type: 'ok', badge: '[VERIFIED]', text: 'Encrypted offsite snapshot synced (S3)' },
    ],
  },
};

const PIPELINE_STEPS = [
  {
    num: '01',
    stage: 'Blueprint',
    title: 'Discovery & Architecture',
    desc: 'We analyze your functional requirements, define database schemas, choose technical stacks, and lay down system architecture diagrams.',
    color: '#8b5cf6',
    icon: 'bi-compass',
  },
  {
    num: '02',
    stage: 'Design',
    title: 'UI/UX & Prototype Sprint',
    desc: 'High-fidelity wireframing and user experience prototypes tailored to customer flows and brand aesthetics.',
    color: '#0d9488',
    icon: 'bi-vector-pen',
  },
  {
    num: '03',
    stage: 'Build',
    title: 'Agile Engineering & Testing',
    desc: 'Sprint-based software development with continuous code reviews, unit testing, and automated security scans.',
    color: '#059669',
    icon: 'bi-code-square',
  },
  {
    num: '04',
    stage: 'Scale',
    title: 'Cloud Launch & 24/7 Operations',
    desc: 'Zero-downtime deployment to cloud environments, continuous monitoring, and ongoing maintenance.',
    color: '#db2777',
    icon: 'bi-rocket-takeoff',
  },
];

const projectsList = [
  {
    name: 'Private Voting Platform',
    url: 'https://www.privatevoting.in/',
    tag: 'Secure Web App',
    desc: 'Encrypted online voting & ballot verification system',
  },
  {
    name: 'Satvik Nutrition',
    url: 'https://satviknutrition.com/',
    tag: 'E-Commerce',
    desc: 'Natural food powders storefront & checkout flow',
  },
  {
    name: 'Infinity Swim Academy',
    url: 'https://www.infinityswimacademy.in/',
    tag: 'Sports Academy',
    desc: 'Swim coaching programs, batches & online inquiries',
  },
  {
    name: 'BloodCare (Blood Connect)',
    url: 'https://bloodcare-gamma.vercel.app/',
    tag: 'HealthTech',
    desc: 'Voluntary blood donor, hospital & blood bank network',
  },
  {
    name: 'Uniform Store',
    url: 'https://uniform-rouge.vercel.app/',
    tag: 'B2G E-Commerce',
    desc: 'Government, police & defense attire catalog portal',
  },
  {
    name: 'Global Space',
    url: 'https://global-space-nine.vercel.app/',
    tag: 'PropTech',
    desc: 'Global room, PG, flat & commercial space discovery',
  },
  {
    name: 'Kabeer Travelzhub',
    url: 'https://kabeerrtravelzhub.vercel.app/',
    tag: 'Travel Portal',
    desc: 'Curated tour packages, itineraries & travel booking',
  },
  {
    name: 'Phoenix Sports Academy',
    url: 'https://www.phoenixsportsacademy.in/',
    tag: 'Sports Academy',
    desc: 'Multi-sport academy showcase & athlete training hub',
  },
];

// High-speed website screenshot API (60FPS ultra-smooth scrolling)
const getScreenshotUrl = (url) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

const Home = () => {
  const pageRef = useRef(null);
  const metricsRef = useRef(null);
  const rowRef = useRef(null);
  const pipelineRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isHovered, setIsHovered] = useState(false);
  const [activeTab, setActiveTab] = useState('cluster');
  const [activeStep, setActiveStep] = useState(0);
  const [metricsVisible, setMetricsVisible] = useState(false);

  const { whatsappNumber } = getContactDetails();
  const waDigits = (whatsappNumber || '919404360234').replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}`;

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
  const uptimeCount = useCountUp(99.99, { duration: 1300, decimals: 2, active: metricsVisible });
  const engineersCount = useCountUp(150, { duration: 1100, active: metricsVisible });

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w < 576) setVisibleCount(1);
      else if (w < 768) setVisibleCount(2);
      else if (w < 992) setVisibleCount(3);
      else setVisibleCount(4);
    };

    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  // Smooth auto-scroll carousel loop
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      const row = rowRef.current;
      if (!row) return;

      const maxScrollLeft = row.scrollWidth - row.clientWidth;
      if (row.scrollLeft >= maxScrollLeft - 15) {
        row.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const cardWidth = row.firstElementChild
          ? row.firstElementChild.clientWidth + 16
          : 300;
        row.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isHovered]);

  const handleScroll = (direction) => {
    const row = rowRef.current;
    if (!row) return;

    const cardWidth = row.firstElementChild
      ? row.firstElementChild.clientWidth + 16
      : 300;
    const amount = direction === 'left' ? -cardWidth : cardWidth;
    row.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const handlePipelineScroll = (direction) => {
    const track = pipelineRef.current;
    if (!track) return;
    const stepWidth = 384;
    const nextIdx =
      direction === 'left'
        ? Math.max(0, activeStep - 1)
        : Math.min(PIPELINE_STEPS.length - 1, activeStep + 1);
    setActiveStep(nextIdx);
    track.scrollBy({
      left: direction === 'left' ? -stepWidth : stepWidth,
      behavior: 'smooth',
    });
  };

  const jumpToPipelineStep = (index) => {
    setActiveStep(index);
    const track = pipelineRef.current;
    if (!track) return;
    const item = track.querySelectorAll('.pipeline-item')[index];
    if (item) {
      track.scrollTo({
        left: item.offsetLeft - 4,
        behavior: 'smooth',
      });
    }
  };

  const currentTerminal = TERMINAL_TABS[activeTab];

  return (
    <main ref={pageRef}>
      {/* ── 1. Modern Asymmetric Hero with Interactive System Terminal ── */}
      <section className='hero-split-section text-white'>
        <div className='hero-bg-glow'></div>
        <div className='hero-bg-glow-secondary'></div>
        <div className='hero-bg-glow-tertiary'></div>
        <div className='hero-grid-overlay'></div>
        <div className='container position-relative' style={{ zIndex: 1 }}>
          <div className='row align-items-center gy-5'>
            {/* Left Column — Strategic Pitch */}
            <div className='col-lg-7'>
              <div className='hero-stagger-1 hero-pill-badge d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-primary bg-opacity-25 border border-primary border-opacity-25 text-info mb-4'>
                <i className='bi bi-cpu-fill'></i>
                <span className='fw-semibold small'>Digital Product &amp; Cloud Engineering</span>
              </div>
              <h1 className='hero-stagger-2 display-4 fw-bold mb-3 text-white lh-sm'>
                Architecting High-Performance <span className='text-gradient'>Digital Solutions</span> &amp; Cloud Systems
              </h1>
              <p className='hero-stagger-3 lead text-white-50 mb-4 me-lg-4 fs-6'>
                We engineer scalable web applications, manage auto-scaling DevOps pipelines, and provide enterprise 24/7 IT infrastructure servicing tailored to your business needs.
              </p>
              <div className='hero-stagger-4 d-flex gap-3 flex-wrap align-items-center mb-4'>
                <Link to='/contact' className='btn btn-primary btn-lg px-4 py-3 shadow-lg'>
                  Talk to an Engineer <i className='bi bi-arrow-right ms-2'></i>
                </Link>
                <Link to='/services' className='btn btn-outline-light btn-lg px-4 py-3'>
                  Explore Solutions
                </Link>
              </div>
              <div className='hero-stagger-5 d-flex align-items-center gap-4 text-white-50 small border-top border-secondary border-opacity-25 pt-3'>
                <div className='d-flex align-items-center gap-2'>
                  <i className='bi bi-shield-check text-success fs-5'></i>
                  <span>99.99% SLA Uptime</span>
                </div>
                <div className='d-flex align-items-center gap-2'>
                  <i className='bi bi-code-square text-info fs-5'></i>
                  <span>300+ Products Delivered</span>
                </div>
              </div>
            </div>

            {/* Right Column — Interactive Status Terminal */}
            <div className='col-lg-5 hero-terminal-enter'>
              <div className='hero-terminal-card'>
                <div className='terminal-header flex-wrap gap-2'>
                  <div className='d-flex align-items-center gap-3'>
                    <div className='terminal-dots'>
                      <span className='dot-red'></span>
                      <span className='dot-yellow'></span>
                      <span className='dot-green'></span>
                    </div>
                    <div className='d-flex align-items-center gap-1'>
                      {Object.entries(TERMINAL_TABS).map(([key, tab]) => (
                        <button
                          key={key}
                          type='button'
                          onClick={() => setActiveTab(key)}
                          className={`terminal-tab-btn ${activeTab === key ? 'active' : ''}`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className='d-flex align-items-center gap-2 small text-muted font-monospace'>
                    <span className='spinner-grow spinner-grow-sm text-success' role='status' style={{ width: '8px', height: '8px' }}></span>
                    <span className='text-light' style={{ fontSize: '0.72rem' }}>{currentTerminal.status}</span>
                  </div>
                </div>
                <div className='terminal-body' key={activeTab}>
                  {currentTerminal.lines.map((line, index) => (
                    <div
                      key={index}
                      className='terminal-line terminal-line-anim'
                      style={{ animationDelay: `${index * 70}ms` }}
                    >
                      {line.type === 'cmd' && (
                        <>
                          <span className='terminal-prompt'>{line.prompt}</span>
                          <span className='terminal-cmd'>
                            {line.text}
                            {index === currentTerminal.lines.length - 1 ? null : null}
                          </span>
                        </>
                      )}
                      {line.type === 'out' && (
                        <span className='terminal-out'>{line.text}</span>
                      )}
                      {line.type === 'ok' && (
                        <>
                          <span className='terminal-success'>{line.badge}</span>
                          <span className='terminal-out'>
                            {line.text}
                            {index === currentTerminal.lines.length - 1 && (
                              <span className='terminal-cursor' aria-hidden='true'></span>
                            )}
                          </span>
                        </>
                      )}
                    </div>
                  ))}
                  <div className='terminal-metrics-bar'>
                    <div className='terminal-stat'>
                      <div className='terminal-stat-num'>99.99%</div>
                      <div className='terminal-stat-lbl'>SLA Uptime</div>
                    </div>
                    <div className='terminal-stat'>
                      <div className='terminal-stat-num'>12ms</div>
                      <div className='terminal-stat-lbl'>API Latency</div>
                    </div>
                    <div className='terminal-stat'>
                      <div className='terminal-stat-num'>24/7</div>
                      <div className='terminal-stat-lbl'>NOC Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Minimal Horizontal Bento Metrics Bar ── */}
      <section ref={metricsRef} className='py-4 multicolor-band'>
        <div className='container'>
          <div className='row text-center gy-3 divide-y divide-md-0'>
            <div className='col-6 col-md-3 border-end-md' data-reveal='up' style={{ '--reveal-delay': '0ms' }}>
              <div className='p-2'>
                <h3 className='fw-bold mb-0 text-primary'>{productsCount}+</h3>
                <small className='text-muted text-uppercase tracking-wider fw-semibold'>Products Delivered</small>
              </div>
            </div>
            <div className='col-6 col-md-3 border-end-md' data-reveal='up' style={{ '--reveal-delay': '80ms' }}>
              <div className='p-2'>
                <h3 className='fw-bold mb-0 text-primary'>{uptimeCount.toFixed(2)}%</h3>
                <small className='text-muted text-uppercase tracking-wider fw-semibold'>Cloud Infrastructure SLA</small>
              </div>
            </div>
            <div className='col-6 col-md-3 border-end-md' data-reveal='up' style={{ '--reveal-delay': '160ms' }}>
              <div className='p-2'>
                <h3 className='fw-bold mb-0 text-primary'>{engineersCount}+</h3>
                <small className='text-muted text-uppercase tracking-wider fw-semibold'>Certified Engineers</small>
              </div>
            </div>
            <div className='col-6 col-md-3' data-reveal='up' style={{ '--reveal-delay': '240ms' }}>
              <div className='p-2'>
                <h3 className='fw-bold mb-0 text-primary'>24 / 7</h3>
                <small className='text-muted text-uppercase tracking-wider fw-semibold'>Active NOC Monitoring</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Asymmetric Bento Grid Solutions Section ── */}
      <section className='section py-5'>
        <div className='container'>
          <div className='section-title text-center mb-5'>
            <span className='bento-badge float-ambient' data-reveal='scale'>Capabilities</span>
            <h2 className='fw-bold' data-text-reveal='rise'>Engineering Solutions &amp; Infrastructure</h2>
            <p className='text-muted max-w-650 mx-auto' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
              Tailored software engineering, cloud automation, and hardware IT maintenance engineered for reliability and scale.
            </p>
          </div>

          <div className='bento-grid-container'>
            {/* Bento Card 1 (8 Columns Wide) — Digital Product & Software Engineering */}
            <div className='bento-card bento-card-8 d-flex flex-column justify-content-between' data-reveal='up' style={{ '--reveal-delay': '60ms' }}>
              <div>
                <span className='bento-badge'><i className='bi bi-code-slash me-1'></i> Core Engineering</span>
                <h3 className='fw-bold mb-3' data-text-reveal='rise'>Digital Product &amp; Software Development</h3>
                <p className='text-muted mb-4' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
                  We build custom web portals, enterprise microservices, cross-platform mobile applications, and secure RESTful APIs designed for high concurrency and ultra-low latency.
                </p>
                <div className='d-flex flex-wrap gap-2 mb-4'>
                  <span className='bento-tech-pill'>React.js</span>
                  <span className='bento-tech-pill'>Node.js / Express</span>
                  <span className='bento-tech-pill'>Python &amp; Django</span>
                  <span className='bento-tech-pill'>PostgreSQL / MongoDB</span>
                  <span className='bento-tech-pill'>REST &amp; GraphQL</span>
                  <span className='bento-tech-pill'>Flutter Mobile</span>
                </div>
              </div>
              <div>
                <Link to='/services' className='btn btn-outline-primary rounded-pill px-4'>
                  Explore Product Engineering <i className='bi bi-arrow-right ms-2'></i>
                </Link>
              </div>
            </div>

            {/* Bento Card 2 (4 Columns Wide) — Cloud Architecture & DevOps */}
            <div className='bento-card bento-card-4 d-flex flex-column justify-content-between' data-reveal='up' style={{ '--reveal-delay': '140ms' }}>
              <div>
                <span className='bento-badge'><i className='bi bi-cloud-arrow-up me-1'></i> DevOps</span>
                <h3 className='fw-bold mb-3' data-text-reveal='rise' style={{ '--reveal-delay': '60ms' }}>Cloud &amp; DevOps</h3>
                <p className='text-muted mb-4' data-text-reveal='rise' style={{ '--reveal-delay': '120ms' }}>
                  AWS/Azure migrations, Docker container orchestration, Terraform Infrastructure as Code, and automated CI/CD pipelines.
                </p>
                <div className='p-3 bg-body-tertiary rounded-3 border mb-4 font-monospace small'>
                  <div className='text-success'><i className='bi bi-check2-circle me-1'></i> AWS / Azure Certified</div>
                  <div className='text-success'><i className='bi bi-check2-circle me-1'></i> Zero-Downtime Deploy</div>
                  <div className='text-success'><i className='bi bi-check2-circle me-1'></i> Kubernetes Clusters</div>
                </div>
              </div>
              <div>
                <Link to='/services' className='btn btn-outline-primary rounded-pill px-4 w-100 text-center'>
                  Cloud Solutions <i className='bi bi-arrow-right ms-1'></i>
                </Link>
              </div>
            </div>

            {/* Bento Card 3 (12 Columns Wide) — Managed IT, Security & Electronics */}
            <div className='bento-card bento-card-12' data-reveal='up' style={{ '--reveal-delay': '200ms' }}>
              <div className='row align-items-center gy-4'>
                <div className='col-lg-6 border-end-lg'>
                  <span className='bento-badge'><i className='bi bi-shield-lock me-1'></i> Cybersecurity</span>
                  <h4 className='fw-bold mb-2' data-text-reveal='slide-left'>Cybersecurity &amp; DDoS Protection</h4>
                  <p className='text-muted mb-0' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
                    Cloudflare active edge shield, automated SSL renewal, vulnerability testing, and active threat mitigation to protect business critical assets.
                  </p>
                </div>
                <div className='col-lg-6'>
                  <span className='bento-badge'><i className='bi bi-tools me-1'></i> Hardware Maintenance</span>
                  <h4 className='fw-bold mb-2' data-text-reveal='slide-right'>IT Maintenance &amp; Electronics Servicing</h4>
                  <p className='text-muted mb-0' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
                    Field operations under K Electronics — CCTV security setups, server rack assembly, hardware diagnostic maintenance, and network cabling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Featured Client Projects Showcase ── */}
      <section className='section py-5 multicolor-band text-center'>
        <div className='container'>
          <div className='section-title text-center mb-4'>
            <h2 data-text-reveal='rise'>Featured Client Portfolios &amp; Web Apps</h2>
            <p data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>Live production systems engineered and maintained by our team</p>
          </div>

          <div className='project-row-wrapper position-relative' data-reveal='scale' style={{ '--reveal-delay': '80ms' }}>
            <button
              className='project-nav-btn prev-btn'
              onClick={() => handleScroll('left')}
              aria-label='Previous project'
              type='button'
            >
              <i className='bi bi-chevron-left'></i>
            </button>

            <div
              className='project-row'
              id='projectRow'
              ref={rowRef}
              tabIndex={0}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {projectsList.map((project, idx) => {
                const style = {
                  flex: `0 0 ${100 / visibleCount}%`,
                  maxWidth: `${100 / visibleCount}%`,
                };

                return (
                  <a
                    key={idx}
                    href={project.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='project-item'
                    style={style}
                  >
                    <div className='project-img-container'>
                      <img
                        src={getScreenshotUrl(project.url)}
                        alt={`${project.name} preview`}
                        width='400'
                        height='220'
                        loading='lazy'
                        decoding='async'
                        className='project-img'
                        onLoad={(e) => {
                          e.target.classList.add('loaded');
                        }}
                        onError={(e) => {
                          e.target.src = `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.url)}?w=800&h=500`;
                        }}
                      />
                    </div>
                    <div className='project-name-bar'>
                      <div className='d-flex align-items-center justify-content-between gap-2 w-100'>
                        <span className='project-tag-badge'>{project.tag}</span>
                        <span className='project-live-pill'>
                          Live <i className='bi bi-arrow-up-right'></i>
                        </span>
                      </div>
                      <span className='project-title'>{project.name}</span>
                      {project.desc && (
                        <span className='project-desc'>{project.desc}</span>
                      )}
                    </div>
                  </a>
                );
              })}
            </div>

            <button
              className='project-nav-btn next-btn'
              onClick={() => handleScroll('right')}
              aria-label='Next project'
              type='button'
            >
              <i className='bi bi-chevron-right'></i>
            </button>
          </div>
        </div>
      </section>

      {/* ── 5. Horizontal Scrollable Pipeline Process Section ── */}
      <section className='section py-5'>
        <div className='container'>
          <div className='section-title text-center mb-4'>
            <span
              className='bento-badge float-ambient'
              data-reveal='scale'
              style={{
                color: '#8b5cf6',
                background: 'rgba(139, 92, 246, 0.14)',
              }}
            >
              Execution
            </span>
            <h2 className='fw-bold' data-text-reveal='rise'>Our 4-Step Engineering Pipeline</h2>
            <p className='text-muted max-w-650 mx-auto' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
              A structured software delivery model focused on clarity, rapid execution, and robust deployment. Scroll horizontally to explore each stage.
            </p>
          </div>

          <div className='pipeline-controls'>
            <div className='pipeline-step-pills'>
              {PIPELINE_STEPS.map((step, idx) => (
                <button
                  key={step.num}
                  type='button'
                  onClick={() => jumpToPipelineStep(idx)}
                  className={`pipeline-jump-pill ${activeStep === idx ? 'active' : ''}`}
                  style={{ '--pill-color': step.color }}
                >
                  <span>{step.num}</span>
                  <span>{step.stage}</span>
                </button>
              ))}
            </div>

            <div className='pipeline-scroll-arrows'>
              <button
                type='button'
                className='pipeline-scroll-btn'
                onClick={() => handlePipelineScroll('left')}
                aria-label='Scroll pipeline left'
              >
                <i className='bi bi-arrow-left'></i>
              </button>
              <button
                type='button'
                className='pipeline-scroll-btn'
                onClick={() => handlePipelineScroll('right')}
                aria-label='Scroll pipeline right'
              >
                <i className='bi bi-arrow-right'></i>
              </button>
            </div>
          </div>

          <div
            className='process-pipeline-scroll'
            ref={pipelineRef}
            tabIndex={0}
            aria-label='Horizontal 4-step engineering pipeline'
          >
            <div className='process-pipeline'>
              {PIPELINE_STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className={`pipeline-item step-${idx + 1}`}
                  data-reveal='up'
                  style={{ '--reveal-delay': `${idx * 70}ms` }}
                  onMouseEnter={() => setActiveStep(idx)}
                >
                  <div className='pipeline-node-row'>
                    <div className='pipeline-node'>{step.num}</div>
                  </div>
                  <div className='pipeline-content shadow-sm'>
                    <span className='pipeline-stage-tag mb-3'>
                      <i className={`bi ${step.icon} me-1`}></i>
                      {step.stage}
                    </span>
                    <h5 className='fw-bold mb-2 pipeline-step-title' data-text-reveal='rise'>
                      {step.title}
                    </h5>
                    <p className='text-muted small mb-0' data-text-reveal='rise' style={{ '--reveal-delay': '70ms' }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Minimal Industry Matrix ── */}
      <section className='section py-5 multicolor-band'>
        <div className='container'>
          <div className='section-title text-center mb-5'>
            <span className='bento-badge float-ambient' data-reveal='scale'>Sectors</span>
            <h2 className='fw-bold' data-text-reveal='rise'>Industries We Empower</h2>
            <p className='text-muted max-w-650 mx-auto' data-text-reveal='rise' style={{ '--reveal-delay': '80ms' }}>
              Delivering specialized IT and cloud solutions across key commercial sectors
            </p>
          </div>

          <div className='matrix-grid'>
            <div className='matrix-card' data-reveal='up' style={{ '--reveal-delay': '0ms' }}>
              <div className='matrix-icon-box'><i className='bi bi-bank'></i></div>
              <div>
                <h6 className='fw-bold mb-1'>FinTech &amp; Banking</h6>
                <p className='text-muted small mb-0'>Secure payment gateways &amp; ledger systems</p>
              </div>
            </div>

            <div className='matrix-card' data-reveal='up' style={{ '--reveal-delay': '60ms' }}>
              <div className='matrix-icon-box'><i className='bi bi-cart3'></i></div>
              <div>
                <h6 className='fw-bold mb-1'>E-Commerce &amp; Retail</h6>
                <p className='text-muted small mb-0'>High-conversion web platforms &amp; inventory</p>
              </div>
            </div>

            <div className='matrix-card' data-reveal='up' style={{ '--reveal-delay': '120ms' }}>
              <div className='matrix-icon-box'><i className='bi bi-heart-pulse'></i></div>
              <div>
                <h6 className='fw-bold mb-1'>Healthcare Technology</h6>
                <p className='text-muted small mb-0'>Patient portals &amp; HIPAA compliant databases</p>
              </div>
            </div>

            <div className='matrix-card' data-reveal='up' style={{ '--reveal-delay': '180ms' }}>
              <div className='matrix-icon-box'><i className='bi bi-globe-americas'></i></div>
              <div>
                <h6 className='fw-bold mb-1'>Travel &amp; Logistics</h6>
                <p className='text-muted small mb-0'>Booking portals &amp; real-time tracking apps</p>
              </div>
            </div>

            <div className='matrix-card' data-reveal='up' style={{ '--reveal-delay': '240ms' }}>
              <div className='matrix-icon-box'><i className='bi bi-trophy'></i></div>
              <div>
                <h6 className='fw-bold mb-1'>Sports &amp; Fitness</h6>
                <p className='text-muted small mb-0'>Academy portals &amp; membership management</p>
              </div>
            </div>

            <div className='matrix-card' data-reveal='up' style={{ '--reveal-delay': '300ms' }}>
              <div className='matrix-icon-box'><i className='bi bi-building'></i></div>
              <div>
                <h6 className='fw-bold mb-1'>Enterprise IT</h6>
                <p className='text-muted small mb-0'>Managed hardware, CCTV &amp; network infra</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Asymmetric Testimonial Section ── */}
      <section className='section py-5'>
        <div className='container'>
          <div className='section-title text-center mb-5'>
            <span className='bento-badge float-ambient' data-reveal='scale'>Client Stories</span>
            <h2 className='fw-bold' data-text-reveal='rise'>Trusted by Tech Founders &amp; Leaders</h2>
          </div>

          <div className='row gy-4 align-items-center'>
            <div className='col-lg-6' data-reveal='left' style={{ '--reveal-delay': '60ms' }}>
              <div className='p-4 p-md-5 rounded-4 bg-primary text-white position-relative shadow-lg'>
                <div className='fs-1 opacity-50 mb-3'><i className='bi bi-quote'></i></div>
                <p className='fs-5 fw-normal mb-4' data-text-reveal='rise'>
                  &ldquo;IT Servicing Hub seamlessly migrated our core database infrastructure to AWS with zero downtime. Their DevOps team is remarkably fast, reliable, and thorough.&rdquo;
                </p>
                <div className='d-flex align-items-center gap-3'>
                  <div className='rounded-circle bg-white text-primary fw-bold d-flex align-items-center justify-content-center' style={{ width: '48px', height: '48px' }}>
                    RS
                  </div>
                  <div>
                    <h6 className='fw-bold mb-0 text-white'>Rajesh Sharma</h6>
                    <small className='text-white-50'>CTO, FinTech Solutions</small>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-lg-6' data-reveal='right' style={{ '--reveal-delay': '120ms' }}>
              <div className='d-flex flex-column gap-4'>
                <div className='p-4 rounded-4 bg-body-tertiary border'>
                  <div className='text-warning mb-2'>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                  </div>
                  <p className='text-muted small mb-3'>
                    &ldquo;Delivered our e-commerce application on schedule. Their full-stack engineers integrated custom payment APIs flawlessly.&rdquo;
                  </p>
                  <div className='fw-bold small'>Ananya Patel &mdash; <span className='text-muted fw-normal'>Founder, Satvik Nutrition</span></div>
                </div>

                <div className='p-4 rounded-4 bg-body-tertiary border'>
                  <div className='text-warning mb-2'>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                    <i className='bi bi-star-fill me-1'></i>
                  </div>
                  <p className='text-muted small mb-3'>
                    &ldquo;Reliable hardware servicing and office CCTV installation under K Electronics. Direct contact and quick turnarounds.&rdquo;
                  </p>
                  <div className='fw-bold small'>Vikram Kulkarni &mdash; <span className='text-muted fw-normal'>Operations Lead</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Minimal Ambient Call to Action Banner ── */}
      <section className='py-5'>
        <div className='container'>
          <div className='ambient-cta-card' data-reveal='scale'>
            <span className='bento-badge bg-white text-dark mb-3'>Ready to Scale?</span>
            <h2 className='display-6 fw-bold text-white mb-3' data-text-reveal='rise'>
              Let&apos;s Build Your Next <span className='text-gradient'>Digital Product</span> Together
            </h2>
            <p className='text-white-50 max-w-650 mx-auto mb-4 fs-6' data-text-reveal='rise' style={{ '--reveal-delay': '90ms' }}>
              Talk with our senior engineering team today to review your project scope, technical requirements, or cloud infrastructure setup.
            </p>
            <div className='d-flex gap-3 justify-content-center flex-wrap'>
              <Link to='/contact' className='btn btn-primary btn-lg px-4 py-3 shadow'>
                Get Free Consultation <i className='bi bi-telephone ms-2'></i>
              </Link>
              <a href={waHref} target='_blank' rel='noopener noreferrer' className='btn btn-outline-light btn-lg px-4 py-3'>
                Chat on WhatsApp <i className='bi bi-whatsapp ms-2'></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
