import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getServicesData } from '../data/servicesData';
import { getBlogPosts } from '../utils/blogStore';
import { getContactDetails } from '../utils/contactStore';

const SITE_ORIGIN = 'https://itservicinghub.in';
const DEFAULT_TITLE =
  'Home — IT Servicing Hub | Software, Cloud, DevOps & Electronics';
const DEFAULT_DESC =
  'IT Servicing Hub delivers custom software development, AWS & Azure cloud architecture, DevOps CI/CD automation, cybersecurity, and K Electronics hardware maintenance.';

const ROUTE_META = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
  },
  '/about': {
    title: 'About Us — IT Servicing Hub',
    description:
      'Learn how IT Servicing Hub delivers software engineering, cloud infrastructure, DevOps automation, and K Electronics hardware servicing.',
  },
  '/services': {
    title: 'Services (32 IT, Cloud, DevOps & Electronics) — IT Servicing Hub',
    description:
      'Explore 32 specialized services across software & web development, CI/CD DevOps, AWS/Azure/GCP cloud, IT security, and K Electronics maintenance.',
  },
  '/blog': {
    title: 'Blog & Technical Guides — IT Servicing Hub',
    description:
      'Read engineering articles on DevOps automation, cloud migration, cybersecurity hardening, and full-stack web architecture.',
  },
  '/contact': {
    title: 'Contact Us — IT Servicing Hub',
    description:
      'Connect with IT Servicing Hub engineers via phone, WhatsApp, or email for software development, cloud, and IT infrastructure support.',
  },
  '/create-post': {
    title: 'Create Blog Post — IT Servicing Hub',
    description: 'Publish a new technical article on IT Servicing Hub.',
  },
  '/login': {
    title: 'Admin Login — IT Servicing Hub',
    description: 'Sign in to the IT Servicing Hub management portal.',
  },
  '/register': {
    title: 'Create Account — IT Servicing Hub',
    description: 'Create an account for the IT Servicing Hub portal.',
  },
  '/forgot-password': {
    title: 'Forgot Password — IT Servicing Hub',
    description: 'Reset your IT Servicing Hub account password.',
  },
  '/admin': {
    title: 'Admin Dashboard — IT Servicing Hub',
    description: 'Overview of client messages, blogs, and IT services.',
  },
  '/admin/messages': {
    title: 'Contact Messages — Admin | IT Servicing Hub',
    description: 'Manage client inquiries submitted through Contact Us.',
  },
  '/admin/blogs': {
    title: 'Blogs Management — Admin | IT Servicing Hub',
    description: 'Create, edit, preview, and delete technical blog articles.',
  },
  '/admin/services': {
    title: 'Services Management — Admin | IT Servicing Hub',
    description: 'Edit descriptions, tech stacks, and details for all 32 services.',
  },
  '/admin/contact': {
    title: 'Contact Details — Admin | IT Servicing Hub',
    description: 'Manage public office address, phone, WhatsApp, email, and map.',
  },
};

const upsertMeta = (selector, attrName, attrValue, content) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const lower = normalized.toLowerCase();
    const isPrivateRoute =
      lower.startsWith('/admin') ||
      lower === '/login' ||
      lower === '/register' ||
      lower === '/forgot-password' ||
      lower === '/create-post';

    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESC;
    let ogType = 'website';
    let canonicalPath = normalized;

    if (ROUTE_META[lower]) {
      title = ROUTE_META[lower].title;
      description = ROUTE_META[lower].description;
    } else if (lower === '/services.js') {
      canonicalPath = '/services';
      title = ROUTE_META['/services'].title;
      description = ROUTE_META['/services'].description;
    } else if (lower.startsWith('/services/')) {
      const slug = normalized.split('/services/')[1];
      const service = getServicesData()[slug];
      if (service) {
        title = `${service.title} — IT Servicing Hub`;
        description = service.subtitle || DEFAULT_DESC;
      } else {
        title = 'Service Not Found — IT Servicing Hub';
      }
    } else if (lower.startsWith('/blog/')) {
      const id = normalized.split('/blog/')[1];
      const post = getBlogPosts().find((p) => p.id === id);
      if (post) {
        title = `${post.title} — IT Servicing Hub Blog`;
        description = post.excerpt || DEFAULT_DESC;
        ogType = 'article';
      } else {
        title = 'Article Not Found — IT Servicing Hub Blog';
      }
    }

    document.title = title;

    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      isPrivateRoute ? 'noindex, nofollow' : 'index, follow'
    );
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const contact = getContactDetails();
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'IT Servicing Hub',
      url: SITE_ORIGIN,
      email: contact.email,
      telephone: contact.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: contact.address,
      },
      description,
    };

    let ldScript = document.getElementById('seo-json-ld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'seo-json-ld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schema);
  }, [pathname]);

  return null;
};

export default SeoManager;
