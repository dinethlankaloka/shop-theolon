import { magentoClient } from '@/lib/magento/client';
import { GET_PRODUCTS } from '@/lib/magento/queries';
import ProductCard from '@/components/ProductCard';
import { MagentoProduct } from '@/types/magento';
import Link from 'next/link';

export default async function Home() {
  let products: MagentoProduct[] = [];
  let error = null;

  try {
    const { data } = await magentoClient.query({
      query: GET_PRODUCTS,
      variables: { pageSize: 12 }
    });
    products = (data as any).products.items;
  } catch (e) {
    error = e instanceof Error ? e.message : 'Failed to load products';
    console.error('Error fetching products:', e);
  }

  return (
    <main className="min-h-screen bg-[#FDFDFD]">
      {/* Header/Navigation */}
      <nav className="bg-[#2D1106] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-brand-heading text-2xl md:text-3xl">
              THEOLON
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm uppercase tracking-wider hover:text-[#CB9C46] transition-colors">
                Shop
              </Link>
              <Link href="#" className="text-sm uppercase tracking-wider hover:text-[#CB9C46] transition-colors">
                About
              </Link>
              <Link href="#" className="text-sm uppercase tracking-wider hover:text-[#CB9C46] transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[#2D1106] text-white py-20 overflow-hidden">
        {/* Very subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#6B6B3D]/5"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          {/* Badge/Tagline */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-[1px] w-12 bg-[#CB9C46]"></span>
            <span className="text-[#CB9C46] tracking-[0.25em] uppercase text-xs font-bold">
              Ceylon Chocolate Collection
            </span>
            <span className="h-[1px] w-12 bg-[#CB9C46]"></span>
          </div>

          <h1 className="font-brand-heading text-5xl md:text-6xl lg:text-7xl mb-6 font-medium">
            Explore the <span className="italic text-[#CB9C46]">Theolon</span> Collection
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
            Sri Lanka's first premium chocolate produced using 100% locally sourced material
          </p>
        </div>
      </section>

      {/* Error Display */}
      {error && (
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg">
            <p className="font-bold">Error loading products</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            !error && (
              <div className="bg-[#F9F9F9] rounded-lg p-12 text-center shadow-sm border border-[#2D1106]/10 max-w-2xl mx-auto">
                <p className="text-gray-600 text-lg">No products found</p>
              </div>
            )
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2D1106] text-white py-12 mt-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="font-brand-heading text-2xl mb-4">THEOLON</div>
          <p className="text-white/60 text-sm mb-6">Ceylon Chocolate Fortress</p>
          <p className="text-white/40 text-sm">© 2025 Theolon. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}