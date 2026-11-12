export function LogoMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Rounded green square with a headset silhouette */}
      <rect width="40" height="40" rx="10" fill="#1F3D2B" />
      <circle cx="20" cy="18" r="8" stroke="#F4EEDF" strokeWidth="2.5" fill="none" />
      <path
        d="M12 18v4a2 2 0 0 0 2 2h1M28 18v4a2 2 0 0 1-2 2h-1"
        stroke="#F4EEDF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="11" y="16" width="4" height="6" rx="2" fill="#F4EEDF" />
      <rect x="25" y="16" width="4" height="6" rx="2" fill="#F4EEDF" />
      <path d="M17 28h6" stroke="#F4EEDF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
