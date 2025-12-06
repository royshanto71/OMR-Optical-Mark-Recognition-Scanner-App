import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/header';
import './globals.css';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'OMR Scan Pro',
  description: 'Scan OMR sheets, analyze responses, and view results.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("min-h-screen bg-background font-body antialiased")}>
        <div className="relative flex min-h-dvh flex-col">
          <div className="fixed top-0 left-0 z-[-1] h-full w-full bg-cover bg-center bg-no-repeat" />
            <Header />
            <main className="flex-1">{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
