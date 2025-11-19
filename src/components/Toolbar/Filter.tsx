import { useEffect, useState } from "react";
import { fetcher } from "@/utils/fetcher";

interface FilterProps {
  params: URLSearchParams;
  setParams: (updater: (prev: URLSearchParams) => URLSearchParams) => void;
}

export default function Filter({ params, setParams }: FilterProps) {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const currentCategory = params.get("category") || "";

  useEffect(() => {
    // Fetch all products to extract unique categories
    const fetchCategories = async () => {
      try {
        const response = await fetcher("/products?limit=1000");
        const items = response.items || [];
        const uniqueCategories = Array.from(
          new Set(items.map((p: any) => p.category))
        ) as string[];
        setCategories(uniqueCategories.sort());
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setParams((prev) => {
      prev.set("category", e.target.value);
      prev.set("page", "1");
      return prev;
    });
  };

  return (
    <select
      value={currentCategory}
      onChange={handleChange}
      disabled={loading}
      className="border-blue-200 border rounded-lg px-4 py-2 text-gray-700 font-medium hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label="Filter by category"
    >
      <option value="">All Categories</option>
      {categories.map((c) => (
        <option key={c} value={c}>
          {c.charAt(0).toUpperCase() + c.slice(1)}
        </option>
      ))}
    </select>
  );
}
