import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FRS Retirement Calculator',
  description:
    'Calculate your Florida Retirement System pension or investment plan benefits, and estimate 403(b) contributions needed to reach your retirement income goal.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
