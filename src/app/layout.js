import { Pixelify_Sans, Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Providers from './providers';

export const metadata = {
  title: 'Dzaki Ikbaar | Software & Front-End AI Engineer',
  description:
    'Portfolio of Dzaki Ikbaar Fadhilah Rizky: Software Engineer, Front-End AI Engineer, and Software Engineering student at IPB University.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

const pixelify = Pixelify_Sans({
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${pixelify.variable} ${plusJakarta.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
