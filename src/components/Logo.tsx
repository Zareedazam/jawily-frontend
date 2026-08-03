type LogoProps = {
  className?: string;
};

/**
 * Bull Hide mark — bull head in three-quarter profile with flame-like
 * speed streaks. Solid silhouette; inherits currentColor.
 */
export default function Logo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Speed streaks */}
      <path d="M40 44L6 26l9 20L2 54l22 11L8 80l26 5-12 18 18-8-6 16 14-11z" />
      {/* Left horn */}
      <path d="M54 50C50 34 54 18 66 6c1.6-1.6 4.2.2 3.8 2.4C68 24 70 38 76 48L54 50z" />
      {/* Right horn */}
      <path d="M84 42c10-12 28-18 42-14 2.2.6 2.8 3.4.8 4.6-10 6-18 14-22 24L84 42z" />
      {/* Head */}
      <path d="M54 50c10-8 24-10 36-4 8 4 14 12 16 22 2 8-1 16-7 22-4 4-10 7-15 9-5 2-9 6-11 12-1 2.4-4.4 2.8-5.6.4-4-8-4-18 0-26 2-5 2-11-2-15-3-3-8-4-13-2-2 .6-3.6-1-3.2-2.8C51 58 51 53 54 50z" />
      {/* Snout */}
      <path d="M92 70c8 2 16 8 18 15 1 3.2-1.4 6-4.6 5.4-6-1-12-5-16-9-2.4-2.4-2.2-6.4.6-8.6 0 0 1.2-1.8 2-2.8z" />
      {/* Brow / eye suggestion */}
      <path d="M70 58c4-1 8 0 11 3 1.2 1.2-.2 3-1.8 2.4-3-1.2-6-1.4-9-.4-1.4.6-2.4-.8-1.6-2.2.4-.8.8-2 1.4-2.8z" />
    </svg>
  );
}
