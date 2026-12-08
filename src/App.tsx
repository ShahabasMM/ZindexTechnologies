import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { ContactPage } from './pages/ContactPage';
import { BookDemoPage } from './pages/BookDemoPage';
import { SubmissionConfirmationPage } from './pages/SubmissionConfirmationPage';

function ScrollToTopAndTitle() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Zindex Technologies — Engineering What Comes Next',
      '/services': 'Services — Zindex Technologies',
      '/products': 'Products & Zindex ERP — Zindex Technologies',
      '/contact': 'Contact — Zindex Technologies',
      '/book-demo': 'Book a Demo — Zindex Technologies',
      '/confirmation': 'Request Received — Zindex Technologies',
    };
    document.title = titles[pathname] ?? 'Zindex Technologies — Engineering What Comes Next';

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book-demo" element={<BookDemoPage />} />
          <Route path="/confirmation" element={<SubmissionConfirmationPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTopAndTitle />
        <div className="min-h-screen flex flex-col bg-black text-[#F5F5F5]">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
