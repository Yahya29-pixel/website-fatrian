interface MonogramFRProps {
  variant?: 'navy' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MonogramFR({
  variant = 'navy',
  size = 'md',
  className = '',
}: MonogramFRProps) {
  const dimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-20 h-20' : 'w-10 h-10';
  const bgFill = variant === 'navy' ? '#0B2545' : '#FFFFFF';
  const letterFill = variant === 'navy' ? '#FFFFFF' : '#0B2545';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="10" fill={bgFill} />
      <path
        d="M15 17H33V22H21V29.5H31V34.5H21V45H15V17ZM36 17H47C52.2 17 55.5 20 55.5 24.8C55.5 28.5 53.5 31.1 50.3 32L56 45H49.4L44.4 33.2H42V45H36V17ZM42 22V28.8H46.5C48.7 28.8 50.1 27.6 50.1 25.4C50.1 23.2 48.7 22 46.5 22H42Z"
        fill={letterFill}
      />
      <rect x="15" y="48.5" width="41" height="2.5" rx="1.25" fill="#13A89E" />
    </svg>
  );
}
