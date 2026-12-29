// The JS icon and name. The name takes its color from the text around it,
// so it works in both light and dark mode.
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-logo text-lg">
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-8 shrink-0">
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#5b8cff" />
            <stop offset="1" stopColor="#2fe3cf" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#logo-gradient)" />
        <path
          d="M22.25 13V38A9 9 0 0 1 13.25 47H7.25M54.25 17H40.75A6.5 6.5 0 0 0 40.75 30H44.25A8.5 8.5 0 0 1 44.25 47H31.25"
          fill="none"
          stroke="#04121c"
          strokeWidth="8"
        />
      </svg>
      {/* Phones only have room for the icon. Screen readers still get the name. */}
      <span className="whitespace-nowrap max-sm:sr-only">Josh Smith</span>
    </span>
  );
}
