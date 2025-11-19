import { Button } from "@/components/ui/button";
import { LuX } from "react-icons/lu";
import Search from "./Search";
import Filter from "./Filter";
import Sort from "./Sort";

interface ToolbarProps {
  params: URLSearchParams;
  setParams: (updater: (prev: URLSearchParams) => URLSearchParams) => void;
}

export default function Toolbar({ params, setParams }: ToolbarProps) {
  const hasActiveFilters = params.get("query") || params.get("category") || params.get("sort");

  const clearFilters = () => {
    setParams(() => {
      const newParams = new URLSearchParams();
      newParams.set("page", "1");
      return newParams;
    });
  };

  return (
    <div className="flex flex-wrap gap-4 items-center">
      <Search params={params} setParams={setParams} />
      <Filter params={params} setParams={setParams} />
      <Sort params={params} setParams={setParams} />
      
      {hasActiveFilters && (
        <Button
          onClick={clearFilters}
          variant="outline"
          className="border-red-200 hover:border-red-300 hover:bg-red-50 text-red-600 font-semibold"
        >
          <LuX className="w-4 h-4 mr-1" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}
