import { magentoClient } from '@/lib/magento/client';
import { GET_PRODUCT_DETAIL } from '@/lib/magento/queries';
import Image from 'next/image';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  
  let product = null;
  let error = null;

  try {
    const { data } = await magentoClient.query({
      query: GET_PRODUCT_DETAIL,
      variables: { urlKey: slug }
    });
    product = data.products.items[0];
  } catch (e) {
    error = e instanceof Error ? e.message : 'Failed to load product';
    console.error('Error fetching product:', e);
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#FDFDFD]">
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

        <div className="flex items-center justify-center p-8 min-h-[60vh]">
          <div className="text-center max-w-md">
            <h1 className="font-brand-heading text-3xl md:text-4xl mb-4 text-[#2D1106]">
              {error ? 'Error Loading Product' : 'Product Not Found'}
            </h1>
            {error && (
              <p className="text-red-600 mb-6">{error}</p>
            )}
            <Link href="/" className="inline-block bg-[#2D1106] text-white px-8 py-3 rounded-sm font-medium uppercase tracking-wider hover:bg-[#CB9C46] transition-all duration-300">
              ← Back to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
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

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/" className="text-[#D67339] hover:text-[#2D1106] transition-colors text-sm uppercase tracking-wider">
            ← Back to Products
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Image */}
          <div className="relative aspect-square rounded-lg overflow-hidden bg-white shadow-lg border border-[#2D1106]/10">
            <Image
              src={product.image.url}
              alt={product.image.label || product.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-12 bg-[#CB9C46]"></span>
              <span className="text-[#CB9C46] tracking-[0.25em] uppercase text-xs font-bold">
                Ceylon Chocolate
              </span>
            </div>

            <h1 className="font-brand-heading text-4xl md:text-5xl mb-4 text-[#2D1106]">
              {product.name}
            </h1>
            
            <p className="text-gray-600 mb-6 text-sm uppercase tracking-wider">
              SKU: {product.sku}
            </p>
            
            <p className="text-4xl font-semibold text-[#D67339] mb-8">
              {product.price_range.minimum_price.final_price.currency}{' '}
              {product.price_range.minimum_price.final_price.value.toFixed(2)}
            </p>

            {product.description && (
              <div 
                className="prose prose-lg max-w-none mb-8 text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: product.description.html }}
              />
            )}

            <button className="w-full bg-[#2D1106] text-white py-4 px-8 rounded-sm font-semibold uppercase tracking-widest hover:bg-[#CB9C46] transition-all duration-300 mb-4">
              Add to Cart
            </button>

            <div className="bg-[#F9F9F9] rounded-lg p-6 border border-[#2D1106]/10 mt-6">
              <h3 className="font-brand-heading text-xl mb-4 text-[#2D1106]">Product Details</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• 100% locally sourced Ceylon cocoa</li>
                <li>• Handcrafted by master chocolatier</li>
                <li>• No artificial preservatives</li>
                <li>• Premium quality ingredients</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Product Gallery */}
        {product.media_gallery && product.media_gallery.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-[1px] w-12 bg-[#CB9C46]"></span>
              <h2 className="font-brand-heading text-3xl text-[#2D1106]">Product Gallery</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {product.media_gallery.map((media, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-white shadow-md border border-[#2D1106]/10">
                  <Image
                    src={media.url}
                    alt={media.label || `${product.name} - Image ${index + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#2D1106] text-white py-12 mt-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="font-brand-heading text-2xl mb-4">THEOLON</div>
          <p className="text-white/60 text-sm mb-6">Ceylon Chocolate Fortress</p>
          <p className="text-white/40 text-sm">© 2025 Theolon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

