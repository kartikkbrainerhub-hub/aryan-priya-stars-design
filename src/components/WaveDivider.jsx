export default function WaveDivider({ flip = false, color = '#0e0e22', className = '' }) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${className}`}
      style={{ transform: flip ? 'rotate(180deg)' : 'none' }}
    >
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: '60px' }}
      >
        <path
          d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

export function CurvedDivider({ color = '#0e0e22', flip = false }) {
  return (
    <div
      className="w-full overflow-hidden leading-[0]"
      style={{ transform: flip ? 'rotate(180deg)' : 'none' }}
    >
      <svg
        viewBox="0 0 1440 100"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: '70px' }}
      >
        <ellipse cx="720" cy="100" rx="900" ry="100" fill={color} />
      </svg>
    </div>
  );
}
