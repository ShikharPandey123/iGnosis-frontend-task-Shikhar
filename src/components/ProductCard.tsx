import { Link } from 'react-router-dom';
import { Product } from '@/types/product';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FiPackage } from "react-icons/fi";

interface ProductCardProps {
  product: Product;
}

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop";

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.image || FALLBACK_IMAGE;
  const priceInDollars = product.price / 100;
  
  return (
    <Link to={`/products/${product.id}`}>
      <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer border-gray-200 overflow-hidden bg-white">
        <CardHeader className="p-0 pb-3">
          <div className="aspect-square bg-linear-to-br from-blue-50 to-indigo-50 flex items-center justify-center overflow-hidden">
            <img 
              src={imageUrl} 
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = FALLBACK_IMAGE;
              }}
            />
          </div>
          <div className="space-y-1 px-4 pt-3">
            <h3 className="font-semibold leading-tight line-clamp-2 text-gray-900">{product.name}</h3>
            <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">{product.category}</p>
          </div>
        </CardHeader>
        <CardContent className="pb-2 px-4">
          <p className="text-sm text-gray-600 line-clamp-2">{product.description || "Quality product"}</p>
        </CardContent>
        <CardFooter className="px-4 py-3 flex items-center justify-between border-t border-gray-100">
          <p className="text-lg font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">
            ${priceInDollars.toFixed(2)}
          </p>
          {product.inStock ? (
            <Badge className="bg-green-100 text-green-700 border-green-300 hover:bg-green-200">
              In Stock
            </Badge>
          ) : (
            <Badge className="bg-red-100 text-red-700 border-red-300 hover:bg-red-200">
              Out of Stock
            </Badge>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
