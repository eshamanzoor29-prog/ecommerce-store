"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import ProductQuantity from "@/components/ProductQuantity/ProductQuantity";
import WishlistButton from "@/components/WishlistButton/WishlistButton";
import ProductImageSlider from "@/components/ProductImageSlider/ProductImageSlider";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  returnPolicy: string;
  thumbnail: string;
  images: string[];
};

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function ProductDetailPage({
  params,
}: ProductPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const { id } = await params;

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data: Product = await response.json();

        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [params]);

  // Loading
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FCFAF5]">
        <div className="text-center">
          <div className="text-5xl">🛍️</div>

          <p className="mt-4 text-sm text-[#7A8176]">
            Loading product...
          </p>
        </div>
      </main>
    );
  }

  // Error
  if (error || !product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FCFAF5] px-6">
        <div className="text-center">
          <div className="text-5xl">😕</div>

          <h1 className="mt-5 text-2xl font-bold text-[#354231]">
            Product not found
          </h1>

          <Link
            href="/products"
            className="mt-6 inline-flex rounded-full bg-[#354231] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5F7358]"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}

        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#5F7358] transition hover:text-[#354231]"
        >
          ← Back to Products
        </Link>

        {/* Product Details */}

        <div className="grid overflow-hidden rounded-[2rem] border border-[#EAE6DD] bg-white shadow-sm lg:grid-cols-2">

          {/* LEFT — PRODUCT IMAGE */}

          <div className="bg-[#F5F3ED] p-8 lg:p-12">
            <ProductImageSlider
              images={product.images}
              thumbnail={product.thumbnail}
              title={product.title}
            />
          </div>

          {/* RIGHT — PRODUCT INFORMATION */}

          <div className="flex flex-col justify-center p-8 lg:p-12">

            {/* Category */}

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
              {product.category}
            </p>

            {/* Title */}

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#354231] sm:text-5xl">
              {product.title}
            </h1>

            {/* Rating */}

            <div className="mt-5 flex items-center gap-3">
              <span className="text-lg text-[#C8795A]">
                ★★★★★
              </span>

              <span className="font-semibold text-[#4F584B]">
                {product.rating}
              </span>

              <span className="text-sm text-[#8A9185]">
                Customer rating
              </span>
            </div>

            {/* Price */}

            <div className="mt-7 flex items-center gap-4">
              <span className="text-4xl font-bold text-[#354231]">
                ${discountedPrice.toFixed(2)}
              </span>

              <span className="text-xl text-[#A3A69F] line-through">
                ${product.price.toFixed(2)}
              </span>

              <span className="rounded-full bg-[#C8795A] px-3 py-1 text-xs font-bold text-white">
                -{Math.round(product.discountPercentage)}%
              </span>
            </div>

            {/* Description */}

            <p className="mt-7 leading-7 text-[#7A8176]">
              {product.description}
            </p>

            {/* Product Info */}

            <div className="mt-8 grid grid-cols-2 gap-4">

              {/* Brand */}

              <div className="rounded-2xl bg-[#F7F5EF] p-4">
                <p className="text-xs uppercase tracking-wider text-[#8A9185]">
                  Brand
                </p>

                <p className="mt-1 font-semibold text-[#354231]">
                  {product.brand || "Premium"}
                </p>
              </div>

              {/* Availability */}

              <div className="rounded-2xl bg-[#F7F5EF] p-4">
                <p className="text-xs uppercase tracking-wider text-[#8A9185]">
                  Availability
                </p>

                <p className="mt-1 font-semibold text-[#354231]">
                  {product.availabilityStatus}
                </p>
              </div>

            </div>

            {/* QUANTITY + ADD TO CART */}

            <ProductQuantity
              product={{
                id: product.id,
                title: product.title,
                price: discountedPrice,
                thumbnail: product.thumbnail,
              }}
            />

            {/* WISHLIST */}

            <div className="mt-8 flex items-center gap-4">
              <WishlistButton
                productId={product.id}
                title={product.title}
                price={discountedPrice}
                thumbnail={product.thumbnail}
              />
            </div>

            {/* EXTRA INFORMATION */}

            <div className="mt-8 space-y-3 border-t border-[#EAE6DD] pt-6">

              <p className="text-sm text-[#687064]">
                🚚 <strong>Shipping:</strong>{" "}
                {product.shippingInformation}
              </p>

              <p className="text-sm text-[#687064]">
                ↩️ <strong>Returns:</strong>{" "}
                {product.returnPolicy}
              </p>

              <p className="text-sm text-[#687064]">
                🛡️ <strong>Warranty:</strong>{" "}
                {product.warrantyInformation}
              </p>

              <p className="text-sm text-[#687064]">
                📦 <strong>Stock:</strong>{" "}
                {product.stock} available
              </p>

            </div>

          </div>
        </div>
      </div>
    </main>
  );
}