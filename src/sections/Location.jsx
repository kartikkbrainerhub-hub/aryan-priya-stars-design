import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, fadeInLeft, fadeInRight } from '../hooks/useScrollAnimation';
import { VENUE } from '../utils/constants';

export default function Location() {
  const { ref: headRef, controls: headControls } = useScrollAnimation();
  const { ref: leftRef, controls: leftControls } = useScrollAnimation(0.15);
  const { ref: rightRef, controls: rightControls } = useScrollAnimation(0.15);

  return (
    <section
      id="venue"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #08081a 0%, #0e0e22 60%, #08081a 100%)',
      }}
    >
      <div
        className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-6 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #0d4a5a, transparent)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial="hidden"
          animate={headControls}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <p className="section-eyebrow mb-4">✦ Find Us ✦</p>
          <h2 className="section-title text-4xl md:text-6xl mb-4">
            The <span className="script-heading">Venue</span>
          </h2>
          <p className="font-body text-sm max-w-md mx-auto"
            style={{ color: 'rgba(232,224,213,0.5)', lineHeight: 1.8 }}>
            Where our story continues — a palace of dreams awaiting
          </p>
          <div className="gold-divider mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Map */}
          <motion.div
            ref={leftRef}
            initial="hidden"
            animate={leftControls}
            variants={fadeInLeft}
            className="relative rounded-2xl overflow-hidden map-container"
            style={{
              border: '1px solid rgba(212,169,106,0.2)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
              aspectRatio: '4/3',
            }}
          >
            <iframe
              title="Venue Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14229.978!2d75.7928!3d26.9024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db7b4d3fc7f5d%3A0x3f4e73f7c5ce3093!2sJaipur%2C+Rajasthan!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Map overlay pin */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none"
            >
              <div
                className="px-3 py-1.5 rounded-full text-xs font-body font-medium whitespace-nowrap"
                style={{
                  background: 'rgba(8,8,26,0.9)',
                  border: '1px solid var(--gold)',
                  color: 'var(--gold-light)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                }}
              >
                ✦ The Grand Celestia
              </div>
            </motion.div>
          </motion.div>

          {/* Venue details */}
          <motion.div
            ref={rightRef}
            initial="hidden"
            animate={rightControls}
            variants={fadeInRight}
            className="flex flex-col gap-6"
          >
            <div>
              <p className="font-script text-5xl mb-1" style={{ color: 'var(--gold-light)' }}>
                {VENUE.name}
              </p>
              <p className="font-body text-sm" style={{ color: 'rgba(232,224,213,0.5)' }}>
                {VENUE.address}
              </p>
            </div>

            <div className="h-px" style={{ background: 'linear-gradient(90deg, var(--gold), transparent)', opacity: 0.3 }} />

            <div className="flex flex-col gap-4">
              {[
                { icon: '📞', label: 'Contact', value: VENUE.phone },
                { icon: '🌐', label: 'Website', value: VENUE.website },
                { icon: '🚗', label: 'Parking', value: 'Complimentary valet parking available' },
                { icon: '✈️', label: 'Nearest Airport', value: 'Jaipur International — 12 km away' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(212,169,106,0.1)',
                  }}
                >
                  <span className="text-xl w-8 text-center flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-body text-xs tracking-wider uppercase mb-0.5"
                      style={{ color: 'rgba(212,169,106,0.6)' }}>
                      {item.label}
                    </p>
                    <p className="font-body text-sm" style={{ color: '#e8e0d5' }}>
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Directions button */}
            <motion.a
              href={VENUE.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, boxShadow: '0 0 32px rgba(212,169,106,0.35)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 py-4 rounded-xl text-sm tracking-[0.15em] uppercase font-body font-medium"
              style={{
                background: 'linear-gradient(135deg, #d4a96a, #a87840)',
                color: '#08081a',
                boxShadow: '0 4px 24px rgba(212,169,106,0.25)',
              }}
            >
              <span>📍</span>
              Get Directions
            </motion.a>

            {/* Quick transport cards */}
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { icon: '🚕', label: 'Taxi', time: '~15 min' },
                { icon: '🚌', label: 'Bus', time: '~25 min' },
                { icon: '✈️', label: 'Flight', time: 'JAI Airport' },
              ].map(item => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl"
                  style={{
                    background: 'rgba(212,169,106,0.04)',
                    border: '1px solid rgba(212,169,106,0.12)',
                  }}
                >
                  <div className="text-xl mb-1">{item.icon}</div>
                  <p className="font-body text-xs font-medium" style={{ color: 'var(--gold)' }}>{item.label}</p>
                  <p className="font-body text-xs mt-0.5" style={{ color: 'rgba(232,224,213,0.4)' }}>{item.time}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
