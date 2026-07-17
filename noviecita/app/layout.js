import './globals.css';
import { Poppins, Dancing_Script } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-dancing',
  display: 'swap',
});

export const metadata = {
  title: 'Un date especial 💕',
  description: 'Una sorpresa hecha con mucho cariño para ti 🌸',
};

export const viewport = {
  themeColor: '#ff6b9d',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${poppins.variable} ${dancing.variable}`}>
      <body>{children}</body>
    </html>
  );
}
