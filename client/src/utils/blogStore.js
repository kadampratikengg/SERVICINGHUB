// client/src/utils/blogStore.js

const SEED_VERSION_KEY = 'admin_blogs_seed_v2';

const INITIAL_BLOGS = [
  {
    id: 'b1',
    title: 'DevOps Best Practices for High-Scale Enterprise Applications',
    author: 'IT Servicing Hub',
    category: 'DevOps & Automation',
    readTime: '5 min read',
    featured: true,
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'Explore modern CI/CD automation, Docker containerization, and Kubernetes cluster orchestration guidelines for zero-downtime releases.',
    content: `Implementing robust DevOps practices is essential for scaling modern digital products. Automating continuous integration and deployment pipelines reduces code rollout errors and ensures zero downtime during production updates.

Key pillars of DevOps transformation include:
1. Automated Container Orchestration using Kubernetes & Helm charts.
2. Infrastructure as Code (IaC) with Terraform and Ansible playbooks.
3. Centralized log analytics with Prometheus & Grafana dashboards.
4. Zero-trust security scans integrated directly into GitHub Actions or GitLab pipelines.`,
    createdAt: '2026-09-24',
  },
  {
    id: 'b2',
    title: 'Why Move Your Enterprise to AWS & Azure Cloud Infrastructure?',
    author: 'Cloud Architect',
    category: 'Cloud Services',
    readTime: '4 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'Key strategic benefits of cloud infrastructure migration, elasticity, auto-scaling, and FinOps cost optimization strategies.',
    content: `Cloud computing offers unparalleled elasticity and reliability. By migrating workloads to AWS or Azure, enterprises achieve high infrastructure availability while reducing overall IT maintenance costs.

Our cloud architects recommend:
- Multi-region database replication for disaster recovery.
- Automated serverless microservices with AWS Lambda & Azure Functions.
- FinOps cost auditing to eliminate idle compute resources.`,
    createdAt: '2026-09-22',
  },
  {
    id: 'b3',
    title: 'Top Cybersecurity Shielding Practices for 2026 Web Portals',
    author: 'Security Architect',
    category: 'IT Security',
    readTime: '6 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'Protecting web applications against OWASP Top 10 vulnerabilities, DDoS attacks, and ransomware threats.',
    content: `Cyber threats are evolving rapidly. Implementing multi-layer perimeter security with Cloudflare WAF, SSL enforcement, vulnerability scans, and immutable database backups is vital to data protection.

Essential security steps:
- Enforce MFA across all corporate access gateways.
- Lock down administrative ports to trusted static IP addresses.
- Execute automated vulnerability testing on all staging branches.`,
    createdAt: '2026-09-20',
  },
  {
    id: 'b4',
    title: 'Modernizing Legacy Web Applications with React & Node.js',
    author: 'Lead Developer',
    category: 'Software & Web Development',
    readTime: '4 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'Transform monolithic PHP and ASP legacy systems into lightning-fast React micro-frontends backed by Node REST APIs.',
    content: `Upgrading legacy web portals enhances performance, improves security, and delivers a modern user experience across mobile and desktop devices.`,
    createdAt: '2026-09-18',
  },
  {
    id: 'b5',
    title: 'Engineering Fast, High-Conversion E-Commerce & B2B Storefronts',
    author: 'Full-Stack Engineering Team',
    category: 'Software & Web Development',
    readTime: '5 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'Architectural lessons from building D2C nutrition and specialized B2G uniform portals — fast product filtering, clean checkout UX, and SEO performance.',
    content: `Modern e-commerce customers expect instant page transitions, mobile-first product discovery, and frictionless checkout flows. Whether launching a D2C wellness storefront like Satvik Nutrition or a specialized defense and institutional attire portal like Uniform Store, performance directly drives conversion.

Core storefront engineering standards we follow at IT Servicing Hub:
1. Code-split React routes and lazy-loaded media so product pages stay lightweight on mobile networks.
2. Structured product schemas, clean canonical URLs, and dynamic metadata for organic search visibility.
3. Secure payment gateway webhooks, order tracking automation, and role-based inventory dashboards.
4. Edge CDN caching paired with strict API no-store rules to keep pricing and stock levels accurate in real time.`,
    createdAt: '2026-11-28',
  },
  {
    id: 'b6',
    title: 'Building High-Trust Online Voting & Healthcare Coordination Platforms',
    author: 'Security & Architecture Team',
    category: 'IT Security',
    readTime: '5 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'How strict authentication, encrypted payloads, and audit-ready APIs power sensitive civic and healthcare web applications.',
    content: `Platforms handling sensitive citizen or patient workflows—such as PrivateVoting for secure online elections and BloodCare for connecting voluntary blood donors, hospitals, and blood banks—demand uncompromising reliability and data integrity.

Key engineering safeguards for high-trust web apps:
- Strict JWT / session validation, rate-limiting, and server-side input sanitization on every endpoint.
- Least-privilege role separation between public users, institutional coordinators, and system administrators.
- Tamper-evident audit logs and automated encrypted offsite database backups.
- Continuous TLS 1.3 enforcement, security headers (X-Frame-Options, nosniff, Referrer-Policy), and regular OWASP reviews.`,
    createdAt: '2026-11-25',
  },
  {
    id: 'b7',
    title: 'Designing Booking & Discovery Portals for PropTech, Travel & Academies',
    author: 'Product UI/UX Team',
    category: 'Software & Web Development',
    readTime: '4 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'Practical UX and search patterns behind real estate marketplaces, travel booking hubs, and sports academy admission portals.',
    content: `Service-driven businesses—from GlobalSpace property search and Kabeer Travelzhub tour portals to Infinity Swim Academy and Phoenix Sports Academy—succeed when visitors can find exact programs, listings, or packages in seconds.

What makes discovery portals convert future clients:
1. Instant client-side filtering and responsive mobile card layouts with zero layout shift (CLS).
2. Clear inquiry funnels: direct WhatsApp triggers, structured contact forms, and instant lead routing to management dashboards.
3. Clean visual hierarchy with lightweight vector icons, deferred scripts, and Core Web Vitals optimization.`,
    createdAt: '2026-11-20',
  },
  {
    id: 'b8',
    title: 'Enterprise CCTV, Online UPS & Office Hardware AMC Guide by K Electronics',
    author: 'K Electronics Division',
    category: 'Electronics & Maintenance',
    readTime: '5 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'A practical facility checklist for HD/IP CCTV surveillance, UPS power backup sizing, structured cabling, and Annual Maintenance Contracts.',
    content: `Software reliability depends on physical infrastructure stability. Under our K Electronics division, IT Servicing Hub supports offices, academies, clinics, and commercial spaces with end-to-end hardware and facility maintenance.

Essential infrastructure checklist for modern offices:
- IP CCTV Surveillance: Strategic blind-spot coverage, PoE NVR sizing for 30+ day retention, and secure mobile remote viewing.
- Online UPS & Battery Health: Proper VA load calculation for servers, routers, and workstations plus scheduled terminal & backup testing.
- Workstation & Laptop AMC: Preventive thermal cleaning, SSD/RAM upgrades, and rapid chip-level diagnostics to eliminate staff downtime.
- Electrical Safety & Earthing: Dedicated MCB distribution boards and surge protection to safeguard sensitive networking gear.`,
    createdAt: '2026-11-15',
  },
  {
    id: 'b9',
    title: 'Speeding Up React & Node Apps for Top PageSpeed Insights Scores',
    author: 'Performance Engineering',
    category: 'Cloud Services',
    readTime: '4 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'Real-world techniques to slash bundle sizes, eliminate render-blocking CSS/JS, configure immutable cache headers, and boost SEO rankings.',
    content: `Fast websites rank higher and convert better. Every extra second of render-blocking JavaScript or uncached assets costs real client inquiries.

Checklist we apply across client deployments:
1. Route-level code splitting with React.lazy() so heavy editors and admin panels never bloat the initial landing bundle.
2. Immutable Cache-Control headers for hashed static assets paired with no-cache HTML revalidation so deployments never serve stale code.
3. Explicit image dimensions (width/height), async decoding, and lazy loading to prevent Cumulative Layout Shift (CLS).
4. Automated sitemap.xml, clean robots.txt directives, canonical tags, and JSON-LD structured data for rich search indexing.`,
    createdAt: '2026-12-01',
  },
  {
    id: 'b10',
    title: 'One Partner for Software, Cloud & On-Site IT: Inside IT Servicing Hub',
    author: 'IT Servicing Hub',
    category: 'General News',
    readTime: '3 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop',
    excerpt: 'How combining full-stack software development, cloud DevOps, cybersecurity, and K Electronics field support simplifies operations for growing organizations.',
    content: `Most businesses struggle with fragmented vendors—one agency for their website, another freelancer for cloud hosting, and separate local technicians for office hardware, CCTV, and UPS power backup.

IT Servicing Hub bridges this gap with a single, accountable engineering stack:
- Custom Web, Mobile & API Product Engineering tailored to your workflows.
- Cloud Migration, CI/CD Automation & Security Hardening with 24/7 monitoring.
- Field Maintenance & Hardware Servicing under K Electronics for complete on-premise reliability.

Ready to launch a new web portal or modernize your existing infrastructure? Reach out through our Contact page or WhatsApp support for a technical consultation.`,
    createdAt: '2026-12-03',
  },
];

export const getBlogPosts = () => {
  const saved = localStorage.getItem('admin_blogs');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        if (!localStorage.getItem(SEED_VERSION_KEY)) {
          const existingIds = new Set(parsed.map((p) => p.id));
          const missingDefaults = INITIAL_BLOGS.filter((b) => !existingIds.has(b.id));
          const merged = [...parsed, ...missingDefaults];
          localStorage.setItem('admin_blogs', JSON.stringify(merged));
          localStorage.setItem(SEED_VERSION_KEY, 'true');
          return merged;
        }
        return parsed;
      }
    } catch (e) {
      // fall through to seed reset
    }
  }
  localStorage.setItem('admin_blogs', JSON.stringify(INITIAL_BLOGS));
  localStorage.setItem(SEED_VERSION_KEY, 'true');
  return INITIAL_BLOGS;
};

export const saveBlogPost = (post) => {
  const blogs = getBlogPosts();
  if (post.id) {
    // Update existing
    const updated = blogs.map((b) => (b.id === post.id ? { ...b, ...post } : b));
    localStorage.setItem('admin_blogs', JSON.stringify(updated));
    return post;
  } else {
    // Add new
    const newPost = {
      ...post,
      id: 'blog_' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      author: post.author || 'IT Servicing Hub',
      readTime: post.readTime || '3 min read',
      image:
        post.image ||
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    };
    const updated = [newPost, ...blogs];
    localStorage.setItem('admin_blogs', JSON.stringify(updated));
    return newPost;
  }
};

export const deleteBlogPost = (id) => {
  const blogs = getBlogPosts();
  const updated = blogs.filter((b) => b.id !== id);
  localStorage.setItem('admin_blogs', JSON.stringify(updated));
  return updated;
};
