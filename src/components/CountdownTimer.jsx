import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';

function TimeUnit({ value, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center"
    >
      <div className="relative">
        <div className="glass rounded-xl px-2 py-3 md:px-6 md:py-4 min-w-[58px] md:min-w-[80px] flex items-center justify-center"
          style={{ border: '1px solid rgba(212,169,106,0.3)', background: 'rgba(212,169,106,0.06)' }}>
          <motion.span
            key={value}
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="font-display text-2xl md:text-4xl font-light text-gold-light"
            style={{ color: 'var(--gold-light)' }}
          >
            {String(value).padStart(2, '0')}
          </motion.span>
        </div>
        {/* corner dots */}
        <span className="absolute -top-1 -left-1 w-1.5 h-1.5 rounded-full bg-[var(--gold)] opacity-60" />
        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-[var(--gold)] opacity-60" />
        <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 rounded-full bg-[var(--gold)] opacity-60" />
        <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 rounded-full bg-[var(--gold)] opacity-60" />
      </div>
      <span className="mt-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body text-[rgba(212,169,106,0.6)]">
        {label}
      </span>
    </motion.div>
  );
}

export default function CountdownTimer({ targetDate }) {
  const { days, hours, minutes, seconds, expired } = useCountdown(targetDate);

  if (expired) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <p className="font-script text-3xl" style={{ color: 'var(--gold-light)' }}>
          We're Celebrating! 🎉
        </p>
      </motion.div>
    );
  }

  return (
    <div className="flex items-center gap-2 md:gap-5">
      <TimeUnit value={days} label="Days" />
      <span className="font-display text-2xl md:text-3xl text-[var(--gold)] opacity-50 mb-5">:</span>
      <TimeUnit value={hours} label="Hours" />
      <span className="font-display text-2xl md:text-3xl text-[var(--gold)] opacity-50 mb-5">:</span>
      <TimeUnit value={minutes} label="Minutes" />
      <span className="font-display text-2xl md:text-3xl text-[var(--gold)] opacity-50 mb-5">:</span>
      <TimeUnit value={seconds} label="Seconds" />
    </div>
  );
}
