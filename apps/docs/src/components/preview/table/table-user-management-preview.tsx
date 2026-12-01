"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/tailgrids/avatar";
import { Badge } from "@/components/tailgrids/badge";
import { Checkbox } from "@/components/tailgrids/checkbox";
import { Pagination } from "@/components/tailgrids/pagination";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  Table,
  TableRow
} from "@/components/tailgrids/table";
import { cn } from "@/utils/cn";
import { useState } from "react";

const DATA = [
  {
    id: 1,
    name: "Musharof Chowdhury",
    email: "chowdhury@pimjo.com",
    role: "Admin",
    status: "Active",
    joinedDate: "2024-11-23",
    avatar: "/docs/images/avatar/avatar-1.webp"
  },
  {
    id: 2,
    name: "Joe Robertson",
    email: "joe@gmail.com",
    role: "Editor",
    status: "Active",
    joinedDate: "2023-08-15",
    avatar: "/docs/images/avatar/avatar-2.webp"
  },
  {
    id: 3,
    name: "Marcus Tan",
    email: "marcus@email.com",
    role: "Viewer",
    status: "Suspended",
    joinedDate: "2024-01-09",
    avatar: "/docs/images/avatar/avatar-3.webp",
    checked: true
  },
  {
    id: 4,
    name: "Mac Miller",
    email: "mac@email.com",
    role: "Admin",
    status: "Inactive",
    joinedDate: "2023-12-03",
    avatar: "/docs/images/avatar/avatar-4.webp"
  }
];

export default function TableUserManagementPreview() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold text-title">User Management</h3>
        <div className="flex gap-2">
          <input
            placeholder="Search..."
            className="border rounded px-3 py-1.5 text-sm w-full sm:w-64"
          />
          <button className="border rounded px-3 py-1.5 text-sm flex items-center gap-2 hover:bg-muted/50">
            Filter
          </button>
        </div>
      </div>

      <Table className="mb-1">
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-12">
              <Checkbox aria-label="Select all" />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>
              <div className="flex items-center gap-1 cursor-pointer hover:text-title">
                {/* Role <ArrowUpDown className="h-3 w-3" /> */}
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-1 cursor-pointer hover:text-title">
                {/* Status <ArrowUpDown className="h-3 w-3" /> */}
              </div>
            </TableHead>
            <TableHead>Joined Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {DATA.map(item => (
            <TableRow
              key={item.id}
              className={cn("text-sm", item.checked ? "bg-primary/10 dark:bg-primary/15" : "")}
            >
              <TableCell>
                <Checkbox isSelected={item.checked} aria-label={`Select ${item.name}`} />
              </TableCell>

              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar size="sm">
                    <AvatarImage src={item.avatar} alt={item.name} />
                    <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-title whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              </TableCell>

              <TableCell className="text-muted-foreground whitespace-nowrap">
                {item.email}
              </TableCell>

              <TableCell>
                <Badge
                  variant="outline"
                  className={
                    item.role === "Admin"
                      ? "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-500/30 dark:bg-purple-500/15 dark:text-purple-400"
                      : item.role === "Editor"
                        ? "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-400"
                        : item.role === "Viewer"
                          ? "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-400"
                          : "border-border bg-muted text-foreground"
                  }
                >
                  {item.role}
                </Badge>
              </TableCell>

              <TableCell>
                <Badge
                  variant={
                    item.status === "Active"
                      ? "success"
                      : item.status === "Suspended"
                        ? "destructive"
                        : item.status === "Pending"
                          ? "warning"
                          : "secondary"
                  }
                  leadingIcon={
                    <span
                      className={`size-1.5 rounded-full ${
                        item.status === "Active"
                          ? "bg-success"
                          : item.status === "Suspended"
                            ? "bg-destructive"
                            : item.status === "Pending"
                              ? "bg-warning"
                              : "bg-muted-foreground"
                      }`}
                    />
                  }
                >
                  {item.status}
                </Badge>
              </TableCell>

              <TableCell className="text-xs -tracking-[0.2px] text-muted-foreground whitespace-nowrap">
                {item.joinedDate}
              </TableCell>

              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <button className="p-1 rounded text-muted-foreground hover:text-foreground">
                    {/* <Edit2 className="size-3" /> */}
                  </button>
                  <button className="p-1 rounded text-muted-foreground hover:text-destructive/80">
                    {/* <Trash2 className="size-3" /> */}
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-4 w-full">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          sideLayout="label"
        />
      </div>
    </div>
  );
}
