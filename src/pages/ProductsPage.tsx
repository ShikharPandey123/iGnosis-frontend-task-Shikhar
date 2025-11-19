import { useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Toolbar from "../components/Toolbar";

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();

  const page = Number(params.get("page") ?? 1);
  const query = params.get("query") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "";

  const { data, total, loading, error } = useProducts({ page, query, category, sort });

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-blue-50">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 text-white py-8 px-4 rounded-b-2xl shadow-lg">
          <h1 className="text-4xl font-bold">Shop Our Collection</h1>
          <p className="text-blue-100 mt-2">Discover amazing products at great prices</p>
        </div>

        {/* Toolbar */}
        <div className="p-6 bg-white border-b border-gray-200">
          <Toolbar params={params} setParams={setParams} />
        </div>

        {/* Content */}
        <div className="p-6">
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600 font-medium">Loading products...</p>
              </div>
            </div>
          )}
          
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="text-red-700 font-semibold">Error fetching products</p>
              <p className="text-red-600 text-sm">Please try again later.</p>
            </div>
          )}
          
          {!loading && !error && data.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-600 text-lg font-medium">No products found</p>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </div>
          )}

          {/* Products Grid */}
          {!loading && !error && data.length > 0 && (
            <>
              <div className="mb-6">
                <p className="text-gray-700 font-semibold">
                  Showing {data.length} product{data.length !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {data.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Pagination */}
        {!loading && !error && data.length > 0 && (
          <div className="px-6 pb-6">
            <Pagination page={page} total={total} setParams={setParams} />
          </div>
        )}
      </div>
    </div>
  );
}
