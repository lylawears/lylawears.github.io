export default function Footer() {
  return (
    <footer className="bg-white border-t border-beige mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <h2 className="font-serif text-3xl font-medium mb-4">lumi.</h2>
            <p className="text-muted text-sm max-w-xs mx-auto md:mx-0">
              Curated finds for your everyday life. We review and recommend the things you'll actually want to buy.
            </p>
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