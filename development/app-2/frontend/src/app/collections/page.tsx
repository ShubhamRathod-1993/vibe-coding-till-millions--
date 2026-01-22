'use client';
import { useEffect } from 'react';
import { useCollectionStore } from '@/store/collectionStore';
import Link from 'next/link';

export default function Collections() {
  const { collections, loading, error, fetchCollections } = useCollectionStore();
  
  useEffect(() => {
    fetchCollections();
  }, [fetchCollections]);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  
  return (
    <div>
      <h1>Collections</h1>
      <Link href="/collections/create">Create Collection</Link>
      <div>
        {collections.map((collection) => (
          <div key={collection.id}>
            <h2>{collection.name}</h2>
            <p>{collection.description}</p>
            <Link href={`/collections/${collection.id}`}>View Collection</Link>
          </div>
        ))}
      </div>
    </div>
  );
}