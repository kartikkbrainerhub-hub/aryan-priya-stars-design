import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer, scaleIn } from '../hooks/useScrollAnimation';
import { EVENTS } from '../utils/constants';

function EventCard({ event, index }) {
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{
        y: -12,
        boxShadow: `0 24px 64px ${event.glowColor}`,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-2xl overflow-hidden cursor-pointer`}
      style={{ border: '1px solid rgba(212,169,106,0.12)' }}
    >
      {/* Card bg gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${event.gradient}`}
        style={{ backdropFilter: 'blur(12px)' }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: 'rgba(8,8,26,0.6)' }}
      />

      {/* Glow orb */}
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: event.glowColor }}
      />

      {/* Content */}
      <div className="relative z-10 p-7 md:p-8 flex flex-col gap-4">
        {/* Number + icon */}
        <div className="flex items-start justify-between">
          <span
            className="font-display text-5xl font-light opacity-20"
            style={{ color: 'var(--gold-light)', lineHeight: 1 }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-3xl">{event.icon}</span>
        </div>

        {/* Event name */}
        <div>
          <p className="section-eyebrow mb-1">{event.hindiName}</p>
          <h3 className="font-display text-2xl md:text-3xl font-light" style={{ color: '#e8e0d5' }}>
            {event.name}
          </h3>
        </div>

        {/* Divider */}
        <div className="h-px" style={{ background: 'linear-gradient(90deg, var(--gold), transparent)', opacity: 0.3 }} />

        {/* Details */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span style={{ color: 'var(--gold)' }} className="text-sm">📅</span>
            <span className="font-body text-sm" style={{ color: 'rgba(232,224,213,0.8)' }}>
              {event.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ color: 'var(--gold)' }} className="text-sm">🕐</span>
            <span className="font-body text-sm" style={{ color: 'rgba(232,224,213,0.8)' }}>
              {event.time}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ color: 'var(--gold)' }} className="text-sm">📍</span>
            <span className="font-body text-sm" style={{ color: 'rgba(232,224,213,0.8)' }}>
              {event.venue}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(232,224,213,0.5)' }}>
          {event.description}
        </p>

        {/* Add to calendar button */}
        <motion.a
          href={`#`}
          whileHover={{ x: 4 }}
          className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase mt-1 group"
          style={{ color: 'var(--gold)' }}
        >
          <span>Save the Date</span>
          <motion.span className="group-hover:translate-x-1 transition-transform">→</motion.span>
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function Events() {
  const { ref: headRef, controls: headControls } = useScrollAnimation();
  const { ref: gridRef, controls: gridControls } = useScrollAnimation(0.1);

  return (
    <section
      id="events"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #08081a 0%, #12122a 50%, #08081a 100%)',
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, var(--gold), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial="hidden"
          animate={headControls}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <p className="section-eyebrow mb-4">✦ The Celebrations ✦</p>
          <h2 className="section-title text-4xl md:text-6xl mb-4">
            Four Days of <span className="script-heading">Magic</span>
          </h2>
          <p className="font-body text-sm md:text-base max-w-lg mx-auto mt-4"
            style={{ color: 'rgba(232,224,213,0.5)', lineHeight: 1.8 }}>
            Join us across four sacred ceremonies, each unique, each luminous — a celebration woven in love.
          </p>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          ref={gridRef}
          initial="hidden"
          animate={gridControls}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        >
          {EVENTS.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 font-body text-xs tracking-[0.15em] uppercase"
          style={{ color: 'rgba(212,169,106,0.4)' }}
        >
          ✦ All events — The Grand Celestia, Jaipur ✦
        </motion.p>
      </div>
    </section>
  );
}
