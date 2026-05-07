import '../styles/globals.css'
import { Toaster } from 'react-hot-toast'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { DefaultSeo, NextSeo } from 'next-seo'
import { useEffect } from 'react'

// Default SEO Configuration
const DEFAULT_SEO = {
  title: 'Twaryapi - Jokes, Rizz Lines & Image Fun Generator',
  description: 'Your ultimate fun destination! Get hilarious jokes, smooth rizz lines, random memes, and fun image generators. Updated daily with fresh content to keep you entertained!',
  canonical: 'https://twaryapix.vercel.app/',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://twaryapix.vercel.app/',
    siteName: 'Twaryapi',
    title: 'Twaryapi - Jokes, Rizz Lines & Image Fun Generator',
    description: 'Your ultimate fun destination! Get hilarious jokes, smooth rizz lines, random memes, and fun image generators. Updated daily with fresh content!',
    images: [
      {
        url: 'https://dc.missuo.ru/file/1501763113442087002',
        width: 1200,
        height: 630,
        alt: 'Twaryapi - Fun Content Generator',
      }
    ],
  },
  twitter: {
    handle: '@therealrein_',
    site: '@therealrein_',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'keywords',
      content: 'jokes generator, rizz lines, funny content, meme generator, image fun, random jokes, pickup lines, fun api, entertainment, humor, dad jokes, clean jokes'
    },
    {
      name: 'author',
      content: 'Natan'
    },
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1.0'
    },
    {
      name: 'robots',
      content: 'index, follow'
    },
    {
      name: 'googlebot',
      content: 'index, follow'
    },
    {
      name: 'rating',
      content: 'General'
    },
    {
      name: 'revisit-after',
      content: '1 days'
    }
  ],
  additionalLinkTags: [
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: '/favicon/apple-touch-icon.png'
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: '/favicon/favicon-32x32.png'
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: '/favicon/favicon-16x16.png'
    },
    {
      rel: 'manifest',
      href: '/favicon/site.webmanifest'
    },
    {
      rel: 'shortcut icon',
      href: '/favicon/favicon.ico'
    },
    {
      rel: 'canonical',
      href: 'https://twaryapix.vercel.app/'
    }
  ]
};

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Structured data for rich results
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FunHub',
    description: 'Your ultimate fun destination! Get hilarious jokes, smooth rizz lines, random memes, and fun image generators.',
    url: 'https://twaryapix.vercel.app/',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    author: {
      '@type': 'Organization',
      name: 'Natan',
      url: 'https://github.com/Natan'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '1250'
    }
  };

  // Track page views for analytics (optional)
  useEffect(() => {
    const handleRouteChange = (url) => {
      // Add your analytics here (Google Analytics, etc.)
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', 'YOUR-GA-ID', {
          page_path: url,
        });
      }
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      <DefaultSeo {...DEFAULT_SEO} />
      
      <Head>
        {/* Primary Meta Tags */}
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Preconnect to API domains for faster loading */}
        <link rel="preconnect" href="https://apitwary.sytes.net" />
        <link rel="dns-prefetch" href="https://apitwary.sytes.net" />

        {/* PWA Related */}
        <meta name="theme-color" content="#6C5CE7" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Twaryapi" />
        
        {/* Language & Region */}
        <meta httpEquiv="content-language" content="en" />
        <meta name="language" content="English" />
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="United States" />
      </Head>

      <Toaster 
        position="top-right" 
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            fontSize: '16px',
          },
          success: {
            iconTheme: {
              primary: '#6C5CE7',
              secondary: '#fff',
            },
          },
        }}
      />
      
      {/* Schema.org BreadcrumbList for navigation */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://twaryapix.vercel.app/'
              }
            ]
          })
        }}
      />

      <Component {...pageProps} />
    </>
  )
}