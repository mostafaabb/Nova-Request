import Link from 'next/link';
import { cn } from '@/lib/utils';

export function NovaMark({ className, size = 30 }: { className?: string; size?: number }) {
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-md bg-[hsl(var(--brand-fill))] text-[hsl(var(--brand-ink))]',
        className
      )}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M5 18.5V6.5l14 12v-7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M19 2.5 20 5l2.5 1L20 7l-1 2.5L18 7l-2.5-1L18 5z" fill="currentColor" />
      </svg>
    </span>
  );
}

export function NovaLogo({
  href = '/dashboard',
  className,
  compact = false,
}: {
  href?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-w-0 items-center gap-2.5 rounded-md text-foreground outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
      aria-label="Nova Request home"
    >
      <NovaMark size={30} className="transition-opacity group-hover:opacity-90" />
      {!compact ? (
        <span className="flex min-w-0 items-baseline gap-1">
          <span className="text-[15px] font-bold tracking-[-0.025em]">Nova</span>
          <span className="text-[15px] font-medium tracking-[-0.025em] text-muted-foreground">
            Request
          </span>
        </span>
      ) : null}
    </Link>
  );
}
