import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'safetyPT — ХАБЭА-н хэрэгслийн төрөлжсөн дэлгүүр',
  description:
    'Хөдөлмөрийн аюулгүй байдал, эрүүл ахуйн (ХАБЭА) хамгаалах хэрэгсэл, ажлын хувцас, гал унтраах багаж, цацруулагч хэрэгсэл.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
