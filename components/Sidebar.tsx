"use client";

import Link from "next/link";
import Image from "next/image";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

type SidebarProps = {
  user?: { firstName?: string; lastName?: string };
};

// ✅ Normalize path helper
function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export default function Sidebar({ user }: SidebarProps) {
  const rawPath = usePathname() || "/";
  const pathname = normalize(rawPath);

  const isRootActive = pathname === "/";

  return (
    <section className="sidebar">
      {/* ---------- Sidebar Navigation ---------- */}
      <nav className="flex flex-col gap-4">
        {/* ---------- Logo / Home Link (no gradient) ---------- */}
        <Link
          href="/"
          className={cn(
            "mb-12 flex cursor-pointer items-center gap-2 rounded-lg py-2 px-3 xl:px-4 transition-all hover:bg-gray-100"
          )}
          aria-current={isRootActive ? "page" : undefined}
        >
          <Image
            src="/icons/logo.svg"
            alt="Horizon Logo"
            width={34}
            height={34}
            className="size-[24px] max-xl:size-14"
          />
          <h1 className="sidebar-logo">Horizon</h1>
        </Link>

        {/* ---------- Sidebar Links ---------- */}
        <div className="flex flex-col gap-1">
          {sidebarLinks.map((item) => {
            const route = normalize(
              item.route.startsWith("/") ? item.route : `/${item.route}`
            );

            const isActive =
              route === "/"
                ? pathname === "/"
                : pathname === route || pathname.startsWith(`${route}/`);

            return (
              <Link
                key={item.label}
                href={route}
                className={cn(
                  "sidebar-link flex items-center gap-3 rounded-lg px-3 py-2 transition-all",
                  isActive
                    ? "bg-gradient-to-r from-[#0179FE] via-[#4893FF] to-[#A5D8FF] text-white shadow-sm"
                    : "hover:bg-gray-100 text-gray-700"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {/* ---------- Icon ---------- */}
                <Image
                  src={item.imgURL}
                  alt={item.label}
                  width={20}
                  height={20}
                  className={cn(
                    "transition-all",
                    isActive ? "brightness-200 invert-0" : "brightness-100"
                  )}
                />

                {/* ---------- Label ---------- */}
                <span
                  className={cn(
                    "sidebar-label font-medium transition-colors",
                    isActive ? "text-white" : "text-gray-700"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ---------- Footer (User Info) ---------- */}
      {user && (
        <div className="footer border-t border-gray-200 px-4 py-3">
          <div className="footer_name">
            <span className="text-gray-700 text-[14px] font-semibold">
              {user.firstName?.charAt(0)}
            </span>
          </div>

          <div className="footer_email">
            <span className="text-[14px] font-semibold text-gray-900">
              {user.firstName} {user.lastName}
            </span>
            <span className="text-[12px] text-gray-500">Logged in</span>
          </div>
        </div>
      )}
    </section>
  );
}
