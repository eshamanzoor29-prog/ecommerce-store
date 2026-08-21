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

export default function CartCheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    setCart(savedCart);
  }, []);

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

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  // ==========================================
  // PLACE ORDER
  // ==========================================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (cart.length === 0) {
      return;
    }

    setLoading(true);

    // ==========================================
    // CASH ON DELIVERY
    // ==========================================

    if (form.payment === "Cash on Delivery") {
      const orderId = `SE-${Date.now()}-${Math.floor(
        Math.random() * 10000
      )}`;

      const order = {
        orderId,

        name: form.name,

        email: form.email,

        phone: form.phone,

        address: `${form.address}, ${form.city}`,

        productTitle:
          cart.length === 1
            ? cart[0].title
            : `${cart.length} Products`,

        quantity: totalItems,

        total: subtotal,
      };

      // Save order
      localStorage.setItem(
        "lastOrder",
        JSON.stringify(order)
      );

      // Clear cart
      localStorage.removeItem("cart");

      // Update cart everywhere
      window.dispatchEvent(
        new Event("cartUpdated")
      );

      // Go to success page
      window.location.href =
        "/order-success";

      return;
    }

    // ==========================================
    // CREDIT / DEBIT CARD
    // ==========================================

    try {
      const response = await fetch(
        "/api/create-checkout-session",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            cart,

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
          data.error ||
            "Unable to start payment"
        );
      }

      if (!data.url) {
        throw new Error(
          "Stripe checkout URL not found"
        );
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (error) {
      console.error(
        "Payment Error:",
        error
      );

      alert(
        "Unable to start payment. Please try again."
      );

      setLoading(false);
    }
  };

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (cart.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FCFAF5] px-6">
        <div className="text-center">
          <div className="text-6xl">
            🛒
          </div>

          <h1 className="mt-5 text-3xl font-bold text-[#354231]">
            Your cart is empty
          </h1>

          <p className="mt-3 text-[#7A8176]">
            Add products before checking out.
          </p>

          <Link
            href="/products"
            className="mt-7 inline-flex rounded-full bg-[#354231] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#5F7358]"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  // ==========================================
  // CHECKOUT PAGE
  // ==========================================

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">

        {/* Back */}

        <Link
          href="/cart"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#5F7358] transition hover:text-[#354231]"
        >
          ← Back to Cart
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
            Enter your details to place your
            order.
          </p>
        </div>

        {/* Checkout Grid */}

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

          {/* CUSTOMER FORM */}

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
                required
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
              disabled={loading}
              className="mt-8 w-full rounded-full bg-[#354231] py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#5F7358] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Processing..."
                : "🛍️ Place Order"}
            </button>
          </form>

          {/* ORDER SUMMARY */}

          <div className="h-fit rounded-3xl border border-[#EAE6DD] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#354231]">
              Order Summary
            </h2>

            <p className="mt-2 text-sm text-[#7A8176]">
              {totalItems} item
              {totalItems !== 1
                ? "s"
                : ""}
            </p>

            {/* Products */}

            <div className="mt-6 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-[#EAE6DD] pb-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#F5F3ED]">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold leading-5 text-[#354231]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#7A8176]">
                      Quantity:{" "}
                      {item.quantity}
                    </p>

                    <p className="mt-1 font-bold text-[#5F7358]">
                      $
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}

            <div className="mt-6 space-y-4">

              <div className="flex justify-between text-sm text-[#7A8176]">
                <span>Items</span>
                <span>
                  {totalItems}
                </span>
              </div>

              <div className="flex justify-between text-sm text-[#7A8176]">
                <span>Subtotal</span>
                <span>
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-sm text-[#7A8176]">
                <span>Shipping</span>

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
                    ${subtotal.toFixed(2)}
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
                Your information is safe and
                secure with ShopEase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}