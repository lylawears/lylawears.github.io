import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { useState } from 'react';

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const trendingProducts = products.filter(p => p.tags?.includes('Trending')).slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    if(query) navigate(`/shop?q=${encodeURIComponent(query)}`);
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#FAF8F5] via-[#FDFBF9] to-[#F0EBE1] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 py-24 sm:py-32 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 text-primary tracking-tight">
            Things You'll Actually <br className="hidden md:block"/> Want to Buy.
          </h1>
          <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto font-light">
            Curated beauty, fashion, lifestyle & everyday finds — all in one pretty place.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-xl mx-auto relative shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted" />
            </div>
            <input
              type="text"
              className="block w-full p-4 pl-14 text-primary bg-white rounded-full focus:ring-2 focus:ring-accent focus:outline-none transition-shadow text-lg placeholder:text-muted/60"
              placeholder="Search for skincare, dresses, bags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 bg-charcoal text-white px-6 rounded-full font-medium hover:bg-primary transition-colors">
              Find
            </button>
          </form>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="border-y border-beige bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto no-scrollbar py-4 gap-6 md:justify-center items-center">
            {categories.filter(c => c !== 'All').map(cat => (
              <Link key={cat} to={`/shop?category=${cat}`} className="whitespace-nowrap text-sm font-medium uppercase tracking-wider text-muted hover:text-primary transition-colors">
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Right Now */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl mb-2">Trending Right Now ✨</h2>
            <p className="text-muted">The viral products everyone is obsessed with.</p>
          </div>
          <Link to="/shop?sort=trending" className="hidden md:flex items-center gap-1 font-medium hover:text-muted transition-colors">
            Shop all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* The Edit */}
      <section className="bg-white py-20 border-t border-beige">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl mb-10 text-center">The Edit</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Editorial Card 1 */}
            <Link to="/shop?category=Beauty" className="group block relative aspect-square overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" alt="Beauty" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-wider font-semibold rounded-full text-primary mb-3 inline-block">Beauty</span>
                <h3 className="font-serif text-2xl text-white">5 Products Everyone Is Talking About</h3>
              </div>
            </Link>
            {/* Editorial Card 2 */}
            <Link to="/shop?category=Bags" className="group block relative aspect-square overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80" alt="Bags" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-wider font-semibold rounded-full text-primary mb-3 inline-block">Fashion</span>
                <h3 className="font-serif text-2xl text-white">Your Next Everyday Bag</h3>
              </div>
            </Link>
            {/* Editorial Card 3 */}
            <Link to="/shop?category=Home" className="group block relative aspect-square overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80" alt="Home" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-wider font-semibold rounded-full text-primary mb-3 inline-block">Lifestyle</span>
                <h3 className="font-serif text-2xl text-white">Little Things That Make Your Space Prettier</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}