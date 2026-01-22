'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      fetchResults(q);
    }
  }, []);
  
  const fetchResults = async (searchQuery) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/recipes/search?q=${searchQuery}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error('Failed to fetch search results');
    } finally {
      setLoading(false);
    }
  };
  
  const handleSearch = (e) => {
    e.preventDefault();
    router.push(`/search?q=${query}`);
    fetchResults(query);
  };
  
  return (
    <div>
      <h1>Search Recipes</h1>
      <form onSubmit={handleSearch}>
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search recipes" />
        <button type="submit">Search</button>
      </form>
      {loading && <div>Loading...</div>}
      <div>
        {results.map((recipe) => (
          <div key={recipe.id}>
            <h2>{recipe.title}</h2>
            <p>{recipe.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}