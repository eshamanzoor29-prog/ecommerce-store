"use client";

import { useEffect, useState } from "react";

type WishlistButtonProps = {
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
};

export default function WishlistButton({
  productId,
  title,
  price,
  thumbnail,
}: WishlistButtonProps) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    const exists = wishlist.some(
      (item: { id: number }) => item.id === productId
    );

    setAdded(exists);
  }, [productId]);

  const handleClick = () => {
    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    const exists = wishlist.some(
      (item: { id: number }) => item.id === productId
    );

    if (exists) {
      const updatedWishlist = wishlist.filter(
        (item: { id: number }) => item.id !== productId
      );

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      );

      setAdded(false);

      alert("💔 Product removed from wishlist");
    } else {
      const updatedWishlist = [
        ...wishlist,
        {
          id: productId,
          title,
          price,
          thumbnail,
        },
      ];

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      );

      setAdded(true);

      alert("❤️ Product added to wishlist!");
    }

    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  return (
    <button
      type="button"
      aria-label={
        added ? "Remove from wishlist" : "Add to wishlist"
      }
      onClick={handleClick}
      className={`flex h-11 w-11 items-center justify-center rounded-full border bg-white text-xl shadow-sm transition duration-300 ${
        added
          ? "border-[#C8795A] text-[#C8795A]"
          : "border-[#DDD8CC] text-[#354231] hover:border-[#C8795A] hover:text-[#C8795A]"
      }`}
    >
      {added ? "♥" : "♡"}
    </button>
  );
}