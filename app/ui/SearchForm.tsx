'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [author, setAuthor] = useState(searchParams.get('author') || '');
  const [type, setType] = useState(searchParams.get('type') || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    
    if (search) params.set('search', search);
    if (author) params.set('author', author);
    if (type) params.set('type', type);
    
    router.push(`/?${params.toString()}`);
  };

  const clearAll = () => {
    setSearch('');
    setAuthor('');
    setType('');
    router.push('/');
  };

  return (
    <section className="bg-white p-4 rounded shadow mb-6">
      <h1 className="text-xl font-semibold mb-4">🔍 Search Books</h1>
      <form onSubmit={handleSearch}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            placeholder="Search by title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
          <input
            type="text"
            placeholder="Author name..."
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
          <input
            type="text"
            placeholder="Book type/genre..."
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
        </div>
        <div className="flex flex-col sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={clearAll}
            className="px-4 py-2 bg-gray-200 text-sm rounded hover:bg-gray-300"
          >
            Clear All
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
          >
            Search Books
          </button>
        </div>
      </form>
    </section>
  );
}
