"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard/ProductCard";

type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  discountPercentage: number;
  thumbnail: string;
};

const categories = [
  "All",
  "Beauty",
  "Fragrances",
  "Furniture",
  "Groceries",
  "Home Decoration",
  "Kitchen Accessories",
  "Laptops",
  "Mens Shirts",
  "Mens Shoes",
  "Mens Watches",
  "Mobile Accessories",
  "Motorcycle",
  "Skin Care",
  "Smartphones",
  "Sports Accessories",
  "Sunglasses",
  "Tablets",
  "Tops",
  "Vehicle",
  "Womens Bags",
  "Womens Dresses",
  "Womens Jewellery",
  "Womens Shoes",
  "Womens Watches",
];

const categoryMap: Record<string, string> = {
  Beauty: "beauty",
  Fragrances: "fragrances",
  Furniture: "furniture",
  Groceries: "groceries",
  "Home Decoration": "home-decoration",
  "Kitchen Accessories": "kitchen-accessories",
  Laptops: "laptops",
  "Mens Shirts": "mens-shirts",
  "Mens Shoes": "mens-shoes",
  "Mens Watches": "mens-watches",
  "Mobile Accessories": "mobile-accessories",
  Motorcycle: "motorcycle",
  "Skin Care": "skin-care",
  Smartphones: "smartphones",
  "Sports Accessories": "sports-accessories",
  Sunglasses: "sunglasses",
  Tablets: "tablets",
  Tops: "tops",
  Vehicle: "vehicle",
  "Womens Bags": "womens-bags",
  "Womens Dresses": "womens-dresses",
  "Womens Jewellery": "womens-jewellery",
  "Womens Shoes": "womens-shoes",
  "Womens Watches": "womens-watches",
};

const TOTAL_PAGES = 4;

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // ==========================================
  // FETCH ALL PRODUCTS FROM API
  // ==========================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=0"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ==========================================
  // FILTER PRODUCTS
  // ==========================================

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === categoryMap[selectedCategory];

    return matchesSearch && matchesCategory;
  });

  // ==========================================
  // PAGINATION
  // ==========================================

  const productsPerPage = Math.ceil(
    filteredProducts.length / TOTAL_PAGES
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts =
    productsPerPage > 0
      ? filteredProducts.slice(
          startIndex,
          startIndex + productsPerPage
        )
      : [];

  // ==========================================
  // RESET PAGE WHEN SEARCH/CATEGORY CHANGES
  // ==========================================

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory]);

  // ==========================================
  // CHANGE PAGE
  // ==========================================

  const changePage = (page: number) => {
    if (page < 1 || page > TOTAL_PAGES) {
      return;
    }

    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // CLEAR FILTERS
  // ==========================================

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            Our Collection
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#354231] sm:text-5xl">
            All Products
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#7A8176]">
            Discover our complete collection of carefully
            selected products.
          </p>
        </div>

        {/* ================= SEARCH + CATEGORY ================= */}

        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-4 sm:flex-row">

          {/* SEARCH */}

          <div className="relative flex-1">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg">
              🔎
            </span>

            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-full border border-[#DDD8CC] bg-white py-4 pl-12 pr-5 text-sm text-[#354231] shadow-sm outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
            />
          </div>

          {/* CATEGORY */}

          <div className="relative w-full sm:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full cursor-pointer appearance-none rounded-full border border-[#DDD8CC] bg-white px-5 py-4 pr-12 text-sm font-medium text-[#354231] shadow-sm outline-none transition focus:border-[#5F7358] focus:ring-2 focus:ring-[#5F7358]/10"
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category === "All"
                    ? "All Categories"
                    : category}
                </option>
              ))}
            </select>

            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-sm text-[#687064]">
              ▼
            </span>
          </div>
        </div>

        {/* ================= ACTIVE FILTERS ================= */}

        {(search || selectedCategory !== "All") && (
          <div className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center gap-3">

            {search && (
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#5F7358] shadow-sm">
                Search: "{search}"
              </span>
            )}

            {selectedCategory !== "All" && (
              <span className="rounded-full bg-[#E8EFE5] px-4 py-2 text-xs font-semibold text-[#5F7358]">
                Category: {selectedCategory}
              </span>
            )}

            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-semibold text-[#C8795A] transition hover:text-[#354231]"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* ================= PRODUCT COUNT ================= */}

        <div className="mt-12 flex items-center justify-between border-b border-[#EAE6DD] pb-5">
          <p className="text-sm text-[#687064]">
            Showing{" "}
            <span className="font-bold text-[#354231]">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>
        </div>

        {/* ================= LOADING ================= */}

        {loading ? (
          <div className="flex min-h-[350px] items-center justify-center">
            <div className="text-center">
              <div className="text-4xl">
                🛍️
              </div>

              <p className="mt-4 text-sm text-[#7A8176]">
                Loading products...
              </p>
            </div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            {/* ================= PRODUCT GRID ================= */}

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {currentProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.title}
                  category={product.category}
                  price={product.price}
                  oldPrice={Math.round(
                    product.price /
                      (1 -
                        product.discountPercentage /
                          100)
                  )}
                  rating={product.rating}
                  image={product.thumbnail}
                />
              ))}

            </div>

            {/* ================= PAGINATION ================= */}

            <div className="mt-12 flex items-center justify-center gap-2">

              {/* PREVIOUS */}

              <button
                type="button"
                onClick={() =>
                  changePage(currentPage - 1)
                }
                disabled={currentPage === 1}
                className="flex h-10 min-w-10 items-center justify-center rounded-full border border-[#DDD8CC] bg-white px-4 text-sm font-semibold text-[#354231] transition hover:bg-[#F5F3ED] disabled:cursor-not-allowed disabled:opacity-40"
              >
                ←
              </button>

              {/* PAGE NUMBERS */}

              {[1, 2, 3, 4].map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() =>
                    changePage(page)
                  }
                  className={`flex h-10 min-w-10 items-center justify-center rounded-full px-4 text-sm font-semibold transition ${
                    currentPage === page
                      ? "bg-[#354231] text-white"
                      : "border border-[#DDD8CC] bg-white text-[#354231] hover:bg-[#F5F3ED]"
                  }`}
                >
                  {page}
                </button>
              ))}

              {/* NEXT */}

              <button
                type="button"
                onClick={() =>
                  changePage(currentPage + 1)
                }
                disabled={currentPage === 4}
                className="flex h-10 min-w-10 items-center justify-center rounded-full border border-[#DDD8CC] bg-white px-4 text-sm font-semibold text-[#354231] transition hover:bg-[#F5F3ED] disabled:cursor-not-allowed disabled:opacity-40"
              >
                →
              </button>
            </div>

            {/* PAGE INFO */}

            <p className="mt-4 text-center text-sm text-[#7A8176]">
              Page{" "}
              <span className="font-semibold text-[#354231]">
                {currentPage}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#354231]">
                {TOTAL_PAGES}
              </span>
            </p>
          </>
        ) : (
          /* ================= NO RESULTS ================= */

          <div className="mt-10 flex min-h-[350px] items-center justify-center rounded-3xl border border-[#EAE6DD] bg-white">
            <div className="text-center">
              <div className="text-5xl">
                🔍
              </div>

              <h2 className="mt-4 text-2xl font-bold text-[#354231]">
                No products found
              </h2>

              <p className="mt-2 text-sm text-[#7A8176]">
                Try another product name or category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-full bg-[#354231] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5F7358]"
              >
                View All Products
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}