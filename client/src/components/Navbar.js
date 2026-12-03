// client/src/components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' },
];

const Navbar = ({ theme, onToggleTheme }) => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [logoVisible, setLogoVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const logoPath = '/assets/img/logo.png';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path) => {
    const lower = pathname.toLowerCase();
    if (path === '/') return lower === '/';
    return lower === path || lower.startsWith(`${path}/`);
  };

  return (
    <header className={`header fixed-top ${scrolled ? 'scrolled' : ''}`}>
      <div className='container header-inner d-flex align-items-center justify-content-between'>
        <Link to='/' className='logo d-flex align-items-center'>
          {logoVisible ? (
            <img
              src={logoPath}
              alt='IT Servicing Hub'
              width='151'
              height='56'
              decoding='async'
              onError={() => setLogoVisible(false)}
              className='logo-image'
            />
          ) : (
            <span className='logo-text-only'>IT Servicing Hub</span>
          )}
        </Link>

        <nav className='navmenu d-none d-lg-block'>
          <ul className='d-flex align-items-center mb-0'>
            {NAV_LINKS.map(({ path, label }) => (
              <li key={path}>
                <Link to={path} className={isActive(path) ? 'active' : ''}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className='header-actions d-flex align-items-center gap-2'>
          <button
            type='button'
            className='theme-toggle btn btn-sm'
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <i
              className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`}
            ></i>
          </button>

          {user ? (
            <div className='user-pill d-flex align-items-center gap-2'>
              <Link
                to='/admin'
                className='d-flex align-items-center gap-2 text-decoration-none'
                title='Open Admin Dashboard'
              >
                <span className='user-avatar'>
                  {(user.username || user.email || 'S').charAt(0).toUpperCase()}
                </span>
                <span className='d-none d-md-inline user-text'>
                  {user.username || user.email}
                </span>
              </Link>
              <button
                className='btn btn-sm btn-outline-danger auth-button'
                onClick={logout}
              >
                Logout
              </button>
            </div>
          ) : null}
        </div>
        <button
          type='button'
          className='navbar-toggler btn btn-sm d-lg-none'
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-label='Toggle navigation'
        >
          <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
        </button>
      </div>

      <nav
        className={`navmenu mobile-nav d-lg-none ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <ul className='d-flex flex-column mb-0'>
          {NAV_LINKS.map(({ path, label }) => (
            <li key={path}>
              <Link
                to={path}
                className={isActive(path) ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
