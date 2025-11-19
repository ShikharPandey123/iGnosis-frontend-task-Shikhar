import { ChangeEvent } from "react";
import { LuSearch as SearchIcon } from "react-icons/lu";

interface SearchProps {
  params: URLSearchParams;
  setParams: (updater: (prev: URLSearchParams) => URLSearchParams) => void;
}

export default function Search({ params, setParams }: SearchProps) {
  const currentQuery = params.get("query") || "";

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setParams((prev) => {
      prev.set("query", e.target.value);
      prev.set("page", "1");
      return prev;
    });
  };

  return (
    <div className="relative">
      <SearchIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
      <input
        type="text"
        placeholder="Search products..."
        value={currentQuery}
        onChange={handleChange}
        className="border-blue-200 border rounded-lg pl-10 pr-4 py-2 w-full md:w-64 text-gray-700 font-medium placeholder-gray-400 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        aria-label="Search products"
      />
    </div>
  );
}
