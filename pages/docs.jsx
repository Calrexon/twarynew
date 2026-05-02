import Head from "next/head";
import { motion } from "framer-motion";
import NavBar from "../components/NavBar";
import Ticker from "../components/Ticker";
import Footer from "../components/Footer";
import TwaryDocs from "./docs-api.mdx";

export default function Docs() {
  return (
    <>
      <Head>
        <title>Documentation — TwaryAPI</title>
        <meta name="description" content="Documentation for all TwaryAPI endpoints" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <NavBar />
      
      <main>
        <Ticker />

        <div className="mascot-container">
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 5,
              ease: "easeInOut"
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/pixie/pix5.png" 
              alt="pixie mascot" 
              style={{ width: 120, filter: 'drop-shadow(5px 5px 0 #000)' }} 
            />
          </motion.div>
        </div>

        {/* MDX Content wrapper */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}
        >
          <div className="prose prose-slate max-w-none lg:prose-lg" style={{ 
            background: '#fff',
            border: '3px solid #000',
            borderRadius: 14,
            boxShadow: '6px 6px 0 #000',
            padding: '2rem',
          }}>
            <TwaryDocs />
          </div>
        </motion.section>

        <Footer />
      </main>
    </>
  );
}