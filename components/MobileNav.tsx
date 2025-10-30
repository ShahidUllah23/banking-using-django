// components/MobileNav.tsx
"use client";

import { useEffect, useState } from "react";
import { Menu, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { sidebarLinks } from "@/constants";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type MobileNavProps = {
  user?: { firstName?: string; lastName?: string };
  /** Optional brand logo for the top bar */
  logoSrc?: string; // e.g. "/logo.svg"
  /** Optional brand name; defaults to "Horizon" */
  brandName?: string;
};

// Normalize helper
function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
}

export default function MobileNav({
  user,
  logoSrc = "/logo.svg",
  brandName = "Horizon",
}: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = normalize(usePathname() || "/");

  // Close on route change
  useEffect(() => {
    if (open) setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <header className="root-layout md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            aria-label="Open navigation"
            className="rounded-lg p-2 hover:bg-gray-100 active:scale-95 transition"
          >
            <Menu className="h-6 w-6 text-gray-800" />
          </button>
        </SheetTrigger>

        {/*
          Animated drawer:
          - data-[state=open]/closed from Radix
          - translate-x subtle easing
        */}
        <SheetContent
          side="left"
          className={cn(
            "p-0 w-[300px] sm:w-[340px] bg-white border-r",
            "data-[state=closed]:translate-x-[-8px] data-[state=open]:translate-x-0",
            "transition-transform duration-300 ease-out"
          )}
          aria-describedby={undefined}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>

          {/* Top brand bar — “logo and horizon on top of the menu link” */}
          <div className="sticky top-0 z-10">
            <div className="flex items-center gap-3 px-4 py-4">
              <Image
                src='/icons/logo.svg'
                alt="Logo"
                priority
                width={36}
                height={36}
                className="rounded-xl shadow-sm"
              />
              <div className="flex flex-col">
                <span className="text-[15px] font-semibold tracking-wide">
                  {brandName}
                </span>
                <span className="text-xs text-gray-500">
                  Quick access to everything
                </span>
              </div>
            </div>

            {/* “Horizon” line (thin gradient divider at top of links) */}
            <div className="h-[2px] w-full bg-gradient-to-r from-[#0179FE] via-[#53A3FF] to-[#A5D8FF]" />
          </div>

          {/* Drawer body */}
          <nav className="flex flex-col p-3 bg-white">
            <ul className="space-y-1">
              {sidebarLinks.map((item, i) => {
                const route = normalize(
                  item.route.startsWith("/") ? item.route : `/${item.route}`
                );
                const isActive =
                  route === "/"
                    ? pathname === "/"
                    : pathname === route || pathname.startsWith(`${route}/`);

                return (
                  <li
                    key={item.label}
                    className={cn(
                      "opacity-0 translate-x-[-6px]",
                      "animate-[navitem_300ms_ease-out_forwards]",
                      // stagger
                      `delay-[${80 + i * 40}ms]`
                    )}
                    style={{ transformOrigin: "left center" }}
                  >
                    <SheetClose asChild>
                      <Link
                        href={route}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-[15px]",
                          "ring-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53A3FF]",
                          "transition-all border border-transparent hover:border-gray-200",
                          isActive
                            ? "bg-gradient-to-r from-[#0179FE] via-[#4893FF] to-[#A5D8FF] text-white shadow-sm"
                            : "bg-white hover:bg-gray-50"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Image
                            src={item.imgURL}
                            alt={item.label}
                            width={20}
                            height={20}
                            className={cn(
                              "transition",
                              isActive ? "brightness-0 invert" : "opacity-80"
                            )}
                          />
                          <span
                            className={cn(
                              "font-medium",
                              isActive ? "text-white" : "text-gray-800"
                            )}
                          >
                            {item.label}
                          </span>
                        </span>

                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform",
                            isActive
                              ? "text-white"
                              : "text-gray-400 group-hover:translate-x-0.5"
                          )}
                        />
                      </Link>
                    </SheetClose>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom area (optional user chip) */}
          {user && (user.firstName || user.lastName) && (
            <div className="mt-auto p-3">
              <div className="flex items-center gap-3 rounded-xl border bg-gray-50 px-3 py-2">
                <div className="size-8 rounded-full bg-[#E9F2FF] grid place-items-center">
                  <span className="text-xs font-semibold text-[#1262FF]">
                    {(user.firstName?.[0] || "").toUpperCase()}
                  </span>
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-medium text-gray-800">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-500">Signed in</p>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Tailwind keyframes for staggered list items */}
      <style jsx global>{`
        @keyframes navitem {
          from {
            opacity: 0;
            transform: translateX(-6px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </header>
  );
}
