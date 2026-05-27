import { useEffect, useRef } from 'react';

export default function StarField({ count = 200 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.005 + 0.002,
      phase: Math.random() * Math.PI * 2,
    }));

    // Shooting stars state
    let shootingStars = [];

    const createShootingStar = () => {
      const startX = Math.random() * window.innerWidth;
      const startY = Math.random() * (window.innerHeight * 0.5);
      const angle = (Math.random() * 45 + 15) * (Math.PI / 180); // 15-60 degrees
      const speed = Math.random() * 8 + 5;
      
      shootingStars.push({
        x: startX,
        y: startY,
        len: Math.random() * 80 + 50,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        opacity: 1,
      });
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw static stars
      stars.forEach((s) => {
        const a = 0.3 + 0.7 * Math.abs(Math.sin(time * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 248, 235, ${a * 0.8})`;
        ctx.fill();
      });

      // Draw and update shooting stars
      if (Math.random() < 0.015) { // Increased spawn frequency
        createShootingStar();
      }

      shootingStars = shootingStars.filter(s => s.opacity > 0);
      shootingStars.forEach((s) => {
        ctx.beginPath();
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 2, s.y - s.vy * 2);
        grad.addColorStop(0, `rgba(212, 169, 106, ${s.opacity})`);
        grad.addColorStop(1, 'rgba(212, 169, 106, 0)');
        
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 3, s.y - s.vy * 3);
        ctx.stroke();

        // Update position
        s.x += s.vx;
        s.y += s.vy;
        s.opacity -= 0.01;
      });

      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
}
