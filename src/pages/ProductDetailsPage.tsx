import { useParams, useNavigate } from "react-router-dom";
import { useProductDetails } from "../hooks/useProductDetails";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LuArrowLeft as ArrowLeft, LuCheck as Check, LuX as X } from "react-icons/lu";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useProductDetails(id!);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-blue-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-blue-50">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">❌</div>
          <p className="text-red-600 font-semibold text-lg">Error loading product</p>
          <p className="text-gray-600 mt-2">The product you're looking for doesn't exist or couldn't be loaded.</p>
          <Button 
            onClick={() => navigate("/products")}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const imageUrl = data.image || FALLBACK_IMAGE;
  const priceInDollars = data.price / 100;

  return (
        <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/products")}
          className="mb-6 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Products
        </button>

        {/* Main Card */}
        <Card className="overflow-hidden shadow-lg border-0">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="flex items-center justify-center">
              <div className="w-full aspect-square bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={imageUrl}
                  alt={data.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = FALLBACK_IMAGE;
                  }}
                />
              </div>
            </div>

            {/* Details Section */}
            <div className="flex flex-col justify-center space-y-6">
              {/* Category Badge */}
              <div>
                <Badge className="bg-blue-100 text-blue-700 border-0 text-xs font-semibold uppercase tracking-wider">
                  {data.category}
                </Badge>
              </div>

              {/* Product Name */}
              <div>
                <h1 className="text-4xl font-bold text-gray-900 leading-tight">
                  {data.name}
                </h1>
              </div>

              {/* Price */}
              <div className="border-y border-gray-200 py-4">
                <p className="text-sm text-gray-600 font-medium mb-2">Price</p>
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">
                  ${priceInDollars.toFixed(2)}
                </p>
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-3">
                <p className="text-sm text-gray-600 font-medium">Availability:</p>
                {data.inStock ? (
                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <Check className="w-5 h-5" />
                    In Stock
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-600 font-semibold">
                    <X className="w-5 h-5" />
                    Out of Stock
                  </div>
                )}
              </div>

              {/* Description */}
              {data.description && (
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-2">Description</p>
                  <p className="text-gray-700 leading-relaxed">
                    {data.description}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  disabled={!data.inStock}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-6 rounded-lg transition-colors"
                >
                  {data.inStock ? "Add to Cart" : "Out of Stock"}
                </Button>
                <Button
                  variant="outline"
                  className="px-6 border-blue-200 hover:border-blue-300 hover:bg-blue-50 text-blue-600 font-semibold py-6 rounded-lg"
                >
                  ♡
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
