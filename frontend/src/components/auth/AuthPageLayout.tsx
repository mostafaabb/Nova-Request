import Link from 'next/link';
import { FolderKanban, Globe2, History } from 'lucide-react';
import { NovaLogo, NovaMark } from '@/components/brand/NovaLogo';

interface AuthPageLayoutProps {
  eyebrow?: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
  mobileTagline?: string;
}

export function AuthPageLayout({
  eyebrow = 'Nova Request',
  title,
  description,
  children,
  footer,
}: AuthPageLayoutProps) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] bg-surface text-foreground">
      <header className="flex h-16 items-center justify-between border-b border-border px-5 sm:px-8">
        <NovaLogo href="/dashboard" />
      </header>

      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <main className="flex min-w-0 flex-col px-5 sm:px-10">
          <div className="grid flex-1 items-center py-12 lg:py-14">
            <div className="mx-auto w-full max-w-[24rem]">
              <div className="mb-7">
                <p className="mb-3 border-l-2 border-primary pl-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                  {eyebrow}
                </p>
                <h1 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.045em] sm:text-[34px]">
                  {title}
                </h1>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>

              {children}

              <div className="mt-7 border-t border-border pt-5 text-sm text-muted-foreground">
                {footer}
              </div>
            </div>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border py-4 text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Nova Request</span>
            <Link
              href="/auth/register"
              className="rounded-sm underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary"
            >
              API workspace
            </Link>
          </footer>
        </main>

        <aside className="nova-auth-aside hidden items-center justify-center border-l border-border px-12 py-10 lg:flex xl:px-16">
          <div className="relative w-full max-w-[31rem]">
            <div className="nova-auth-emblem mb-9 flex h-[14rem] items-center justify-center overflow-hidden rounded-lg border">
              <NovaMark size={88} className="z-10 rounded-lg" />
            </div>
            <h2 className="text-[26px] font-semibold tracking-[-0.035em]">Your API workspace</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Build requests, inspect responses, and keep your API work organized in one place.
            </p>
            <ul className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-4">
              {[
                { icon: FolderKanban, label: 'Collections' },
                { icon: Globe2, label: 'Environments' },
                { icon: History, label: 'History' },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
