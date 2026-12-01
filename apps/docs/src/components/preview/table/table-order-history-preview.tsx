"use client";

import { Badge } from "@/components/tailgrids/badge";
import { Pagination } from "@/components/tailgrids/pagination";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/tailgrids/dropdown";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  Table,
  TableRow
} from "@/components/tailgrids/table";
import { ArrowBothDirectionHorizontal2, MenuKebab1 } from "@tailgrids/icons";
import { useState } from "react";
import { Button } from "react-aria-components";

const DATA = [
  {
    id: "#ORD-10245",
    customer: "Musharof Chowdhury",
    product: "Noise Buds Pro",
    amount: "$79.99",
    status: "Shipped",
    date: "2025-03-11"
  },
  {
    id: "#ORD-10246",
    customer: "Johurul Haque",
    product: "MacBook Air M2",
    amount: "$1,199",
    status: "Pending",
    date: "2025-03-18"
  },
  {
    id: "#ORD-10247",
    customer: "Ahmed Faisal",
    product: "Dell XPS 13",
    amount: "$999",
    status: "Cancelled",
    date: "2025-02-27"
  },
  {
    id: "#ORD-10248",
    customer: "Ahmed Tusar",
    product: "Apple Watch SE",
    amount: "$249",
    status: "Shipped",
    date: "2025-04-01"
  }
];

export default function TableOrderHistoryPreview() {
  const [currentPage, setCurrentPage] = useState(5);
  const totalPages = 10;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    console.log(`Navigating to page ${page}`);
  };

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-title">Order History</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Review all your past purchases in one convenient place.
          </p>
        </div>
        <DropdownMenuTrigger>
          <Button className="p-2 hover:bg-muted rounded-full cursor-pointer outline-none">
            <MenuKebab1 className="h-5 w-5 text-muted-foreground" />
          </Button>
          <DropdownMenu placement="bottom end" className="p-2">
            <DropdownMenuItem>Export as CSV</DropdownMenuItem>
            <DropdownMenuItem>Print Report</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenu>
        </DropdownMenuTrigger>
      </div>

      <Table className="mb-1 rounded-none border-x-0">
        <TableHeader>
          <TableRow className="border-b border-border">
            <TableHead>Order ID</TableHead>
            <TableHead>Customer Name</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>
              <div className="flex items-center gap-1 cursor-pointer hover:text-title">
                Status <ArrowBothDirectionHorizontal2 className="h-3 w-3" />
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-1 cursor-pointer whitespace-nowrap hover:text-title">
                Order Date <ArrowBothDirectionHorizontal2 className="h-3 w-3" />
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {DATA.map(item => (
            <TableRow key={item.id} className="text-sm">
              <TableCell className="font-medium text-title whitespace-nowrap">
                {item.id}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {item.customer}
              </TableCell>
              <TableCell className="text-foreground whitespace-nowrap">
                {item.product}
              </TableCell>
              <TableCell className="font-semibold text-muted-foreground -tracking-[0.2px] whitespace-nowrap">
                {item.amount}
              </TableCell>

              <TableCell>
                <Badge
                  variant={
                    item.status === "Shipped"
                      ? "success"
                      : item.status === "Cancelled"
                        ? "destructive"
                        : "warning"
                  }
                  leadingIcon={
                    <span
                      className={`size-1.5 rounded-full ${
                        item.status === "Shipped"
                          ? "bg-success"
                          : item.status === "Cancelled"
                            ? "bg-destructive"
                            : "bg-warning"
                      }`}
                    />
                  }
                >
                  {item.status}
                </Badge>
              </TableCell>

              <TableCell className="whitespace-nowrap text-xs -tracking-[0.2px]">
                {item.date}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="w-full mt-5">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          sideLayout="full"
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
