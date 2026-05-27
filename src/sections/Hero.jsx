import { motion } from 'framer-motion';
import CountdownTimer from '../components/CountdownTimer';
import StarField from '../components/StarField';
import { COUPLE } from '../utils/constants';

export default function Hero() {
  const scrollToStory = () => {
    document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 30% 40%, #1a2060 0%, #2d1b69 20%, #08081a 60%)',
      }}
    >
      {/* Star field canvas */}
      <StarField count={220} />

      {/* Nebula overlay blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
          style={{
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
            top: '-10%', left: '-5%',
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15 blur-[100px]"
          style={{
            background: 'radial-gradient(circle, #d4a96a 0%, transparent 70%)',
            bottom: '10%', right: '-5%',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-10 blur-[80px]"
          style={{
            background: 'radial-gradient(circle, #0d4a5a 0%, transparent 70%)',
            top: '40%', right: '20%',
          }}
        />
      </div>

      {/* Decorative constellation lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" preserveAspectRatio="xMidYMid slice">
        <line x1="10%" y1="20%" x2="25%" y2="35%" stroke="#d4a96a" strokeWidth="0.5" />
        <line x1="25%" y1="35%" x2="15%" y2="50%" stroke="#d4a96a" strokeWidth="0.5" />
        <line x1="75%" y1="15%" x2="90%" y2="30%" stroke="#d4a96a" strokeWidth="0.5" />
        <line x1="80%" y1="60%" x2="95%" y2="75%" stroke="#d4a96a" strokeWidth="0.5" />
        <circle cx="25%" cy="35%" r="2" fill="#d4a96a" />
        <circle cx="10%" cy="20%" r="1.5" fill="#d4a96a" />
        <circle cx="90%" cy="30%" r="2" fill="#d4a96a" />
        <circle cx="75%" cy="15%" r="1.5" fill="#d4a96a" />
      </svg>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center gap-4 md:gap-8">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="section-eyebrow text-xs md:text-sm"
        >
          ✦ Together Forever ✦
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <div className="w-12 md:w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--gold))' }} />
          <span className="text-[var(--gold)] text-lg">✦</span>
          <div className="w-12 md:w-24 h-px" style={{ background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
        </motion.div>

        {/* Couple names */}
        <div className="flex flex-col items-center gap-1 md:gap-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-script leading-none select-none"
            style={{
              fontSize: 'clamp(4rem, 12vw, 10rem)',
              color: 'var(--gold-light)',
              textShadow: '0 0 80px rgba(212,169,106,0.3)',
            }}
          >
            {COUPLE.person1.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.1, duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <div className="w-8 h-px" style={{ background: 'var(--gold)' }} />
            <span
              className="font-display italic text-xl md:text-2xl font-light"
              style={{ color: 'rgba(212,169,106,0.7)' }}
            >
              & forever
            </span>
            <div className="w-8 h-px" style={{ background: 'var(--gold)' }} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-script leading-none select-none"
            style={{
              fontSize: 'clamp(4rem, 12vw, 10rem)',
              color: 'var(--gold-light)',
              textShadow: '0 0 80px rgba(212,169,106,0.3)',
            }}
          >
            {COUPLE.person2.name}
          </motion.h1>
        </div>

        {/* Date pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 0.8 }}
          className="flex items-center gap-3 px-6 py-2 rounded-full glass"
          style={{ border: '1px solid rgba(212,169,106,0.2)' }}
        >
          <span className="text-[var(--gold)] text-sm">✦</span>
          <p className="font-body text-xs md:text-sm tracking-[0.25em] uppercase"
            style={{ color: 'rgba(232,224,213,0.8)' }}>
            February 14, 2025 · Jaipur, India
          </p>
          <span className="text-[var(--gold)] text-sm">✦</span>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 0.8 }}
        >
          <p className="section-eyebrow mb-4 text-center">Until We Say I Do</p>
          <CountdownTimer targetDate={COUPLE.weddingDate} />
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2, duration: 0.8 }}
        onClick={scrollToStory}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
      >
        <span className="font-body text-[10px] tracking-[0.25em] uppercase"
          style={{ color: 'rgba(212,169,106,0.5)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-10"
          style={{ background: 'linear-gradient(180deg, var(--gold), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
