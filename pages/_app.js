import '../styles/globals.css'
import { Toaster } from 'react-hot-toast'
import Head from 'next/head'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }) {
  const router = useRouter()
  
  const title = "TwaryAPI - Free Fun APIs: Jokes, Pickup Lines, Bible, Slap Images & More"
  const description = "Lightweight and free APIs for developers: random jokes, pickup lines (gombal), bible verses, slap/hug/kiss images. No API key needed, just call and get JSON response instantly."
  const siteUrl = "https://twaryapix.vercel.app"
  const ogImage = `${siteUrl}/og-image.jpg`

  // Dynamic title per page
  const pageTitle = pageProps?.title 
    ? `${pageProps.title} - TwaryAPI` 
    : title

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="author" content="TwaryAPI" />
        <meta name="language" content="English" />
        
        {/* Open Graph / Facebook / WA */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}${router.asPath}`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="TwaryAPI" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@twaryapi" />
        <meta name="twitter:url" content={`${siteUrl}${router.asPath}`} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={`${siteUrl}${router.asPath}`} />
        
        {/* Keywords */}
        <meta name="keywords" content="free api, rest api, jokes api, pickup lines api, gombal api, bible verses api, slap image generator, meme api, fun api, no auth api, twaryapi, api for developers, sholat api, random image api" />
        
        {/* Additional SEO */}
        <meta name="theme-color" content="#6366f1" />
        <meta name="application-name" content="TwaryAPI" />
        
        {/* Favicon */}
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        
        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "TwaryAPI",
              "alternateName": "Twary API",
              "url": siteUrl,
              "description": description,
              "inLanguage": "en",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": `${siteUrl}/search?q={search_term_string}`
                },
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </Head>

      <Toaster 
        position="top-right" 
        reverseOrder={false}
        toastOptions={{
          style: {
            background: '#1f2937',
            color: '#f9fafb',
            borderRadius: '12px',
          },
        }}
      />
      <Component {...pageProps} />
    </>
  )
}