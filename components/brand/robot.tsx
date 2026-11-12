export function RobotHeadset({ className, size = 200 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Head */}
      <rect x="40" y="50" width="120" height="100" rx="30" fill="#1F3D2B" />
      {/* Eyes */}
      <circle cx="75" cy="95" r="12" fill="#F4EEDF" />
      <circle cx="125" cy="95" r="12" fill="#F4EEDF" />
      <circle cx="78" cy="93" r="5" fill="#1F3D2B" />
      <circle cx="128" cy="93" r="5" fill="#1F3D2B" />
      {/* Mouth */}
      <path
        d="M80 120 c0 10 40 10 40 0"
        stroke="#F4EEDF"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Antenna */}
      <line x1="100" y1="50" x2="100" y2="30" stroke="#1F3D2B" strokeWidth="3" />
      <circle cx="100" cy="26" r="6" fill="#1F3D2B" />
      {/* Headset band */}
      <path
        d="M35 90 Q35 40 100 38 Q165 40 165 90"
        stroke="#3A6B4C"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Ear cups */}
      <rect x="22" y="80" width="20" height="30" rx="8" fill="#3A6B4C" />
      <rect x="158" y="80" width="20" height="30" rx="8" fill="#3A6B4C" />
      {/* Mic arm */}
      <path
        d="M22 105 Q15 130 45 140"
        stroke="#3A6B4C"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="47" cy="141" r="5" fill="#3A6B4C" />
    </svg>
  );
}

export function RobotWaving({ className, size = 200 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body */}
      <rect x="55" y="120" width="90" height="70" rx="20" fill="#1F3D2B" />
      {/* Head */}
      <rect x="45" y="40" width="110" height="90" rx="28" fill="#1F3D2B" />
      {/* Eyes */}
      <circle cx="77" cy="80" r="11" fill="#F4EEDF" />
      <circle cx="123" cy="80" r="11" fill="#F4EEDF" />
      <circle cx="80" cy="78" r="4.5" fill="#1F3D2B" />
      <circle cx="126" cy="78" r="4.5" fill="#1F3D2B" />
      {/* Smile */}
      <path
        d="M82 105 c0 8 36 8 36 0"
        stroke="#F4EEDF"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Antenna */}
      <line x1="100" y1="40" x2="100" y2="22" stroke="#1F3D2B" strokeWidth="3" />
      <circle cx="100" cy="18" r="5" fill="#1F3D2B" />
      {/* Left arm (resting) */}
      <path
        d="M55 140 Q30 145 28 170"
        stroke="#1F3D2B"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right arm (waving) */}
      <path
        d="M145 135 Q170 115 165 80"
        stroke="#1F3D2B"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      {/* Waving hand */}
      <circle cx="165" cy="75" r="10" fill="#3A6B4C" />
      {/* Feet */}
      <rect x="70" y="185" width="20" height="12" rx="6" fill="#1F3D2B" />
      <rect x="110" y="185" width="20" height="12" rx="6" fill="#1F3D2B" />
    </svg>
  );
}
