import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

// Always-on-screen shop access. This matters most on mobile, where the
// primary nav (including "Shop All") is hidden behind a hamburger — without
// this, reaching the catalog costs an extra tap on every single page/scroll
// position. Appears after a small scroll so it doesn't compete with the hero.
export default function FloatingShopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Link
      to="/shop"
      className={`fixed z-40 bottom-5 right-5 md:bottom-8 md:right-8 flex items-center gap-2 bg-charcoal text-white pl-4 pr-5 py-3 rounded-full shadow-lg hover:bg-primary hover:-translate-y-0.5 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
      aria-label="Shop all products"
    >
      <ShoppingBag className="w-4 h-4" />
      <span className="text-sm font-medium">Shop All</span>
    </Link>
  );
}