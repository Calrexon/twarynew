import '../styles/globals.css'
import { Toaster } from 'react-hot-toast'
import Head from 'next/head'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <link rel="icon" href="https://dc.missuo.ru/file/1492362335170592799" />
      </Head>

      <Toaster position="top-right" reverseOrder={false} />
      <Component {...pageProps} />
    </>
  )
}