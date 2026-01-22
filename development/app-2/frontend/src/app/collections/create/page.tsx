'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCollectionStore } from '@/store/collectionStore';

export default function CreateCollection() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const router = useRouter();
  const { createCollection } = useCollectionStore();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createCollection({ name, description, isPublic });
    router.push('/collections');
  };
  
  return (
    <div>
      <h1>Create Collection</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
        <label>
          <input type="checkbox" checked={isPublic} onChange={(e) => setIsPublic(e.target.checked)} />
          Public
        </label>
        <button type="submit">Create Collection</button>
      </form>
    </div>
  );
}