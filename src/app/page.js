import Link from 'next/link';
import ProductList from '@/Components/ProductList';

export default async function Home() {
  const cards = [
    { title: 'New Arrivals', href: '/Products?sort=new', icon: '🆕' },
    { title: 'Top Rated', href: '/Products?sort=rating', icon: '⭐' },
    { title: 'Best Deals', href: '/Products?sort=deals', icon: '💸' },
    { title: 'All Products', href: '/Products', icon: '🛍️' },
  ];

  // Fetch a few products for the home page
  const res = await fetch('https://dummyjson.com/products?limit=8');
  const data = await res.json();
  const featured = Array.isArray(data?.products) ? data.products : [];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 border-b border-neutral-800 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight">ShopHub</h1>
          <p className="mt-4 text-neutral-300 text-lg max-w-2xl mx-auto">A modern, minimal shopping experience in dark theme — fast, accessible and no gradients.</p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/Products" className="inline-flex items-center px-6 py-3 rounded-md bg-blue-600 text-white hover:bg-blue-700 text-sm font-semibold shadow-sm">
              Browse Products
            </Link>
            <Link href="/About" className="inline-flex items-center px-6 py-3 rounded-md border border-neutral-800 text-neutral-300 hover:text-white text-sm">
              Learn More
            </Link>
          </div>

          {/* Quick features */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-neutral-400">
            <div className="flex items-center gap-3">
              <span className="bg-neutral-900 px-3 py-1 rounded">Free Shipping</span>
              <span className="text-neutral-500">on orders over $50</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-neutral-900 px-3 py-1 rounded">Secure</span>
              <span className="text-neutral-500">Encrypted payments</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-neutral-900 px-3 py-1 rounded">Support</span>
              <span className="text-neutral-500">24/7 assistance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="py-16 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-white mb-6">Explore</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((c) => (
              <Link key={c.title} href={c.href} className="group h-full rounded-xl border border-neutral-800 p-6 hover:bg-neutral-900 transition-colors flex flex-col justify-between">
                <div>
                  <div className="text-3xl mb-3" aria-hidden>{c.icon}</div>
                  <h3 className="text-white font-semibold">{c.title}</h3>
                  <p className="text-sm text-neutral-400 mt-1">Explore {c.title.toLowerCase()}.</p>
                </div>
                <div className="mt-6">
                  <span className="inline-block text-blue-400 text-sm group-hover:text-blue-300">Open →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-neutral-950 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">Featured products</h2>
            <Link href="/Products" className="text-sm text-blue-400 hover:text-blue-300">View all →</Link>
          </div>
          <ProductList products={featured} />
        </div>
      </section>
    </div>
  );
}

