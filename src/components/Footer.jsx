import InstagramIcon from './InstagramIcon';

// TODO: swap in your real handle/URL here — used in the footer promo below.
const INSTAGRAM_HANDLE = '@lyla.wears';
const INSTAGRAM_URL = 'https://instagram.com/lyla.wears';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-beige mt-24">
      {/* Instagram promo strip — this is where the traffic actually comes
          from, so it gets its own banded section rather than hiding as a
          small link among the columns */}
      <div className="border-b border-beige bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center text-center gap-3">
          <InstagramIcon className="w-6 h-6 text-primary" />
          <h3 className="font-serif text-2xl">Follow along for daily finds</h3>
          <p className="text-muted text-sm max-w-md">
            New videos, outfit breakdowns, and everything I'm loving right now — before it ever makes it onto the site.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 bg-charcoal text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-primary transition-colors"
          >
            <InstagramIcon className="w-4 h-4" /> Follow {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <h2 className="font-serif text-3xl font-medium mb-4">Lyla Wears</h2>
            <p className="text-muted text-sm max-w-xs mx-auto md:mx-0">
              Curated finds for your everyday life. We review and recommend the things you'll actually want to buy.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
            >
              <InstagramIcon className="w-4 h-4" /> {INSTAGRAM_HANDLE}
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-medium uppercase tracking-wider text-xs mb-2">Explore</h3>
            <a href="#/shop" className="text-sm text-muted hover:text-primary">Shop All</a>
            <a href="#/shop?category=Beauty" className="text-sm text-muted hover:text-primary">Beauty</a>
            <a href="#/shop?category=Home" className="text-sm text-muted hover:text-primary">Home</a>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-medium uppercase tracking-wider text-xs mb-2">Legal</h3>
            <a href="#/about" className="text-sm text-muted hover:text-primary">About Us</a>
            <span className="text-sm text-muted">Privacy Policy</span>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-beige text-center">
          <p className="text-xs text-muted max-w-2xl mx-auto leading-relaxed">
            * Affiliate Disclosure: Some links on this website are affiliate links. We may earn a commission if you purchase through them, at no additional cost to you. This helps support our curation.
          </p>
        </div>
      </div>
    </footer>
  );
}