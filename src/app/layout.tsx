import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tarot Arcana — Trải Bài Tarot 3 Lá',
  description:
    'Trải bài Tarot 3 lá huyền bí (Quá Khứ · Hiện Tại · Tương Lai) với hiệu ứng lật bài 3D, luận giải chuyên sâu theo chủ đề, AI Oracle và nhật ký trải bài.',
  openGraph: {
    title: 'Tarot Arcana — Trải Bài Tarot 3 Lá',
    description:
      'Trải bài Tarot 3 lá huyền bí (Quá Khứ · Hiện Tại · Tương Lai) với hiệu ứng lật bài 3D, luận giải chuyên sâu theo chủ đề, AI Oracle và nhật ký trải bài.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className="dark" lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface font-body-md text-body-md text-on-surface min-h-screen selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
