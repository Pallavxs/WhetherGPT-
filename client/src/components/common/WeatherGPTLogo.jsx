export function WeatherGPTIcon({ className = 'h-9 w-9' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="10" fill="#0EA5E9" />
      <circle cx="25.5" cy="14.5" r="4.5" fill="#FACC15" />
      <path
        d="M25.5 7.2V8.6M32.8 14.5H31.4M30.7 9.3L29.7 10.3M20.3 9.3L21.3 10.3M30.7 19.7L29.7 18.7"
        stroke="#FACC15"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12.5 28.5H26.5C29.2614 28.5 31.5 26.2614 31.5 23.5C31.5 20.9804 29.6365 18.8957 27.2102 18.5504C26.3515 15.6301 23.6502 13.5 20.45 13.5C16.5564 13.5 13.4 16.6564 13.4 20.55C13.4 20.7501 13.4083 20.9482 13.4247 21.144C10.9403 21.4888 9 23.6213 9 26.2C9 27.4703 10.0297 28.5 11.3 28.5H12.5Z"
        fill="#0EA5E9"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WeatherGPTLogo({ showText = true, size = 'md', className = '' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <WeatherGPTIcon className={`${iconSize} shrink-0`} />
      {showText && (
        <span
          className={`font-display ${textSize} font-bold tracking-tight text-[#0B1C30]`}
        >
          WeatherGPT
        </span>
      )}
    </div>
  );
}
