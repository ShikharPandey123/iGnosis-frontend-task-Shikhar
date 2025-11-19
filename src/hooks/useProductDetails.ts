import { useEffect, useState } from "react";
import { fetcher } from "../utils/fetcher";
import { Product } from "../types/product";

export function useProductDetails(id: string) {
  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetcher(`/products/${id}`)
      .then((res) => setData(res))
      .catch(() => setError("Failed to fetch product"))
      .finally(() => setLoading(false));
  }, [id]);

  return { data, loading, error };
}
