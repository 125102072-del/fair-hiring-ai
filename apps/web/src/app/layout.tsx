import type { Metadata } from 'next';
import { Instrument_Sans, JetBrains_Mono, Newsreader } from 'next/font/google';
import './globals.css';

// Fonts are downloaded at build time and self-hosted: no runtime request to Google.
// Each exposes a distinct source variable, mapped to font-serif/sans/mono in globals.css.
const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  // Variable font: covers weights 400–600 and the optical-size axis (opsz 6–72).
  axes: ['opsz'],
});

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Fair Hiring AI',
  description: 'AI-assisted recruitment. Human-led decisions.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
