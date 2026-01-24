import React from 'react';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Memecoin - The Future of Meme Economy</title>
        <meta name="description" content="Join the meme revolution with Memecoin - the next generation of meme economy with real utility and community power" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#3f308a" />
        
        {/* Open Graph / Social Media Meta Tags */}
        <meta property="og:title" content="Memecoin - The Future of Meme Economy" />
        <meta property="og:description" content="Join the meme revolution with Memecoin - the next generation of meme economy with real utility and community power" />
        <meta property="og:url" content="https://memecoin.example.com" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Memecoin - The Future of Meme Economy" />
        <meta name="twitter:description" content="Join the meme revolution with Memecoin - the next generation of meme economy with real utility and community power" />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet" />
      </Head>
      
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;