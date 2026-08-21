"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type CartItem = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const loadCart = () => {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      setCart(savedCart);
    };

    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener(
        "cartUpdated",
        loadCart
      );
    };
  }, []);

  const updateQuantity = (
  id: number,
  change: number
) => {
  const updatedCart = cart.map((item) =>
    item.id === id
      ? {
          ...item,
          quantity: Math.max(
            1,
            item.quantity + change
          ),
        }
      : item
  );

  setCart(updatedCart);

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );

  // Tell product detail page that cart changed
  window.dispatchEvent(
    new Event("cartUpdated")
  );
};

  const removeItem = (id: number) => {
  const updatedCart = cart.filter(
    (item) => item.id !== id
  );

  setCart(updatedCart);

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );

  // Tell other components cart changed
  window.dispatchEvent(
    new Event("cartUpdated")
  );
};

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-12 sm:px-10 lg:px-16">

      <div className="mx-auto max-w-6xl">

        {/* Header */}

        <div className="mb-10">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            Your Shopping Bag
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#354231]">
            Shopping Cart
          </h1>

          <p className="mt-2 text-[#7A8176]">
            {totalItems} item
            {totalItems !== 1 ? "s" : ""} in your cart
          </p>

        </div>


        {cart.length === 0 ? (

          /* Empty Cart */

          <div className="rounded-3xl border border-[#EAE6DD] bg-white px-6 py-20 text-center shadow-sm">

            <div className="text-6xl">
              🛒
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#354231]">
              Your cart is empty
            </h2>

            <p className="mt-2 text-[#7A8176]">
              Looks like you haven't added anything yet.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-full bg-[#354231] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#5F7358]"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="grid gap-8 lg:grid-cols-[1fr_350px]">

            {/* Cart Items */}

            <div className="space-y-4">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-3xl border border-[#EAE6DD] bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >

                  {/* Image */}

                  <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-[#F5F3ED] sm:h-28 sm:w-28">

                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-contain p-3"
                    />

                  </div>


                  {/* Info */}

                  <div className="flex-1">

                    <h2 className="text-lg font-bold text-[#354231]">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-lg font-bold text-[#5F7358]">
                      ${item.price.toFixed(2)}
                    </p>


                    {/* Quantity */}

                    <div className="mt-4 flex items-center gap-3">

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            -1
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD8CC] text-[#354231] hover:bg-[#F5F3ED]"
                      >
                        −
                      </button>

                      <span className="w-6 text-center font-bold text-[#354231]">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            1
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD8CC] text-[#354231] hover:bg-[#F5F3ED]"
                      >
                        +
                      </button>

                    </div>

                  </div>


                  {/* Item Total */}

                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">

                    <p className="font-bold text-[#354231]">
                      $
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        removeItem(item.id)
                      }
                      className="text-sm font-semibold text-[#C8795A] hover:text-[#354231]"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>


            {/* Summary */}

            <div className="h-fit rounded-3xl border border-[#EAE6DD] bg-white p-6 shadow-sm">

              <h2 className="text-xl font-bold text-[#354231]">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex justify-between text-sm text-[#7A8176]">

                  <span>
                    Items
                  </span>

                  <span>
                    {totalItems}
                  </span>

                </div>


                <div className="flex justify-between text-sm text-[#7A8176]">

                  <span>
                    Subtotal
                  </span>

                  <span>
                    ${total.toFixed(2)}
                  </span>

                </div>


                <div className="flex justify-between text-sm text-[#7A8176]">

                  <span>
                    Shipping
                  </span>

                  <span className="font-semibold text-[#5F7358]">
                    Free
                  </span>

                </div>


                <div className="border-t border-[#EAE6DD] pt-4">

                  <div className="flex justify-between">

                    <span className="font-bold text-[#354231]">
                      Total
                    </span>

                    <span className="text-2xl font-bold text-[#354231]">
                      ${total.toFixed(2)}
                    </span>

                  </div>

                </div>

              </div>


            <Link
  href="/checkout/cart"
  className="mt-7 flex w-full items-center justify-center rounded-full bg-[#354231] py-4 text-sm font-bold text-white transition hover:bg-[#5F7358]"
>
  Proceed to Checkout
</Link>

            </div>

          </div>

        )}

      </div>

    </main>
  );
}