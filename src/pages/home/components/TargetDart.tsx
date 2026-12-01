import type { LucideProps } from 'lucide-react';

export default function TargetDart(props: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M11 3.5a9 9 0 1 0 9.5 9.5M11 7.5a5 5 0 1 0 5.5 5.5" />
      <circle cx="11.5" cy="12.5" r="1.5" />
      <path d="m11.5 12.5 8-8M17.5 6.5V3.8L21 1v3.5h3L21 8h-3.5" />
    </svg>
  );
}
