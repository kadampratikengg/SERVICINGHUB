// client/src/App.js
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollProgress from './components/ScrollProgress';
import SeoManager from './components/SeoManager';

// Keep Home eager for fastest Largest Contentful Paint (LCP)
import Home from './pages/Home';

// Code-split secondary public pages for smaller initial bundle
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const CreatePost = lazy(() => import('./pages/CreatePost'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register.js'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));

// Code-split Admin Portal bundle
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'));
const AdminBlogs = lazy(() => import('./admin/AdminBlogs'));
const AdminServices = lazy(() => import('./admin/AdminServices'));
const AdminMessages = lazy(() => import('./admin/AdminMessages'));
const AdminContact = lazy(() => import('./admin/AdminContact'));

const RouteLoader = () => (
  <div className='d-flex align-items-center justify-content-center py-5' style={{ minHeight: '45vh' }}>
    <div className='spinner-border text-primary' role='status' aria-label='Loading page'>
      <span className='visually-hidden'>Loading...</span>
    </div>
  </div>
);

// Scroll to top helper component on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [pathname]);

  return null;
};

// Layout wrapper for Public Pages with Navbar & Footer
const PublicLayout = ({ theme, toggleTheme }) => {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className='app-shell'>
        <div key={pathname} className='page-transition'>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/services' element={<Services />} />
              <Route path='/services/:slug' element={<ServiceDetail />} />
              <Route path='/Services' element={<Services />} />
              <Route path='/services.js' element={<Services />} />
              <Route path='/contact' element={<Contact />} />
              <Route path='/blog' element={<Blog />} />
              <Route path='/blog/:id' element={<BlogPost />} />
              <Route path='/create-post' element={<CreatePost />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/forgot-password' element={<ForgotPassword />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }

    return window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoManager />
      <AuthProvider>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            {/* Admin Portal Routes (Separate Directory & Sidebar Layout) */}
            <Route path='/admin' element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path='messages' element={<AdminMessages />} />
              <Route path='blogs' element={<AdminBlogs />} />
              <Route path='services' element={<AdminServices />} />
              <Route path='contact' element={<AdminContact />} />
            </Route>

            {/* Public Website Routes */}
            <Route path='/*' element={<PublicLayout theme={theme} toggleTheme={toggleTheme} />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
