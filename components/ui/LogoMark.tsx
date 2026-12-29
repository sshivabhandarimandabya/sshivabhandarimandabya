export default function LogoMark({
  className = "h-7 w-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#C6FF45" />
      <path
        d="M12.6 9.5H8.8v13h3.8M19.4 9.5h3.8v13h-3.8"
        fill="none"
        stroke="#08090C"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.5" fill="#08090C" />
    </svg>
  );
}
