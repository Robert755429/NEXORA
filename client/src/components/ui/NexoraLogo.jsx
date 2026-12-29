export default function NexoraLogo({ size = 40, showWordmark = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logo NEXORA"
      >
        <defs>
          <linearGradient id="nexoraReactGrad" x1="18" y1="18" x2="102" y2="102" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="55%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <radialGradient id="nexoraReactCore" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1c1136" />
            <stop offset="100%" stopColor="#07050f" />
          </radialGradient>
        </defs>
        <rect width="120" height="120" rx="28" fill="#07050f" />
        <circle cx="60" cy="60" r="40" stroke="url(#nexoraReactGrad)" strokeWidth="4" />
        <circle cx="66" cy="54" r="35" fill="url(#nexoraReactCore)" />
        <path
          d="M 46 75 V 45 L 74 75 V 45"
          stroke="#f5f3ff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span style={{ fontWeight: 800, letterSpacing: '0.12em', fontSize: `${Math.max(14, size * 0.42)}px` }}>
          NEXORA
        </span>
      )}
    </span>
  );
}
