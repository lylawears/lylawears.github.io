import { useSearchParams } from 'react-router-dom';
import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { Filter } from 'lucide-react';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  
  const currentCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('q') || '';
  const currentSort = searchParams.get('sort') || 'recommended';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (currentCategory !== 'All') {
      result = result.filter(p => p.category === currentCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    switch(currentSort) {
      case 'price-low': result.sort((a,b) => a.price - b.price); break;
      case 'price-high': result.sort((a,b) => b.price - a.price); break;
      case 'rating': result.sort((a,b) => b.rating - a.rating); break;
      case 'trending': result.sort((a,b) => (b.tags?.includes('Trending') ? 1 : 0) - (a.tags?.includes('Trending') ? 1 : 0)); break;
    }

    return result;
  }, [currentCategory, searchQuery, currentSort]);

  const setParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'All' || value === '') newParams.delete(key);
    else newParams.set(key, value);
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-10">
      
      {/* Sidebar Filters */}
      <aside className={`md:w-64 flex-shrink-0 ${isMobileFilterOpen ? 'block' : 'hidden'} md:block`}>
        <div className="sticky top-24">
          <h2 className="font-serif text-2xl mb-6">Shop By</h2>
          
          <div className="mb-8">
            <h3 className="font-medium uppercase tracking-wider text-xs mb-4 text-muted">Category</h3>
            <div className="space-y-3">
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="category" 
                    checked={currentCategory === cat}
                    onChange={() => setParam('category', cat)}
                    className="accent-charcoal w-4 h-4"
                  />
                  <span className={`text-sm ${currentCategory === cat ? 'font-medium' : 'text-muted group-hover:text-primary'}`}>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-medium uppercase tracking-wider text-xs mb-4 text-muted">Sort By</h3>
            <select 
              value={currentSort}
              onChange={(e) => setParam('sort', e.target.value)}
              className="w-full border-beige bg-transparent border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-muted"
            >
              <option value="recommended">Recommended</option>
              <option value="trending">Trending</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl mb-2">
              {searchQuery ? `Search: "${searchQuery}"` : (currentCategory === 'All' ? 'All Products' : currentCategory)}
            </h1>
            <p className="text-muted text-sm">{filteredProducts.length} items found</p>
          </div>
          <button 
            className="md:hidden flex items-center gap-2 bg-white border border-beige px-4 py-2 rounded-full text-sm font-medium shadow-sm"
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
          >
            <Filter className="w-4 h-4"/> Filter
          </button>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl border border-beige border-dashed">
            <h3 className="font-serif text-2xl mb-2">Nothing found yet ✨</h3>
            <p className="text-muted">Try adjusting your filters or searching for something else.</p>
            <button 
              onClick={() => setSearchParams({})}
              className="mt-6 px-6 py-3 bg-charcoal text-white rounded-full text-sm font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}