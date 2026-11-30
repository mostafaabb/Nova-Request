import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AuthProviders } from '@/components/auth/AuthProviders';

const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono' });

const themeScript = `
(function () {
  try {
    document.documentElement.classList.add('dark');
    document.documentElement.dataset.theme = 'dark';
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export const metadata: Metadata = {
  title: {
    default: 'Nova Request — API workspace',
    template: '%s · Nova Request',
  },
  description:
    'A focused API testing workspace for building requests, managing collections and environments, and inspecting responses.',
  applicationName: 'Nova Request',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0c10' },
    { media: '(prefers-color-scheme: light)', color: '#f5f6f9' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`font-sans ${jetbrainsMono.variable}`}>
        <ThemeProvider>
          <AuthProviders>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 3600,
                style: {
                  background: 'hsl(var(--surface-2))',
                  color: 'hsl(var(--foreground))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                  boxShadow: '0 16px 48px -16px hsl(0 0% 0% / 0.6)',
                  fontSize: '13px',
                  padding: '10px 14px',
                },
                success: {
                  iconTheme: { primary: 'hsl(var(--success))', secondary: 'hsl(var(--surface-2))' },
                },
                error: {
                  iconTheme: { primary: 'hsl(var(--destructive))', secondary: 'hsl(var(--surface-2))' },
                },
              }}
            />
          </AuthProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}