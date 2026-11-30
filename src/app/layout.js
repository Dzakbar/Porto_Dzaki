import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Providers from './providers';

export const metadata = {
  title: 'Dzaki Ikbaar — Software & Front-End AI Engineer',
  description:
    'Portfolio of Dzaki Ikbaar Fadhilah Rizky — Software Engineer, Front-End AI Engineer, and Software Engineering student at IPB University.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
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
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
