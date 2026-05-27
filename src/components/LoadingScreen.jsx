import { motion } from 'framer-motion';
import { useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(onComplete, 2200); 
  };

  const leftCurtainFloating = {
    closed: {
      y: [0, -10, 0],
      rotateZ: [0, 0.3, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
    },
    open: {
      x: '-105%', 
      scaleX: 0.5,
      skewY: -8,
      transition: { duration: 2.5, ease: [0.7, 0, 0.3, 1] }
    }
  };

  const rightCurtainFloating = {
    closed: {
      y: [0, -10, 0],
      rotateZ: [0, -0.3, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
    },
    open: {
      x: '105%', 
      scaleX: 0.5,
      skewY: 8,
      transition: { duration: 2.5, ease: [0.7, 0, 0.3, 1] }
    }
  };

  // SVG path for a very rounded, U-shaped bottom hem
  // This creates a series of deep semicircles
  const roundedBottomPath = "M0,0 L100,0 L100,2 C90,10 85,10 75,2 C65,10 60,10 50,2 C40,10 35,10 25,2 C15,10 10,10 0,2 Z";

  return (
    <motion.div
      className="fixed inset-0 z-[10000] overflow-hidden flex bg-[#010108]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      {/* Background stars */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(ellipse_at_center,_#1a1a35_0%,_#010108_70%)]">
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{ 
              x: Math.random() * 100 + '%', 
              y: Math.random() * 100 + '%',
            }}
            animate={{ 
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.4, 1]
            }}
            transition={{ 
              duration: Math.random() * 3 + 2, 
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Main Curtain Container - 80% height floating */}
      <div className="absolute inset-0 flex items-start justify-center h-[80vh] px-[2%]">
        {/* Left Curtain */}
        <motion.div
          variants={leftCurtainFloating}
          animate={isOpen ? "open" : "closed"}
          className="relative flex-1 h-full z-20 origin-top"
          style={{
            background: 'linear-gradient(90deg, #050515 0%, #0c0c2a 20%, #1a1a4a 50%, #0c0c2a 80%, #050515 100%)',
            boxShadow: '20px 40px 100px rgba(0,0,0,0.9)',
            // Round the bottom of each panel using a clip-path for that physical curtain look
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 87.5% 100%, 75% 95%, 62.5% 100%, 50% 95%, 37.5% 100%, 25% 95%, 12.5% 100%, 0% 95%)'
          }}
        >
          {/* Folds Overlay */}
          <div className="absolute inset-0 flex pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex-1 h-full" 
                   style={{ 
                     background: i % 2 === 0 
                       ? 'linear-gradient(90deg, rgba(0,0,0,0.5), transparent, rgba(0,0,0,0.5))' 
                       : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)',
                     boxShadow: i % 2 === 0 ? 'inset 0 0 50px rgba(0,0,0,0.7)' : 'none'
                   }} />
            ))}
          </div>

          {/* Realistic Shadow beneath each rounded fold */}
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/80 to-transparent pointer-events-none opacity-40" />

          <div className="absolute right-12 top-1/2 -translate-y-1/2 text-right">
            <p className="font-script text-6xl md:text-8xl text-[var(--gold-light)] opacity-5 select-none italic tracking-wider">
              Aryan
            </p>
          </div>
        </motion.div>

        {/* Right Curtain */}
        <motion.div
          variants={rightCurtainFloating}
          animate={isOpen ? "open" : "closed"}
          className="relative flex-1 h-full z-20 origin-top"
          style={{
            background: 'linear-gradient(-90deg, #050515 0%, #0c0c2a 20%, #1a1a4a 50%, #0c0c2a 80%, #050515 100%)',
            boxShadow: '-20px 40px 100px rgba(0,0,0,0.9)',
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 95%, 87.5% 100%, 75% 95%, 62.5% 100%, 50% 95%, 37.5% 100%, 25% 95%, 12.5% 100%, 0% 95%)'
          }}
        >
          {/* Folds Overlay */}
          <div className="absolute inset-0 flex pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex-1 h-full" 
                   style={{ 
                     background: i % 2 === 0 
                       ? 'linear-gradient(-90deg, rgba(0,0,0,0.5), transparent, rgba(0,0,0,0.5))' 
                       : 'linear-gradient(-90deg, transparent, rgba(255,255,255,0.03), transparent)',
                     boxShadow: i % 2 === 0 ? 'inset 0 0 50px rgba(0,0,0,0.7)' : 'none'
                   }} />
            ))}
          </div>

          {/* Realistic Shadow beneath each rounded fold */}
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/80 to-transparent pointer-events-none opacity-40" />

          <div className="absolute left-12 top-1/2 -translate-y-1/2 text-left">
            <p className="font-script text-6xl md:text-8xl text-[var(--gold-light)] opacity-5 select-none italic tracking-wider">
              Priya
            </p>
          </div>
        </motion.div>
      </div>

      {/* Center Thread */}
      {!isOpen && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center">
          <motion.div 
            animate={{ height: ['80vh', '81vh', '80vh'] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="w-[2px] bg-gradient-to-b from-transparent via-[var(--gold)] to-transparent opacity-60 absolute top-0"
          />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[52%] pointer-events-auto cursor-pointer flex flex-col items-center group"
            onClick={handleOpen}
          >
            <div className="relative w-24 h-24 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-[var(--gold)] blur-3xl"
              />
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center glass group-hover:scale-110 transition-all duration-500 shadow-2xl"
                style={{ 
                  background: 'radial-gradient(circle at 35% 35%, #f0d5a0, #d4a96a, #a87840)',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.8), inset 0 2px 8px rgba(255,255,255,0.5)'
                }}
              >
                <span className="text-[#08081a] text-2xl drop-shadow-md">✦</span>
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-6 flex flex-col items-center"
            >
              <p className="font-body text-[10px] tracking-[0.5em] text-[var(--gold-light)] font-bold drop-shadow-xl">UNVEIL</p>
              <div className="w-px h-12 bg-gradient-to-b from-[var(--gold)] to-transparent mt-2 shadow-[0_0_10px_var(--gold)]" />
            </motion.div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
