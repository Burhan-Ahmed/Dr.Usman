"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MobileNavigationProps {
  links: { label: string; href: string }[];
  activeHref?: string;
}

export function MobileNavigation({ links, activeHref }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={(nextOpen) => setOpen(nextOpen)}>
      <SheetTrigger
        aria-label="Open navigation menu"
        className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
      >
        <Menu aria-hidden="true" className="size-4" />
      </SheetTrigger>
      <SheetContent
        className="w-[min(22rem,calc(100vw-2rem))] border-l-border bg-background px-5"
        side="right"
      >
        <SheetHeader className="px-0 pt-8">
          <SheetTitle className="font-serif text-2xl">On this page</SheetTitle>
          <SheetDescription>
            Explore my journey through medicine, research, and service.
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="mt-5 flex flex-col">
          {links.map((item, index) => (
            <Link
              className={`flex items-center justify-between border-b border-border py-4 text-left text-[0.95rem] ${
                activeHref === item.href
                  ? "font-bold text-primary"
                  : "font-semibold text-foreground"
              }`}
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              <span className="text-xs font-medium text-muted-foreground">
                0{index + 1}
              </span>
            </Link>
          ))}
          <Link
            className={buttonVariants({
              className: "mt-6 h-11 w-full rounded-full",
            })}
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let&apos;s connect <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
