import { useId } from "react";

/** The folded M of public/icon.svg without its dark square. The name of the link around it is read out instead. */
export function Logo({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="10 15 44 34" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}a`} x1="10" y1="15" x2="32" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#eef1f6" />
          <stop offset="1" stopColor="#9aa6b8" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="54" y1="49" x2="43" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7cf2d4" />
          <stop offset="1" stopColor="#35b99c" />
        </linearGradient>
      </defs>
      <path d="M10 49V26L21 35V49z" fill="#eef1f6" />
      <path d="M54 49V26L43 35V49z" fill={`url(#${id}b)`} />
      <path d="M10 15L32 33.5V46L10 27.5z" fill={`url(#${id}a)`} />
      <path d="M54 15L32 33.5V46L54 27.5z" fill="#7cf2d4" />
    </svg>
  );
}
