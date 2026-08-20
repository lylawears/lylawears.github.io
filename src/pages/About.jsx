export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="font-serif text-5xl mb-8">About Lyla Wears</h1>
      <div className="prose prose-lg mx-auto text-muted">
        <p className="mb-6">
          Welcome to Lyla Wears, your curated destination for the things you'll actually want to buy. 
          We sift through the noise of the internet to bring you the best in beauty, fashion, home, and lifestyle.
        </p>
        <p className="mb-6">
          Our philosophy is simple: buy less, but buy better. Every item featured on this site has been carefully 
          selected for its quality, aesthetic, and functionality.
        </p>
        <div className="bg-white p-8 rounded-2xl border border-beige mt-12">
          <h3 className="font-serif text-2xl text-primary mb-4">Affiliate Disclosure</h3>
          <p className="text-sm">
            Lyla Wears is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no extra cost to you. 
            This helps us keep the site running and continue curating the best products on the internet.
          </p>
        </div>
      </div>
    </div>
  );
}