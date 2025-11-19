const sorts = [
  { label: "Price (Low → High)", value: "price_asc" },
  { label: "Price (High → Low)", value: "price_desc" },
  { label: "Name (A → Z)", value: "name_asc" },
  { label: "Name (Z → A)", value: "name_desc" },
];

interface SortProps {
  params: URLSearchParams;
  setParams: (updater: (prev: URLSearchParams) => URLSearchParams) => void;
}

export default function Sort({ params, setParams }: SortProps) {
  const currentSort = params.get("sort") || "";

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setParams((prev) => {
      prev.set("sort", e.target.value);
      prev.set("page", "1");
      return prev;
    });
  };

  return (
    <select
      value={currentSort}
      onChange={handleChange}
      className="border-blue-200 border rounded-lg px-4 py-2 text-gray-700 font-medium hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label="Sort products"
    >
      <option value="">Sort By</option>
      {sorts.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  );
}
