import type { Metadata } from 'next';
import './globals.css';
import { GradeCentralProvider } from '@/lib/store';
import { AppLayout } from '@/components/app-layout';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'GradeCentral',
  description: 'Manage student grades and calculate subject averages.',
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <GradeCentralProvider>
          <AppLayout>{children}</AppLayout>
          <Toaster />
        </GradeCentralProvider>
      </body>
    </html>
  );
}
