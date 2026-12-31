import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AuthProvider } from '@/components/AuthProvider';
import { GamificationProvider } from '@/components/GamificationProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { APP_NAME, INSTITUTE_NAME, THEME_STORAGE_KEY } from '@/lib/constants';

const beVietnam = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: `${APP_NAME} — Kho đề thi Học viện Công nghệ Bưu chính Viễn thông`,
  description: `Nền tảng tổng hợp, tìm kiếm và chia sẻ bộ đề ôn thi các môn học của ${INSTITUTE_NAME} (PTIT).`,
  icons: {
    icon: '/ptit-logo.png',
    apple: '/ptit-logo.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: APP_NAME,
  },
};

const themeInitScript = `
(function () {
  try {
    var key = '${THEME_STORAGE_KEY}';
    var saved = localStorage.getItem(key);
    var mode = (saved === 'dark' || saved === 'light')
      ? saved
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', mode);
    if (mode === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnam.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-hidden antialiased">
        <ThemeProvider>
          <AuthProvider>
            <GamificationProvider>
              <Navbar />
              <main className="flex-1 pb-20 md:pb-0">{children}</main>
              <Footer />
            </GamificationProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
