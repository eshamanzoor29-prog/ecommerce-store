"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

type CheckoutPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function CheckoutPage({
  params,
}: CheckoutPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery",
  });

  useEffect(() => {
    async function loadProduct() {
      try {
        const { id } = await params;

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        const discountedPrice =
          data.price -
          (data.price * data.discountPercentage) / 100;

        setProduct({
          id: data.id,
          title: data.title,
          price: discountedPrice,
          thumbnail: data.thumbnail,
        });
      } catch (error) {
        console.error("Failed to load product:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [params]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ========================================
  // PLACE ORDER
  // ========================================

 const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (!product) return;

  // CREDIT / DEBIT CARD
  if (form.payment === "Credit / Debit Card") {
    try {
      const response = await fetch(
        "/api/create-checkout-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cart: [
              {
                title: product.title,
                price: product.price,
                quantity: 1,
              },
            ],
            customer: {
              name: form.name,
              email: form.email,
              phone: form.phone,
              address: form.address,
              city: form.city,
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to start payment"
        );
      }

      if (!data.url) {
        throw new Error(
          "Stripe Checkout URL not received"
        );
      }

      window.location.href = data.url;
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Unable to start payment. Please try again.");
    }

    return;
  }

  // CASH ON DELIVERY
  const orderId =
    "ORD-" +
    Math.floor(100000 + Math.random() * 900000);

  const order = {
    orderId,
    name: form.name,
    email: form.email,
    phone: form.phone,
    address: form.address,
    city: form.city,
    payment: form.payment,
    productId: product.id,
    productTitle: product.title,
    quantity: 1,
    total: product.price,
    orderDate: new Date().toISOString(),
    status: "Order Placed",
  };

  localStorage.setItem(
    "lastOrder",
    JSON.stringify(order)
  );

  const existingOrders = JSON.parse(
    localStorage.getItem("orders") || "[]"
  );

  localStorage.setItem(
    "orders",
    JSON.stringify([...existingOrders, order])
  );

  window.location.href = "/order-success";
};
  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FCFAF5]">
        <div className="text-center">
          <div className="text-5xl">
            🛍️
          </div>

          <p className="mt-4 text-sm text-[#7A8176]">
            Loading checkout...
          </p>
        </div>
      </main>
    );
  }

  // ========================================
  // PRODUCT NOT FOUND
  // ========================================

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FCFAF5]">
        <div className="text-center">

          <div className="text-5xl">
            😕
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#354231]">
            Product not found
          </h1>

          <Link
            href="/wishlist"
            className="mt-6 inline-flex rounded-full bg-[#354231] px-7 py-3 text-sm font-semibold text-white"
          >
            Back to Wishlist
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-12 sm:px-10 lg:px-16">

      <div className="mx-auto max-w-6xl">

        {/* Back */}

        <Link
          href="/wishlist"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#5F7358] transition hover:text-[#354231]"
        >
          ← Back to Wishlist
        </Link>

        {/* Heading */}

        <div className="mb-10">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            Secure Checkout
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#354231] sm:text-5xl">
            Complete Your Order
          </h1>

          <p className="mt-3 text-[#7A8176]">
            Enter your details to place your order.
          </p>

        </div>

        {/* Checkout Grid */}

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

          {/* ================= FORM ================= */}

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#EAE6DD] bg-white p-6 shadow-sm sm:p-8"
          >

            <h2 className="text-2xl font-bold text-[#354231]">
              Customer Information
            </h2>

            {/* Name */}

            <div className="mt-6">

              <label className="mb-2 block text-sm font-semibold text-[#354231]">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-2xl border border-[#DDD8CC] bg-[#FCFAF5] px-5 py-3.5 text-sm text-[#354231] outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
              />

            </div>

            {/* Email */}

            <div className="mt-5">

              <label className="mb-2 block text-sm font-semibold text-[#354231]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                className="w-full rounded-2xl border border-[#DDD8CC] bg-[#FCFAF5] px-5 py-3.5 text-sm text-[#354231] outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
              />

            </div>

            {/* Phone */}

            <div className="mt-5">

              <label className="mb-2 block text-sm font-semibold text-[#354231]">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="03XX XXXXXXX"
                required
                className="w-full rounded-2xl border border-[#DDD8CC] bg-[#FCFAF5] px-5 py-3.5 text-sm text-[#354231] outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
              />

            </div>

            {/* Address */}

            <div className="mt-5">

              <label className="mb-2 block text-sm font-semibold text-[#354231]">
                Delivery Address
              </label>

              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="House / Street / Area"
                required
                className="w-full rounded-2xl border border-[#DDD8CC] bg-[#FCFAF5] px-5 py-3.5 text-sm text-[#354231] outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
              />

            </div>

            {/* City */}

            <div className="mt-5">

              <label className="mb-2 block text-sm font-semibold text-[#354231]">
                City
              </label>

              <select
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-[#DDD8CC] bg-[#FCFAF5] px-5 py-3.5 text-sm text-[#354231] outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
              >

                <option value="">
                  Select your city
                </option>

                <option value="Islamabad">
                  Islamabad
                </option>

                <option value="Rawalpindi">
                  Rawalpindi
                </option>

                <option value="Lahore">
                  Lahore
                </option>

                <option value="Karachi">
                  Karachi
                </option>

                <option value="Peshawar">
                  Peshawar
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>

            {/* Payment */}

            <div className="mt-5">

              <label className="mb-2 block text-sm font-semibold text-[#354231]">
                Payment Method
              </label>

              <select
                name="payment"
                value={form.payment}
                onChange={handleChange}
                className="w-full rounded-2xl border border-[#DDD8CC] bg-[#FCFAF5] px-5 py-3.5 text-sm text-[#354231] outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
              >

                <option value="Cash on Delivery">
                  Cash on Delivery
                </option>

                <option value="Credit / Debit Card">
                  Credit / Debit Card
                </option>

              </select>

            </div>

            {/* Place Order */}

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-[#354231] py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#5F7358]"
            >
              🛍️ Place Order
            </button>

          </form>

          {/* ================= ORDER SUMMARY ================= */}

          <div className="h-fit rounded-3xl border border-[#EAE6DD] bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold text-[#354231]">
              Order Summary
            </h2>

            {/* Product */}

            <div className="mt-6 flex gap-4">

              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#F5F3ED]">

                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  className="object-contain p-3"
                />

              </div>

              <div>

                <h3 className="font-semibold leading-6 text-[#354231]">
                  {product.title}
                </h3>

                <p className="mt-2 font-bold text-[#5F7358]">
                  ${product.price.toFixed(2)}
                </p>

              </div>

            </div>

            {/* Summary */}

            <div className="mt-7 space-y-4 border-t border-[#EAE6DD] pt-6">

              <div className="flex justify-between text-sm text-[#7A8176]">

                <span>
                  Subtotal
                </span>

                <span>
                  ${product.price.toFixed(2)}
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
                    ${product.price.toFixed(2)}
                  </span>

                </div>

              </div>

            </div>

            {/* Secure */}

            <div className="mt-6 rounded-2xl bg-[#F7F5EF] p-4">

              <p className="text-sm font-semibold text-[#354231]">
                🔒 Secure Checkout
              </p>

              <p className="mt-1 text-xs leading-5 text-[#7A8176]">
                Your information is safe and secure with ShopEase.
              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}