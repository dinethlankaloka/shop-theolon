import Image from 'next/image';
import Link from 'next/link';
import { MagentoProduct } from '@/types/magento';

interface ProductCardProps {
  product: MagentoProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link 
      href={`/products/${product.url_key}`}
      className="group block bg-[#F9F9F9] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#2D1106]/10"
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        <Image
          src={product.image.url}
          alt={product.image.label || product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6 space-y-3">
        <h3 className="font-brand-heading text-xl text-[#2D1106] line-clamp-2 min-h-[3.5rem]">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 uppercase tracking-wider">
          SKU: {product.sku}
        </p>
        <div className="pt-2">
          <p className="text-2xl font-semibold text-[#D67339]">
            {product.price_range.minimum_price.final_price.currency}{' '}
            {product.price_range.minimum_price.final_price.value.toFixed(2)}
          </p>
        </div>
        <button className="w-full mt-4 px-6 py-3 rounded-sm bg-[#2D1106] text-white text-sm font-medium group-hover:bg-[#CB9C46] transition-all duration-300 uppercase tracking-wider">
          View Details
        </button>
      </div>
    </Link>
  );
}