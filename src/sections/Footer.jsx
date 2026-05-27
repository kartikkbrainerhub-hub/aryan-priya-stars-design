import { motion } from 'framer-motion';

const socialLinks = [
  { label: 'Instagram', href: '#', icon: '📸' },
  { label: 'Facebook', href: '#', icon: '👤' },
  { label: 'Pinterest', href: '#', icon: '📌' },
  { label: 'YouTube', href: '#', icon: '▶' },
];

export default function Footer() {
  return (
    <footer
      className="relative pt-20 pb-10 overflow-hidden"
      style={{ background: '#050510' }}
    >
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block w-full" style={{ height: 50 }}>
          <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,30 1440,40 L1440,0 L0,0 Z"
            fill="#08081a" />
        </svg>
      </div>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,169,106,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8">
        {/* Monogram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-3"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ border: '1px solid rgba(212,169,106,0.3)' }}
          >
            <span className="font-script text-2xl" style={{ color: 'var(--gold-light)' }}>
              A♡P
            </span>
          </div>
          <p className="font-script text-4xl" style={{ color: 'var(--gold-light)' }}>
            Aryan & Priya
          </p>
          <p className="font-body text-xs tracking-[0.25em] uppercase"
            style={{ color: 'rgba(212,169,106,0.5)' }}>
            February 14, 2025 · Jaipur, India
          </p>
        </motion.div>

        {/* Gold divider */}
        <div className="flex items-center gap-4 w-full max-w-xs">
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--gold))' }} />
          <span style={{ color: 'var(--gold)' }} className="text-sm">✦</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          {socialLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              title={link.label}
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-300"
              style={{
                background: 'rgba(212,169,106,0.08)',
                border: '1px solid rgba(212,169,106,0.2)',
              }}
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Hashtag */}
        <p className="font-script text-2xl" style={{ color: 'rgba(212,169,106,0.4)' }}>
          #PriyaAryanForever
        </p>


        {/* Copyright */}
        <p className="font-body text-xs" style={{ color: 'rgba(232,224,213,0.2)' }}>
          © 2025 Aryan & Priya · Made with ♡ · All Rights Reserved
        </p>
      </div>

    </footer>
  );
}
