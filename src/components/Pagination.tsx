import { Button } from "@/components/ui/button";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface PaginationProps {
  page: number;
  setParams: any;
  total?: number;
}

export default function Pagination({ page, setParams, total = 12 }: PaginationProps) {
  const PAGE_LIMIT = 10;
  const totalPages = Math.ceil(total / PAGE_LIMIT);

  const changePage = (p: number) => {
    setParams((prev: any) => {
      prev.set("page", String(p));
      return prev;
    });
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <Button
        disabled={page === 1}
        onClick={() => changePage(page - 1)}
        variant="outline"
        className="px-4 py-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 text-blue-600 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
      >
        <LuChevronLeft className="w-4 h-4 mr-1" />
        Prev
      </Button>

      <div className="flex gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Button
            key={p}
            onClick={() => changePage(p)}
            variant={p === page ? "default" : "outline"}
            className={`w-10 h-10 p-0 font-semibold rounded-lg transition-all ${
              p === page
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "border-blue-200 hover:border-blue-300 hover:bg-blue-50 text-blue-600"
            }`}
          >
            {p}
          </Button>
        ))}
      </div>

      <Button
        disabled={page === totalPages}
        onClick={() => changePage(page + 1)}
        variant="outline"
        className="px-4 py-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 text-blue-600 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
      >
        Next
        <LuChevronRight className="w-4 h-4 ml-1" />
      </Button>
    </div>
  );
}
