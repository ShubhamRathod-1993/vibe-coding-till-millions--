import React from 'react';
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Memecoin Landing Page</title>
        <meta name="description" content="Memecoin landing page" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-cyan-500 text-white flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">🐕 MEMECOIN</h1>
          <p className="text-2xl mb-8">The next generation of meme economy</p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition">
            Join Now
          </button>
        </div>
      </div>
    </>
  );
}
}