import { useEffect, useState } from "react";
import { fetcher } from "../utils/fetcher";
import { Product } from "../types/product";

export function useProducts(params: {
  page: number;
  query: string;
  category: string;
  sort: string;
}) {
  const { page, query, category, sort } = params;
  const [data, setData] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetcher(`/products?query=${query}&category=${category}&page=${page}&limit=10&sort=${sort}`)
      .then((res) => {
        const items = (res && (res.items ?? res.products)) || [];
        setData(items);
        setTotal(res?.total || 0);
      })
      .catch(() => setError("Failed to fetch products"))
      .finally(() => setLoading(false));
  }, [page, query, category, sort]);

  return { data, total, loading, error };
}
