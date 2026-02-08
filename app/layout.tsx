import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'Dr. Maya Reynolds, PsyD - Therapy for Anxiety, Trauma & Burnout | Santa Monica',
  description: 'Licensed clinical psychologist in Santa Monica, CA specializing in anxiety, panic, trauma, and burnout therapy. Warm, collaborative therapy for high-achieving adults.',
  keywords: 'therapist Santa Monica, anxiety therapy, trauma therapy, EMDR, burnout therapy, clinical psychologist California',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
