"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Order = {
  orderId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  productTitle: string;
  quantity: number;
  total: number;
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem("lastOrder");

    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  if (!order) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FCFAF5] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#354231]">
            No Order Found
          </h1>

          <Link
            href="/products"
            className="mt-6 inline-flex rounded-full bg-[#354231] px-7 py-3 text-sm font-bold text-white hover:bg-[#5F7358]"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-3xl">

        {/* Success Card */}

        <div className="rounded-[2rem] border border-[#EAE6DD] bg-white px-6 py-12 text-center shadow-sm sm:px-12">

          {/* Success Icon */}

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E8EFE5] text-4xl">
            ✓
          </div>

          {/* Heading */}

          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            Order Confirmed
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#354231] sm:text-5xl">
            Thank You! 🎉
          </h1>

          <p className="mx-auto mt-4 max-w-lg leading-7 text-[#7A8176]">
            Your order has been placed successfully. We have received your
            order details and will process it shortly.
          </p>

          {/* Order ID */}

          <div className="mt-8 rounded-2xl bg-[#F7F5EF] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8A9185]">
              Order ID
            </p>

            <p className="mt-2 text-xl font-bold text-[#354231]">
              #{order.orderId}
            </p>
          </div>

          {/* Order Details */}

          <div className="mt-6 rounded-2xl border border-[#EAE6DD] p-6 text-left">

            <h2 className="text-lg font-bold text-[#354231]">
              Order Details
            </h2>

            <div className="mt-5 space-y-4">

              <div className="flex justify-between gap-5 text-sm">
                <span className="text-[#8A9185]">
                  Customer
                </span>

                <span className="font-semibold text-[#354231]">
                  {order.name}
                </span>
              </div>

              <div className="flex justify-between gap-5 text-sm">
                <span className="text-[#8A9185]">
                  Product
                </span>

                <span className="text-right font-semibold text-[#354231]">
                  {order.productTitle}
                </span>
              </div>

              <div className="flex justify-between gap-5 text-sm">
                <span className="text-[#8A9185]">
                  Quantity
                </span>

                <span className="font-semibold text-[#354231]">
                  {order.quantity}
                </span>
              </div>

              <div className="flex justify-between gap-5 text-sm">
                <span className="text-[#8A9185]">
                  Email
                </span>

                <span className="font-semibold text-[#354231]">
                  {order.email}
                </span>
              </div>

              <div className="flex justify-between gap-5 text-sm">
                <span className="text-[#8A9185]">
                  Phone
                </span>

                <span className="font-semibold text-[#354231]">
                  {order.phone}
                </span>
              </div>

              <div className="border-t border-[#EAE6DD] pt-4">

                <div className="flex justify-between">

                  <span className="font-bold text-[#354231]">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-[#354231]">
                    ${order.total.toFixed(2)}
                  </span>

                </div>

              </div>

            </div>
          </div>

          {/* Address */}

          <div className="mt-6 rounded-2xl bg-[#F7F5EF] p-5 text-left">

            <p className="text-xs font-semibold uppercase tracking-wider text-[#8A9185]">
              Delivery Address
            </p>

            <p className="mt-2 text-sm leading-6 text-[#354231]">
              {order.address}
            </p>

          </div>

          {/* Buttons */}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">

            <Link
              href="/products"
              className="flex-1 rounded-full bg-[#354231] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#5F7358]"
            >
              Continue Shopping
            </Link>

            <Link
              href="/"
              className="flex-1 rounded-full border border-[#DDD8CC] bg-white px-7 py-4 text-sm font-bold text-[#354231] transition hover:bg-[#F5F3ED]"
            >
              Back to Home
            </Link>

          </div>

        </div>

      </div>
    </main>
  );
}