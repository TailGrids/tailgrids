"use client";

import { cn } from "@/utils/cn";
import { ArrowLeft, ArrowRight } from "@tailgrids/icons";
import { useState } from "react";

export default function PaginationMobilePreview() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-sm items-center justify-between">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg border border-input bg-background text-title outline-none transition hover:bg-accent hover:text-accent-foreground focus:ring-3 focus:ring-border disabled:opacity-50"
        )}
        aria-label="Previous Page"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <span className="text-sm font-medium text-foreground">
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg border border-input bg-background text-title outline-none transition hover:bg-accent hover:text-accent-foreground focus:ring-3 focus:ring-border disabled:opacity-50"
        )}
        aria-label="Next Page"
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}
