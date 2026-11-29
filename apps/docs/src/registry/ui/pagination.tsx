"use client";

import { cn } from "@/utils/cn";
import { ArrowLeft, ArrowRight } from "@tailgrids/icons";
import { cva } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { Link as LinkPrimitive, type LinkProps } from "react-aria-components";
import { buttonVariants } from "./button";

type SideLayout = "full" | "label" | "icon";

type PaginationProps = ComponentProps<"nav"> & {
  /**
   * Tailgrids-only convenience mode. When given, `Pagination` renders a
   * page-state driven list; otherwise compose the `Pagination*` parts yourself.
   */
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  variant?: "default" | "compact";
  sideLayout?: SideLayout;
  children?: ReactNode;
};

function Pagination({
  className,
  children,
  currentPage,
  totalPages,
  onPageChange,
  variant = "default",
  sideLayout = "full",
  ...props
}: PaginationProps) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn(
        "mx-auto flex w-full justify-center text-sm font-medium text-foreground",
        className
      )}
      {...props}
    >
      {totalPages === undefined ? (
        children
      ) : (
        <PaginationPages
          currentPage={currentPage ?? 1}
          totalPages={totalPages}
          onPageChange={onPageChange}
          variant={variant}
          sideLayout={sideLayout}
        />
      )}
    </nav>
  );
}

function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
  isActive?: boolean;
  size?: "sm" | "default" | "lg";
} & Omit<LinkProps, "className"> & {
    className?: string;
  };

function PaginationLink({
  className,
  isActive,
  size = "default",
  ...props
}: PaginationLinkProps) {
  return (
    <LinkPrimitive
      data-slot="pagination-link"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        buttonVariants({ variant: isActive ? "default" : "ghost", size }),
        className
      )}
      {...props}
    />
  );
}

const sideStyles = cva("max-sm:size-10 sm:h-10", {
  variants: {
    sideLayout: {
      full: "py-2 pr-4 pl-3.5",
      label: "px-4 py-2",
      icon: "p-2"
    }
  }
});

function PaginationPrevious({
  className,
  text = "Previous",
  sideLayout = "full",
  ...props
}: ComponentProps<typeof PaginationLink> & {
  text?: string;
  sideLayout?: SideLayout;
}) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn(sideStyles({ sideLayout }), className)}
      {...props}
    >
      <ArrowLeft
        className={cn("shrink-0", sideLayout === "label" && "sm:hidden")}
      />
      {sideLayout !== "icon" && <span className="max-sm:hidden">{text}</span>}
    </PaginationLink>
  );
}

function PaginationNext({
  className,
  text = "Next",
  sideLayout = "full",
  ...props
}: ComponentProps<typeof PaginationLink> & {
  text?: string;
  sideLayout?: SideLayout;
}) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn(sideStyles({ sideLayout }), className)}
      {...props}
    >
      {sideLayout !== "icon" && <span className="max-sm:hidden">{text}</span>}
      <ArrowRight
        className={cn("shrink-0", sideLayout === "label" && "sm:hidden")}
      />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "pointer-events-none flex size-10 shrink-0 items-center justify-center",
        className
      )}
      {...props}
    >
      ...
    </span>
  );
}

const paginationPageStyles = cva("size-10 shrink-0 rounded-lg", {
  variants: {
    variant: {
      default: "hover:bg-accent aria-[current=page]:bg-accent",
      compact:
        "rounded-none border-y border-input bg-background hover:bg-accent aria-[current=page]:bg-accent"
    }
  }
});

function PaginationPage({
  page,
  isActive,
  onPageChange,
  variant
}: {
  page: number;
  isActive: boolean;
  onPageChange?: (page: number) => void;
  variant?: PaginationProps["variant"];
}) {
  return (
    <button
      type="button"
      aria-label={`Go to page ${page}`}
      aria-current={isActive ? "page" : undefined}
      className={paginationPageStyles({ variant })}
      onClick={() => onPageChange?.(page)}
    >
      {page}
    </button>
  );
}

const MAX_PAGES_SHOWN = 6;

function PaginationPages({
  currentPage,
  totalPages,
  onPageChange,
  variant = "default",
  sideLayout = "full"
}: {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  variant: PaginationProps["variant"];
  sideLayout: SideLayout;
}) {
  return (
    <PaginationContent
      className={cn(
        "mx-auto flex w-full items-center justify-center max-sm:gap-5",
        variant === "default"
          ? "gap-0.5"
          : "max-w-fit sm:divide-x sm:divide-input"
      )}
    >
      <PaginationItem className="mr-auto">
        <button
          type="button"
          aria-label="Go to previous page"
          disabled={currentPage === 1}
          onClick={() => onPageChange?.(currentPage - 1)}
          className={cn(
            buttonVariants({ variant: "default", appearance: "outline", size: "sm" }),
            sideStyles({ sideLayout }),
            "disabled:opacity-50",
            variant === "compact" && "sm:rounded-r-none sm:border-r-0"
          )}
        >
          <ArrowLeft
            className={cn("shrink-0", sideLayout === "label" && "sm:hidden")}
          />
          {sideLayout !== "icon" && (
            <span className="max-sm:hidden">Previous</span>
          )}
        </button>
      </PaginationItem>

      <PaginationItem className="sm:hidden">
        Page {currentPage} of {totalPages}
      </PaginationItem>

      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        const isActive = currentPage === page;

        if (totalPages > MAX_PAGES_SHOWN) {
          if (currentPage > 3) {
            if (page < currentPage) return null;

            if (page === currentPage + 3) {
              return (
                <PaginationItem key={index} className="max-sm:hidden">
                  <PaginationEllipsis />
                </PaginationItem>
              );
            }

            if (page < currentPage + 3 || page > totalPages - 2) {
              return (
                <PaginationItem key={index} className="max-sm:hidden">
                  <PaginationPage
                    page={page}
                    isActive={isActive}
                    onPageChange={onPageChange}
                    variant={variant}
                  />
                </PaginationItem>
              );
            }
          }

          if (index === 3) {
            return (
              <PaginationItem key={index} className="max-sm:hidden">
                <PaginationEllipsis />
              </PaginationItem>
            );
          }

          if (index > 2 && index < totalPages - 3) return null;
        }

        return (
          <PaginationItem key={index} className="max-sm:hidden">
            <PaginationPage
              page={page}
              isActive={isActive}
              onPageChange={onPageChange}
              variant={variant}
            />
          </PaginationItem>
        );
      })}

      <PaginationItem className="ml-auto">
        <button
          type="button"
          aria-label="Go to next page"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange?.(currentPage + 1)}
          className={cn(
            buttonVariants({ variant: "default", appearance: "outline", size: "sm" }),
            sideStyles({ sideLayout }),
            "disabled:opacity-50",
            variant === "compact" && "sm:rounded-l-none sm:border-l-0"
          )}
        >
          {sideLayout !== "icon" && (
            <span className="max-sm:hidden">Next</span>
          )}
          <ArrowRight
            className={cn("shrink-0", sideLayout === "label" && "sm:hidden")}
          />
        </button>
      </PaginationItem>
    </PaginationContent>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPage,
  PaginationPrevious
};
