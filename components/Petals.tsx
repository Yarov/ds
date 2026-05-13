type PetalsProps = {
  className?: string;
  density?: "low" | "medium" | "high";
};

const positions = {
  low: [
    { top: "5%", left: "8%", size: 28, rot: -20, delay: 0 },
    { top: "12%", left: "85%", size: 36, rot: 15, delay: 2 },
    { top: "70%", left: "5%", size: 24, rot: 30, delay: 4 },
  ],
  medium: [
    { top: "3%", left: "5%", size: 32, rot: -25, delay: 0 },
    { top: "8%", left: "22%", size: 22, rot: 10, delay: 1.5 },
    { top: "15%", left: "40%", size: 28, rot: -10, delay: 3 },
    { top: "5%", left: "65%", size: 36, rot: 20, delay: 2 },
    { top: "12%", left: "82%", size: 26, rot: -15, delay: 4 },
    { top: "60%", left: "4%", size: 30, rot: 35, delay: 1 },
    { top: "75%", left: "92%", size: 22, rot: -30, delay: 3.5 },
  ],
  high: [
    { top: "2%", left: "5%", size: 32, rot: -25, delay: 0 },
    { top: "5%", left: "18%", size: 22, rot: 10, delay: 1 },
    { top: "10%", left: "30%", size: 28, rot: -10, delay: 2 },
    { top: "3%", left: "50%", size: 24, rot: 15, delay: 3 },
    { top: "8%", left: "65%", size: 32, rot: -20, delay: 1.5 },
    { top: "14%", left: "78%", size: 26, rot: 25, delay: 0.5 },
    { top: "6%", left: "90%", size: 30, rot: -15, delay: 2.5 },
    { top: "40%", left: "2%", size: 22, rot: 40, delay: 3.5 },
    { top: "65%", left: "8%", size: 28, rot: -30, delay: 1 },
    { top: "55%", left: "94%", size: 24, rot: 20, delay: 4 },
    { top: "80%", left: "88%", size: 30, rot: -25, delay: 2 },
  ],
};

export function Petals({ className = "", density = "medium" }: PetalsProps) {
  const items = positions[density];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {items.map((p, i) => (
        <div
          key={i}
          className="petal-float absolute"
          style={{
            top: p.top,
            left: p.left,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rot}deg)`,
          }}
        >
          <Petal size={p.size} />
        </div>
      ))}
    </div>
  );
}

function Petal({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 4 Q32 14 32 24 Q28 36 20 36 Q12 36 8 24 Q8 14 20 4 Z"
        fill="url(#petalGrad)"
        opacity="0.85"
      />
      <defs>
        <radialGradient id="petalGrad" cx="35%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#fdf5f6" />
          <stop offset="60%" stopColor="#f9d0d6" />
          <stop offset="100%" stopColor="#e89aa4" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}
