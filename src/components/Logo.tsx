type LogoProps = {
  className?: string;
  accent?: string;
};

export default function Logo({ className = "h-10 w-10", accent = "#d4a574" }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 18c-6.5 0-12.2 3.2-16.5 7.8-2.8-4.2-7.2-7.2-12.5-8.2-1.4-.3-2.6.9-2.3 2.3 1.2 6.2 4.8 11 9.8 14.2C35.2 40.5 33 48.2 33 56.5 33 75.2 45.2 90 60 98c14.8-8 27-22.8 27-41.5 0-8.3-2.2-16-5.5-22.4 5-3.2 8.6-8 9.8-14.2.3-1.4-.9-2.6-2.3-2.3-5.3 1-9.7 4-12.5 8.2C72.2 21.2 66.5 18 60 18Z"
        fill="currentColor"
      />
      <path
        d="M48 58c0-4.4 2.7-7 6-7s6 2.6 6 7"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M60 68c-3.5 0-6 2.2-6 4.5S56.5 77 60 77s6-2.2 6-4.5S63.5 68 60 68Z"
        fill={accent}
      />
      <path
        d="M44 52c-1.8-3.5-1.2-7.2 1.5-9.2M76 52c1.8-3.5 1.2-7.2-1.5-9.2"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
