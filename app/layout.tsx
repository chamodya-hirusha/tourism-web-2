import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';
import WeatherBanner from '@/components/ui/WeatherBanner';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export const metadata: Metadata = {
  title: {
    default: 'CeylonPremium | Luxury Sri Lanka Travel & Vehicle Booking Platform',
    template: '%s | CeylonPremium'
  },
  description: 'Experience premium travel across Sri Lanka. Rent luxury vehicles, book custom chauffeur-driven tours, and discover beautiful tropical destinations with CeylonPremium.',
  keywords: [
    'Sri Lanka travel',
    'luxury vehicle rental Sri Lanka',
    'private chauffeur driver Sri Lanka',
    'Ella tour packages',
    'Galle Fort private tours',
    'Yala leopard safari jeeps',
    'Ceylon tour booking'
  ],
  openGraph: {
    title: 'CeylonPremium | Luxury Sri Lanka Travel & Vehicle Booking Platform',
    description: 'Cinematic, premium tours and luxury vehicle rentals across Sri Lanka.',
    url: 'https://ceylonpremium.com',
    siteName: 'CeylonPremium',
    images: [
      {
        url: '/images/hero.png',
        width: 1200,
        height: 630,
        alt: 'CeylonPremium Travel'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CeylonPremium | Luxury Sri Lanka Travel & Vehicle Booking Platform',
    description: 'Cinematic, premium tours and luxury vehicle rentals across Sri Lanka.',
    images: ['/images/hero.png']
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col selection:bg-sky-200 selection:text-ocean-blue">
        <SmoothScroll>
          {/* Top Live Weather Banner */}
          <WeatherBanner />
          
          {/* Glass-morphic Sticky Navigation Header */}
          <Navbar />
          
          {/* Main App Page View Content */}
          <main className="flex-grow">
            {children}
          </main>
          
          {/* Reusable premium multi-column footer */}
          <Footer />
          
          {/* Floating dynamic sticky WhatsApp button */}
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
