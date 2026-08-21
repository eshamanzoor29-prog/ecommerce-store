"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type WishlistProduct = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<WishlistProduct[]>([]);

  useEffect(() => {
    const loadWishlist = () => {
      const savedWishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      setWishlist(savedWishlist);
    };

    loadWishlist();

    window.addEventListener("wishlistUpdated", loadWishlist);

    return () => {
      window.removeEventListener(
        "wishlistUpdated",
        loadWishlist
      );
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-12 sm:px-10 lg:px-16">

      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            Saved Products
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#354231] sm:text-5xl">
            My Wishlist ♡
          </h1>

          <p className="mt-3 text-[#7A8176]">
            Products you saved for later.
          </p>
        </div>

        {/* Empty Wishlist */}

        {wishlist.length === 0 ? (

          <div className="mt-12 rounded-3xl border border-[#EAE6DD] bg-white px-6 py-20 text-center shadow-sm">

            <div className="text-6xl">
              ♡
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#354231]">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-[#7A8176]">
              Click the heart button on any product to
              save it to your wishlist.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-full bg-[#29212d] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#a855f7]"
            >
              Browse Products
            </Link>

          </div>

        ) : (

          /* Wishlist Products */

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {wishlist.map((product) => (

              <div
                key={product.id}
                className="group overflow-hidden rounded-3xl border border-[#EAE6DD] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Image */}

                <Link href={`/products/${product.id}`}>

                  <div className="relative h-64 bg-[#F5F3ED]">

                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      className="object-contain p-6 transition duration-500 group-hover:scale-105"
                    />

                  </div>

                </Link>

                {/* Info */}

                <div className="p-5">

                  <Link href={`/products/${product.id}`}>

                    <h2 className="line-clamp-2 font-bold text-[#354231] transition hover:text-[#C8795A]">
                      {product.title}
                    </h2>

                  </Link>

                  <p className="mt-3 text-xl font-bold text-[#5F7358]">
                    ${product.price.toFixed(2)}
                  </p>

                  {/* Buttons */}

                  <div className="mt-5 flex gap-2">

                    {/* View Product */}

                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 rounded-full border border-[#DDD8CC] bg-white py-3 text-center text-sm font-semibold text-[#354231] transition hover:bg-[#F5F3ED]"
                    >
                      View
                    </Link>

                    {/* Buy Now */}

                    <Link
                      href={`/checkout/${product.id}`}
                      className="flex-1 rounded-full bg-[#354231] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#5F7358]"
                    >
                      Buy Now
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}