import React, { useState } from 'react';
import api from '../api';

export const Archives: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      // Memory search endpoint expecting GET with query param or POST. 
      // Let's assume POST /memory/search with JSON { query: "..." } based on earlier implementation, 
      // wait, the backend vector_store.py API was `GET /api/memory/search?query=...`
      const res = await api.get('/memory/search', { params: { query } });
      setResults(res.data.results || []);
    } catch (e) {
      console.error("Search failed", e);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <main className="flex-1 p-margin-mobile md:p-margin-desktop w-full max-w-container-max mx-auto flex flex-col gap-stack-gap-lg md:ml-64 overflow-y-auto h-screen">
      <header className="flex flex-col gap-stack-gap-sm mb-4">
        <h2 className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface flex items-center gap-3">
          <span className="material-symbols-outlined text-4xl text-secondary">folder_open</span>
          Memory Archives
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Search your vectorized past reflections, decisions, and knowledge.
        </p>
      </header>

      <form onSubmit={handleSearch} className="relative max-w-3xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search memory (e.g. 'What blockers did I face last week?')"
          className="w-full bg-surface-container-low border border-white/10 rounded-full py-4 pl-12 pr-32 text-on-surface font-body-md focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-all shadow-lg"
        />
        <button 
          type="submit"
          disabled={isSearching}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-tertiary/20 text-tertiary hover:bg-tertiary/30 px-6 py-2 rounded-full font-label-md transition-colors"
        >
          {isSearching ? '...' : 'Query Vector DB'}
        </button>
      </form>

      <div className="flex flex-col gap-4 max-w-3xl mt-4">
        {results.length > 0 ? (
          results.map((res, i) => (
            <div key={i} className="glass-panel rounded-xl p-6 border border-white/5 hover:border-tertiary/30 transition-colors">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-tertiary mt-1">description</span>
                <div>
                  <p className="font-body-md text-body-md text-on-surface">{res.content || res}</p>
                  {/* If ChromaDB returns distances/metadata */}
                  {res.distance && (
                    <span className="inline-block mt-3 bg-surface-container px-2 py-1 rounded text-[11px] font-code text-on-surface-variant">
                      Similarity Distance: {res.distance.toFixed(4)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          !isSearching && query && (
             <p className="text-on-surface-variant italic">No relevant memories found in Vector Storage.</p>
          )
        )}
      </div>
    </main>
  );
};
