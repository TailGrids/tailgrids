"use client";

import { Pagination } from "@/components/tailgrids/core/pagination";
import { useState } from "react";

export function Page() {
  const [page, setPage] = useState(1);

  return (
    <div>
      <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
      <Pagination
        currentPage={page}
        totalPages={50}
        onPageChange={setPage}
        variant="compact"
        sideLayout="icon"
      />
      <Pagination currentPage={page} totalPages={5} sideLayout="label" />
    </div>
  );
}
