import { Link } from 'react-router-dom';
import { ExternalLink, Star, ShoppingBag } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <div className="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1">
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-beige block">
        {product.tags?.[0] && (
          <span className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-wider font-semibold rounded-full text-primary">
            {product.tags[0]}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Quick-shop shortcut directly on the image: skips the detail page
            entirely for anyone who already knows they want it. stopPropagation
            + preventDefault keep the parent Link (to product details) from
            also firing. */}
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { e.stopPropagation(); e.preventDefault(); window.open(product.affiliateUrl, '_blank', 'noopener,noreferrer'); }}
          className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full text-primary hover:bg-charcoal hover:text-white transition-colors shadow-sm"
          aria-label={`Shop ${product.name} now`}
          title="Shop now"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
        </a>
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-medium text-muted uppercase tracking-wider">{product.brand}</span>
          <div className="flex items-center text-xs text-muted">
            <Star className="w-3 h-3 fill-accent text-accent mr-1" />
            {product.rating}
          </div>
        </div>

        <Link to={`/product/${product.id}`} className="hover:text-muted transition-colors">
          <h3 className="font-serif text-lg leading-snug mb-2 line-clamp-2">{product.name}</h3>
        </Link>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-medium text-primary">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide bg-charcoal text-white px-4 py-2 rounded-full hover:bg-primary transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            Shop <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}