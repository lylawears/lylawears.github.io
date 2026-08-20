import { ShoppingBag } from 'lucide-react';

// A LTK/Like2Buy-style "shop the feed" grid. Every tile is a single click
// straight to the affiliate link — no product page in between. This is the
// fastest path from "I saw this in her video" to "I bought it," so it sits
// right under the hero, above the fold.
export default function QuickShopGrid({ products, title = "Shop My Picks", subtitle = "Tap any product to shop it instantly" }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="font-serif text-3xl md:text-4xl mb-2">{title}</h2>
        <p className="text-muted text-sm md:text-base">{subtitle}</p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1 sm:gap-2">
        {products.map(product => (
          <a
            key={product.id}
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-square overflow-hidden bg-beige"
            aria-label={`Shop ${product.name} — opens affiliate link`}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            {/* Always-visible tap affordance on mobile, richer reveal on hover for desktop */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end sm:items-center justify-center">
              <div className="hidden sm:flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 text-center">
                <ShoppingBag className="w-5 h-5 text-white" />
                <span className="text-white text-xs font-medium uppercase tracking-wider">{product.name}</span>
                <span className="text-white text-xs">${product.price.toFixed(2)}</span>
              </div>
            </div>
            {/* Always-on corner badge so it reads as shoppable even without hover (mobile) */}
            <div className="absolute top-1.5 right-1.5 sm:hidden bg-white/90 backdrop-blur-sm rounded-full p-1.5">
              <ShoppingBag className="w-3 h-3 text-primary" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}