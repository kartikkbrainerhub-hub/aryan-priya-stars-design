import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../hooks/useScrollAnimation';
import WaveDivider from '../components/WaveDivider';
import { LOVE_STORY } from '../utils/constants';

function StoryCard({ item, index }) {
  const { ref, controls } = useScrollAnimation(0.2);
  const isRight = index % 2 !== 0;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={isRight ? fadeInRight : fadeInLeft}
      className={`relative flex items-center gap-6 md:gap-12 flex-row ${isRight ? 'md:flex-row-reverse' : ''} pl-12 md:pl-0`}
    >
      {/* Mobile-style left-aligned timeline dot */}
      <div className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="w-8 h-8 rounded-full flex items-center justify-center glass border border-[var(--gold)]">
          <span className="text-xs">{item.emoji}</span>
        </div>
      </div>

      {/* Side 1 (Content) */}
      <div className="flex-1 w-full">
        <div className={`md:max-w-md ${isRight ? 'md:ml-auto' : 'md:mr-auto'}`}>
          <CardContent item={item} />
        </div>
      </div>

      {/* Center (Desktop Dot) */}
      <div className="hidden md:flex flex-col items-center justify-center relative z-10">
        <div className="w-14 h-14 rounded-full flex items-center justify-center glass border-2 border-[var(--gold)] shadow-[0_0_24px_rgba(212,169,106,0.3)] bg-[#08081a]">
          <span className="text-2xl">{item.emoji}</span>
        </div>
      </div>

      {/* Side 2 (Desktop: Empty side to allow zigzag) */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

function CardContent({ item }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 16px 48px rgba(212,169,106,0.12)' }}
      className="glass rounded-2xl p-6 md:p-8 transition-all duration-300"
      style={{ border: '1px solid rgba(212,169,106,0.15)' }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className="font-body text-xs tracking-[0.2em] uppercase px-3 py-1 rounded-full"
          style={{
            background: 'rgba(212,169,106,0.1)',
            color: 'var(--gold)',
            border: '1px solid rgba(212,169,106,0.2)',
          }}
        >
          {item.year}
        </span>
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(212,169,106,0.3), transparent)' }} />
      </div>
      <h3 className="font-display text-xl md:text-2xl font-light mb-1" style={{ color: '#e8e0d5' }}>
        {item.title}
      </h3>
      <p className="font-script text-lg mb-3" style={{ color: 'var(--gold-light)' }}>
        {item.subtitle}
      </p>
      <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(232,224,213,0.65)' }}>
        {item.description}
      </p>
    </motion.div>
  );
}

export default function LoveStory() {
  const { ref: headRef, controls: headControls } = useScrollAnimation();

  return (
    <section
      id="story"
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #08081a 0%, #0e0e22 50%, #08081a 100%)' }}
    >
      {/* Background accent */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5 blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }}
      />

      {/* Wave top */}
      <WaveDivider color="#08081a" className="absolute top-0 left-0 right-0" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial="hidden"
          animate={headControls}
          variants={fadeInUp}
          className="text-center mb-20"
        >
          <p className="section-eyebrow mb-4">✦ Our Journey ✦</p>
          <h2 className="section-title text-4xl md:text-6xl mb-4">
            Written in the <span className="script-heading">Stars</span>
          </h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - desktop */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(212,169,106,0.3) 10%, rgba(212,169,106,0.3) 90%, transparent)' }}
          />
          {/* Vertical line - mobile */}
          <div
            className="md:hidden absolute left-3.5 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(212,169,106,0.3) 10%, rgba(212,169,106,0.3) 90%, transparent)' }}
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {LOVE_STORY.map((item, i) => (
              <StoryCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Closing quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mt-20 px-8"
        >
          <div className="gold-divider mb-8" />
          <p className="font-display italic text-xl md:text-2xl font-light"
            style={{ color: 'rgba(232,224,213,0.6)', lineHeight: 1.7 }}>
            "Two souls, one destiny — woven by the cosmos and sealed with a vow."
          </p>
        </motion.div>
      </div>

      <WaveDivider flip color="#08081a" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
}
