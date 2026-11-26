/**
 * Studio mark.
 *
 * A gauge: a 240 degree arc, a needle, and the pivot it turns on. It reads as
 * a measuring instrument rather than a badge, and it holds together down to
 * 16px, which is why the same geometry serves the header, the footer and the
 * favicon.
 */
export default function Mark({
  size = 24,
  className = "",
  accent = true,
}: {
  size?: number;
  className?: string;
  accent?: boolean;
}) {
  const needle = accent ? "var(--color-accent)" : "currentColor";
  const frame = accent ? "var(--color-paper)" : "currentColor";

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.64 16.25A8.5 8.5 0 1 1 19.36 16.25"
        stroke={frame}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M12 12 16.25 4.64"
        stroke={needle}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.6" fill={needle} />
    </svg>
  );
}
