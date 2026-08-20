import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ShoppingBag } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-primary whitespace-nowrap flex-shrink-0">
          Lyla Wears
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/shop?category=Makeup" className="text-sm font-medium hover:text-muted transition-colors">Makeup</Link>
          <Link to="/shop?category=Skincare" className="text-sm font-medium hover:text-muted transition-colors">Skincare</Link>
          <Link to="/about" className="text-sm font-medium hover:text-muted transition-colors">About</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-beige rounded-full py-1.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-muted w-48 transition-all focus:w-64"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary">
              <Search className="w-4 h-4" />
            </button>
          </form>
          {/* Primary CTA — a real button, not a text link, since this is the
              single most important click on the site */}
          <Link
            to="/shop"
            className="flex items-center gap-1.5 bg-charcoal text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-primary transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Shop Now
          </Link>
        </div>

        {/* Mobile: Shop button always visible next to hamburger, so it never
            requires opening the menu */}
        <div className="md:hidden flex items-center gap-2">
          <Link
            to="/shop"
            className="flex items-center gap-1.5 bg-charcoal text-white text-xs font-medium px-3 py-2 rounded-full"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Shop
          </Link>
          <button className="p-2 -mr-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 w-full bg-white border-b border-beige p-4 shadow-lg">
          <form onSubmit={handleSearch} className="relative mb-6">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-background border border-beige rounded-full py-3 pl-4 pr-10 text-sm focus:outline-none"
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-muted">
              <Search className="w-5 h-5" />
            </button>
          </form>
          <div className="flex flex-col gap-4">
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">Shop All</Link>
            <Link to="/shop?category=Makeup" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">Makeup</Link>
            <Link to="/shop?category=Skincare" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">Skincare</Link>
            <Link to="/shop?category=Bags" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">Bags</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">About</Link>
          </div>
        </div>
      )}
    </header>
  );
}