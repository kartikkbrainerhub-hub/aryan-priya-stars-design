import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

// Components
import AnimatedCursor from './components/AnimatedCursor';
import LoadingScreen from './components/LoadingScreen';
import MusicToggle from './components/MusicToggle';

// Sections
import Hero from './sections/Hero';
import LoveStory from './sections/LoveStory';
import Events from './sections/Events';
import Gallery from './sections/Gallery';
import RSVP from './sections/RSVP';
import Location from './sections/Location';
import Footer from './sections/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // We no longer auto-dismiss. The user must interact with the curtain.
  }, []);

  return (
    <>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor (desktop only) */}
      <AnimatedCursor />

      {/* Toast notifications */}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#12122a',
            color: '#e8e0d5',
            border: '1px solid rgba(212,169,106,0.3)',
            fontFamily: 'Raleway, sans-serif',
            fontSize: '14px',
          },
        }}
      />

      {/* Loading screen */}
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main site */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <main>
              <Hero />
              <LoveStory />
              <Events />
              <Gallery />
              <RSVP />
              <Location />
            </main>
            <Footer />
            <MusicToggle />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
