import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import vnvLogo from '@/assets/vnv-logo.png';

const Navbar = () => {
  const { t, lang, toggle } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/#services', label: t('nav.services') },
    { to: '/#gallery', label: t('nav.gallery') },
    { to: '/#contact', label: t('nav.contact') },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-card border-b border-border/50 shadow-[0_4px_30px_hsla(0,0%,0%,0.3)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.img
            src={vnvLogo}
            alt="VNV"
            className="h-10 w-auto transition-all duration-300 group-hover:drop-shadow-[0_0_10px_hsla(0,100%,50%,0.4)]"
          />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="relative text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Link
            to="/booking"
            className="btn-magnetic rounded-md border border-primary bg-primary/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground glow-red"
          >
            {t('nav.booking')}
          </Link>
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            <Globe className="h-4 w-4" />
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="text-foreground md:hidden">
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X /> : <Menu />}
          </motion.div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card border-t border-border/50 md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                to="/booking"
                onClick={() => setOpen(false)}
                className="rounded-md bg-primary px-5 py-2 text-center text-sm font-semibold uppercase text-primary-foreground glow-red"
              >
                {t('nav.booking')}
              </Link>
              <button
                onClick={() => { toggle(); setOpen(false); }}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Globe className="h-4 w-4" />
                {lang === 'en' ? 'العربية' : 'English'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
