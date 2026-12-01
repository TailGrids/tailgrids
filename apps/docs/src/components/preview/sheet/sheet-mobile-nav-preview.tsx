"use client";

import { Button } from "@/components/tailgrids/button";
import { Link } from "@/components/tailgrids/link";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/tailgrids/sheet";

export default function SheetMobileNavPreview() {
  const NAV_LINKS = [
    { label: "Overview", href: "#overview" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Documentation", href: "#documentation" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <SheetTrigger>
      <Button appearance="outline" size="sm">
        Open Mobile Menu
      </Button>
      <Sheet side="right">
        <SheetHeader className="mb-8">
          <SheetTitle>Tailgrids UI</SheetTitle>
          <SheetDescription>Navigate to a section of the page.</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg font-medium text-muted-foreground hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Sheet>
    </SheetTrigger>
  );
}
