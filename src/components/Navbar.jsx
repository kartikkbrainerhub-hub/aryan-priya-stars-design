import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Story', href: '#story' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'RSVP', href: '#rsvp' },
  { label: 'Venue', href: '#venue' },
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-[rgba(8,8,26,0.85)] backdrop-blur-xl border-b border-[rgba(212,169,106,0.15)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            whileHover={{ scale: 1.03 }}
            className="font-script text-2xl text-gold-light select-none"
            style={{ color: 'var(--gold-light)' }}
          >
            A ♡ P
          </motion.a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                whileHover={{ y: -1 }}
                className="font-body text-xs tracking-[0.2em] uppercase text-[rgba(232,224,213,0.7)] hover:text-[var(--gold-light)] transition-colors duration-300"
              >
                {link.label}
              </motion.button>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* RSVP CTA */}
            <motion.button
              onClick={() => scrollTo('#rsvp')}
              whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(212,169,106,0.35)' }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:block px-5 py-2 text-xs tracking-[0.15em] uppercase border border-[var(--gold)] text-[var(--gold)] rounded-full hover:bg-[rgba(212,169,106,0.1)] transition-all duration-300"
            >
              RSVP Now
            </motion.button>

            {/* Mobile hamburger */}
            <motion.button
              className="md:hidden flex flex-col gap-[5px] p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              whileTap={{ scale: 0.92 }}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-[var(--gold)] origin-center transition-all"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="block w-5 h-px bg-[var(--gold)] origin-center"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-[var(--gold)] origin-center"
              />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[rgba(8,8,26,0.97)] backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => scrollTo(link.href)}
                className="font-display text-3xl font-light text-[var(--gold-light)] tracking-wider hover:text-[var(--gold-shine)] transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => scrollTo('#rsvp')}
              className="mt-4 px-8 py-3 border border-[var(--gold)] text-[var(--gold)] rounded-full text-sm tracking-[0.2em] uppercase"
            >
              RSVP Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
