import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(t);
  }, []);

  const toggle = () => setPlaying(!playing);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={toggle}
          className="fixed bottom-6 right-5 md:bottom-8 md:right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center glass"
          style={{
            border: '1px solid rgba(212,169,106,0.35)',
            background: 'rgba(8,8,26,0.8)',
            backdropFilter: 'blur(12px)',
          }}
          title={playing ? 'Pause music' : 'Play music'}
        >
          <div className="flex items-end gap-[3px] h-5">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                className="w-[3px] rounded-sm"
                style={{ background: 'var(--gold)' }}
                animate={
                  playing
                    ? {
                        height: ['40%', '100%', '60%', '80%', '40%'],
                        transition: {
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.12,
                          ease: 'easeInOut',
                        },
                      }
                    : { height: '30%' }
                }
              />
            ))}
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
