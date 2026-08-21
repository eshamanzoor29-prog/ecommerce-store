"use client";

import { useCallback, useEffect, useState } from "react";

type ProductQuantityProps = {
  product: {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
  };
};

type CartItem = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

const getCart = (): CartItem[] => {
  try {
    const savedCart = localStorage.getItem("cart");

    if (!savedCart) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart;
  } catch (error) {
    console.error("Failed to read cart:", error);
    return [];
  }
};

export default function ProductQuantity({
  product,
}: ProductQuantityProps) {
  const [quantity, setQuantity] = useState<number | null>(null);

  // --------------------------------
  // GET EXISTING PRODUCT QUANTITY
  // --------------------------------

  const getProductQuantity = useCallback(() => {
    const cart = getCart();

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    return existingProduct?.quantity ?? 1;
  }, [product.id]);

  // --------------------------------
  // SYNC WITH LOCAL STORAGE
  // --------------------------------

  const syncQuantity = useCallback(() => {
    const existingQuantity = getProductQuantity();

    setQuantity(existingQuantity);
  }, [getProductQuantity]);

  // --------------------------------
  // LOAD QUANTITY
  // --------------------------------

  useEffect(() => {
    syncQuantity();

    const handleCartUpdate = () => {
      syncQuantity();
    };

    const handlePageShow = () => {
      syncQuantity();
    };

    const handleFocus = () => {
      syncQuantity();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncQuantity();
      }
    };

    window.addEventListener(
      "cartUpdated",
      handleCartUpdate
    );

    window.addEventListener(
      "pageshow",
      handlePageShow
    );

    window.addEventListener(
      "focus",
      handleFocus
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdate
      );

      window.removeEventListener(
        "pageshow",
        handlePageShow
      );

      window.removeEventListener(
        "focus",
        handleFocus
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [syncQuantity]);

  // --------------------------------
  // PLUS
  // --------------------------------

  const increaseQuantity = () => {
    setQuantity((current) => {
      const currentQuantity = current ?? 1;

      return currentQuantity + 1;
    });
  };

  // --------------------------------
  // MINUS
  // --------------------------------

  const decreaseQuantity = () => {
    setQuantity((current) => {
      const currentQuantity = current ?? 1;

      return Math.max(1, currentQuantity - 1);
    });
  };

  // --------------------------------
  // ADD / UPDATE CART
  // --------------------------------

  const addToCart = () => {
    try {
      const currentQuantity = quantity ?? 1;

      const existingCart = getCart();

      const existingProduct = existingCart.find(
        (item) => item.id === product.id
      );

      let updatedCart: CartItem[];

      if (existingProduct) {
        // Product already exists
        // Update its quantity
        updatedCart = existingCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: currentQuantity,
              }
            : item
        );
      } else {
        // New product
        updatedCart = [
          ...existingCart,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: currentQuantity,
          },
        ];
      }

      // --------------------------------
      // SAVE CART
      // --------------------------------

      localStorage.setItem(
        "cart",
        JSON.stringify(updatedCart)
      );

      // --------------------------------
      // KEEP CURRENT QUANTITY
      // --------------------------------

      setQuantity(currentQuantity);

      // --------------------------------
      // NOTIFY OTHER COMPONENTS
      // --------------------------------

      window.dispatchEvent(
        new Event("cartUpdated")
      );

      alert(
        `${currentQuantity} ${product.title} added to cart!`
      );
    } catch (error) {
      console.error(
        "Failed to update cart:",
        error
      );
    }
  };

  // --------------------------------
  // PREVENT UI FLASH OF 1
  // --------------------------------

  if (quantity === null) {
    return (
      <div className="mt-8">
        <p className="mb-3 text-sm font-semibold text-[#354231]">
          Quantity
        </p>

        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-full border border-[#DDD8CC] bg-white" />

          <span className="min-w-8 text-center text-lg font-bold text-[#354231]">
            ...
          </span>

          <div className="h-11 w-11 rounded-full border border-[#DDD8CC] bg-white" />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">

      {/* QUANTITY */}

      <p className="mb-3 text-sm font-semibold text-[#354231]">
        Quantity
      </p>

      <div className="flex items-center gap-4">

        {/* MINUS */}

        <button
          type="button"
          onClick={decreaseQuantity}
          disabled={quantity === 1}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD8CC] bg-white text-xl text-[#354231] transition hover:bg-[#F5F3ED] disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>

        {/* NUMBER */}

        <span className="min-w-8 text-center text-lg font-bold text-[#354231]">
          {quantity}
        </span>

        {/* PLUS */}

        <button
          type="button"
          onClick={increaseQuantity}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD8CC] bg-white text-xl text-[#354231] transition hover:bg-[#F5F3ED]"
        >
          +
        </button>

      </div>

      {/* TOTAL */}

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#F7F5EF] px-5 py-4">

        <span className="text-sm text-[#7A8176]">
          Total
        </span>

        <span className="text-xl font-bold text-[#354231]">
          ${(product.price * quantity).toFixed(2)}
        </span>

      </div>

      {/* ADD TO CART */}

      <button
        type="button"
        onClick={addToCart}
        className="mt-4 w-full rounded-full bg-[#354231] px-8 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#5F7358]"
      >
        🛒 Add {quantity} to Cart
      </button>

    </div>
  );
}