"use client";

import Image from "next/image";
import Link from "next/link";
import WishlistButton from "@/components/WishlistButton/WishlistButton";

type ProductCardProps = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  image: string;
};

type CartItem = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

export default function ProductCard({
  id,
  name,
  category,
  price,
  oldPrice,
  rating,
  image,
}: ProductCardProps) {
  const discount = oldPrice
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : 0;

  const addToCart = () => {
    const existingCart: CartItem[] = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = existingCart.find(
      (item) => item.id === id
    );

    let updatedCart: CartItem[];

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        {
          id,
          title: name,
          price,
          thumbnail: image,
          quantity: 1,
        },
      ];
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    // Cart ko immediately update karne ke liye
    window.dispatchEvent(new Event("cartUpdated"));

    alert(`${name} added to cart 🛒`);
  };

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-[#EAE6DD] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* ================================= */}
      {/* WHOLE CARD CLICKABLE LINK */}
      {/* ================================= */}

      <Link
        href={`/products/${id}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${name}`}
      />

      {/* ================================= */}
      {/* PRODUCT IMAGE */}
      {/* ================================= */}

      <div className="relative h-72 overflow-hidden bg-[#F5F3ED]">

        {/* Discount */}

        {discount > 0 && (
          <span className="absolute left-4 top-4 z-20 rounded-full bg-[#C8795A] px-3 py-1.5 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}

        <div className="absolute right-4 top-4 z-30">
          <WishlistButton
            productId={id}
            title={name}
            price={price}
            thumbnail={image}
          />
        </div>

        {/* Product Image */}

        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />

      </div>

      {/* ================================= */}
      {/* PRODUCT INFO */}
      {/* ================================= */}

      <div className="p-5">

        {/* Category */}

        <p className="text-xs font-semibold uppercase tracking-wider text-[#8A9185]">
          {category}
        </p>

        {/* Product Name */}

        <h3 className="mt-2 line-clamp-1 text-lg font-bold text-[#354231] transition group-hover:text-[#C8795A]">
          {name}
        </h3>

        {/* Rating */}

        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm text-[#C8795A]">
            ★★★★★
          </span>

          <span className="text-xs text-[#8A9185]">
            {rating}
          </span>
        </div>

        {/* Price */}

        <div className="mt-4 flex items-center gap-3">

          <span className="text-xl font-bold text-[#354231]">
            ${price}
          </span>

          {oldPrice && (
            <span className="text-sm text-[#A3A69F] line-through">
              ${oldPrice}
            </span>
          )}

        </div>

        {/* ================================= */}
        {/* ADD TO CART */}
        {/* ================================= */}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();

            addToCart();
          }}
          className="relative z-30 mt-5 w-full rounded-full bg-[#354231] py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#5F7358]"
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}