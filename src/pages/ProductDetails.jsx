import { useParams, Navigate, Link } from 'react-router-dom';
import { ExternalLink, Star, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) return <Navigate to="/shop" />;

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted mb-8">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to={`/shop?category=${product.category}`} className="hover:text-primary">{product.category}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-primary line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: Image gallery */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm aspect-[4/5] md:sticky md:top-24">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Details */}
        <div className="py-4">
          {product.tags?.[0] && (
            <span className="inline-block bg-accent/30 px-3 py-1 text-xs uppercase tracking-wider font-semibold rounded-full text-charcoal mb-4">
              {product.tags[0]}
            </span>
          )}
          <h2 className="text-sm font-medium text-muted uppercase tracking-widest mb-2">{product.brand}</h2>
          <h1 className="font-serif text-4xl lg:text-5xl leading-tight mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center text-sm font-medium">
              <Star className="w-4 h-4 fill-accent text-accent mr-1" />
              {product.rating} <span className="text-muted ml-1 font-normal">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 mb-8">
            <span className="text-3xl font-serif">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="text-muted text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <a 
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-charcoal text-white py-4 rounded-full text-lg font-medium hover:bg-primary transition-all hover:shadow-lg hover:-translate-y-0.5 mb-10"
          >
            Shop Now <ExternalLink className="w-5 h-5" />
          </a>

          <div className="border-t border-beige pt-8">
            <h3 className="font-serif text-2xl mb-4">Why We Like It</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-muted">
                <span className="text-accent">✦</span> Beautiful aesthetic and premium feel
              </li>
              <li className="flex gap-3 text-muted">
                <span className="text-accent">✦</span> Highly rated by thousands of reviewers
              </li>
              <li className="flex gap-3 text-muted">
                <span className="text-accent">✦</span> Perfect addition to your everyday routine
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <div className="mt-24 pt-16 border-t border-beige">
          <h2 className="font-serif text-3xl mb-10 text-center">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}