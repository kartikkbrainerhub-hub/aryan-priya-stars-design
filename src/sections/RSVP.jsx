import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Confetti from 'react-confetti';
import { useScrollAnimation, fadeInUp, fadeInLeft, fadeInRight } from '../hooks/useScrollAnimation';
import { EMAILJS_CONFIG } from '../utils/constants';

function FloatingInput({ label, name, type = 'text', required, register, value, onChange }) {
  return (
    <div className="input-group">
      <input
        type={type}
        name={name}
        id={name}
        placeholder=" "
        required={required}
        value={value}
        onChange={onChange}
        autoComplete="off"
      />
      <label htmlFor={name}>{label}</label>
    </div>
  );
}

function SuccessMessage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      className="flex flex-col items-center justify-center text-center py-12 gap-6"
    >
      {/* Animated checkmark */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', damping: 15 }}
        className="w-20 h-20 rounded-full flex items-center justify-center text-3xl"
        style={{
          background: 'linear-gradient(135deg, rgba(212,169,106,0.2), rgba(212,169,106,0.05))',
          border: '2px solid var(--gold)',
          boxShadow: '0 0 40px rgba(212,169,106,0.3)',
        }}
      >
        ✓
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <p className="font-script text-4xl mb-2" style={{ color: 'var(--gold-light)' }}>
          We can't wait to see you!
        </p>
        <p className="font-body text-sm" style={{ color: 'rgba(232,224,213,0.5)', lineHeight: 1.8 }}>
          Your RSVP has been received. <br />
          Details will be shared closer to the celebration.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="font-script text-2xl"
        style={{ color: 'var(--gold)' }}
      >
        Aryan & Priya ♡
      </motion.div>
    </motion.div>
  );
}

export default function RSVP() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '', email: '', guests: '1', attending: '', message: ''
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [showConfetti, setShowConfetti] = useState(false);
  const { ref: headRef, controls: headControls } = useScrollAnimation();
  const { ref: leftRef, controls: leftControls } = useScrollAnimation(0.15);
  const { ref: rightRef, controls: rightControls } = useScrollAnimation(0.15);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    // Demo: simulate success (replace with real emailjs call)
    try {
      // Uncomment and configure for real EmailJS:
      // await emailjs.sendForm(
      //   EMAILJS_CONFIG.serviceId,
      //   EMAILJS_CONFIG.templateId,
      //   formRef.current,
      //   EMAILJS_CONFIG.publicKey
      // );

      // Simulated delay for demo
      await new Promise(r => setTimeout(r, 1500));
      setStatus('success');
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 6000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #08081a 0%, #12122a 60%, #08081a 100%)',
      }}
    >
      {showConfetti && (
        <Confetti
          numberOfPieces={220}
          recycle={false}
          colors={['#d4a96a', '#f0d5a0', '#e8c99a', '#a87840', '#fff8f0']}
        />
      )}

      {/* Glow */}
      <div
        className="absolute left-0 bottom-0 w-[600px] h-[400px] rounded-full blur-[120px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1a2060, transparent)' }}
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
          <p className="section-eyebrow mb-4">✦ Join Us ✦</p>
          <h2 className="section-title text-4xl md:text-6xl mb-4">
            Kindly <span className="script-heading">RSVP</span>
          </h2>
          <p className="font-body text-sm max-w-md mx-auto"
            style={{ color: 'rgba(232,224,213,0.5)', lineHeight: 1.8 }}>
            We'd love to know if you'll be joining us for our celebration.
            Please respond by January 20, 2025.
          </p>
          <div className="gold-divider mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 md:gap-16 items-start">
          {/* Left info panel */}
          <motion.div
            ref={leftRef}
            initial="hidden"
            animate={leftControls}
            variants={fadeInLeft}
            className="md:col-span-2 flex flex-col gap-8"
          >
            <div>
              <p className="font-script text-4xl mb-2" style={{ color: 'var(--gold-light)' }}>
                Can't wait to<br />celebrate with you
              </p>
              <div className="h-px w-16 mt-4" style={{ background: 'var(--gold)', opacity: 0.4 }} />
            </div>

            {[
              { icon: '📅', label: 'Wedding Date', value: 'February 14, 2025' },
              { icon: '📍', label: 'Venue', value: 'The Grand Celestia, Jaipur' },
              { icon: '⏰', label: 'Ceremony Begins', value: '11:00 AM' },
              { icon: '🎉', label: 'Reception', value: '7:00 PM onwards' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg"
                  style={{
                    background: 'rgba(212,169,106,0.08)',
                    border: '1px solid rgba(212,169,106,0.2)',
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="font-body text-xs tracking-wider uppercase mb-0.5"
                    style={{ color: 'rgba(212,169,106,0.6)' }}>
                    {item.label}
                  </p>
                  <p className="font-body text-sm" style={{ color: '#e8e0d5' }}>
                    {item.value}
                  </p>
                </div>
              </div>
            ))}

            <div
              className="p-5 rounded-xl"
              style={{
                background: 'rgba(212,169,106,0.05)',
                border: '1px solid rgba(212,169,106,0.15)',
              }}
            >
              <p className="font-display italic text-base font-light"
                style={{ color: 'rgba(232,224,213,0.5)', lineHeight: 1.8 }}>
                "Your presence at our celebration will make it all the more magical."
              </p>
              <p className="font-script mt-2 text-lg" style={{ color: 'var(--gold)' }}>
                — Aryan & Priya
              </p>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            ref={rightRef}
            initial="hidden"
            animate={rightControls}
            variants={fadeInRight}
            className="md:col-span-3"
          >
            <div
              className="rounded-2xl p-8 md:p-10"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(212,169,106,0.15)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <SuccessMessage key="success" />
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                  >
                    {/* Name */}
                    <div className="input-group">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder=" "
                        required
                        value={formData.name}
                        onChange={handleChange}
                      />
                      <label htmlFor="name">Your Full Name *</label>
                    </div>

                    {/* Email */}
                    <div className="input-group">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder=" "
                        required
                        value={formData.email}
                        onChange={handleChange}
                      />
                      <label htmlFor="email">Email Address *</label>
                    </div>

                    {/* 2 columns: attending + guests */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="input-group">
                        <select
                          name="attending"
                          id="attending"
                          required
                          value={formData.attending}
                          onChange={handleChange}
                        >
                          <option value="" disabled></option>
                          <option value="yes">✓ Joyfully Attending</option>
                          <option value="no">✗ Unable to Attend</option>
                          <option value="maybe">? Might Attend</option>
                        </select>
                        <label htmlFor="attending">Attending? *</label>
                      </div>

                      <div className="input-group">
                        <select
                          name="guests"
                          id="guests"
                          required
                          value={formData.guests}
                          onChange={handleChange}
                        >
                          {[1, 2, 3, 4, 5].map(n => (
                            <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                        <label htmlFor="guests">No. of Guests</label>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="input-group">
                      <textarea
                        name="message"
                        id="message"
                        placeholder=" "
                        value={formData.message}
                        onChange={handleChange}
                      />
                      <label htmlFor="message">A Note for the Couple (optional)</label>
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={status === 'submitting'}
                      whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(212,169,106,0.4)' }}
                      whileTap={{ scale: 0.98 }}
                      className="relative w-full py-4 rounded-xl text-sm tracking-[0.2em] uppercase font-body font-medium mt-2 overflow-hidden"
                      style={{
                        background: status === 'submitting'
                          ? 'rgba(212,169,106,0.3)'
                          : 'linear-gradient(135deg, #d4a96a, #a87840)',
                        color: '#08081a',
                        boxShadow: '0 4px 24px rgba(212,169,106,0.25)',
                      }}
                    >
                      {status === 'submitting' ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="inline-block w-4 h-4 border-2 border-[#08081a] border-t-transparent rounded-full"
                          />
                          Sending...
                        </span>
                      ) : (
                        'Send RSVP ✦'
                      )}
                    </motion.button>

                    {status === 'error' && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-sm"
                        style={{ color: '#f87171' }}
                      >
                        Something went wrong. Please try again or reach out directly.
                      </motion.p>
                    )}

                    <p className="text-center font-body text-xs"
                      style={{ color: 'rgba(212,169,106,0.4)' }}>
                      We'll confirm your attendance via email within 48 hours ✦
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
