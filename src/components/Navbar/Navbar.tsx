"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#EAE6DD] bg-[#fffdf9]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">

        {/* Logo */}
        <Link href="/" className="group">
          <div className="flex items-center gap-2">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29212d] text-lg font-bold text-white transition group-hover:bg-[#C8795A]">
              S
            </div>

            <span className="text-xl font-bold tracking-tight text-[#29212d]">
              🛍️ ShopEase{" "}
              <span className="text-[#C8795A]">
                — by Esha ✨
              </span>
            </span>

          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          {/* Home */}
          <Link
            href="/"
            className={`relative pb-1 text-sm font-medium transition ${
              isActive("/")
                ? "font-bold text-[#C8795A]"
                : "text-[#4d4250] hover:text-[#C8795A]"
            }`}
          >
            Home

            {isActive("/") && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#C8795A]" />
            )}
          </Link>

          {/* Products */}
          <Link
            href="/products"
            className={`relative pb-1 text-sm font-medium transition ${
              isActive("/products")
                ? "font-bold text-[#C8795A]"
                : "text-[#4d4250] hover:text-[#C8795A]"
            }`}
          >
            Products

            {isActive("/products") && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#C8795A]" />
            )}
          </Link>

          {/* About */}
          <Link
            href="/about"
            className={`relative pb-1 text-sm font-medium transition ${
              isActive("/about")
                ? "font-bold text-[#C8795A]"
                : "text-[#4d4250] hover:text-[#C8795A]"
            }`}
          >
            About

            {isActive("/about") && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#C8795A]" />
            )}
          </Link>

        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-md transition ${
              isActive("/wishlist")
                ? "bg-[#C8795A] text-white"
                : "bg-[#29212d] text-white hover:bg-[#C8795A]"
            }`}
          >
            <span className="text-base">
              ♡
            </span>

            <span>
              Wishlist
            </span>
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-md transition ${
              isActive("/cart")
                ? "bg-[#C8795A] text-white"
                : "bg-[#29212d] text-white hover:bg-[#C8795A]"
            }`}
          >
            <span>
              🛒
            </span>

            <span>
              View Cart
            </span>
          </Link>

        </div>

      </nav>
    </header>
  );
}