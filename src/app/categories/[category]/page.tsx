import ProductCard from "@/components/ProductCard/ProductCard";

type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  thumbnail: string;
  discountPercentage: number;
};

type CategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

/*
  Home ke 4 categories ko DummyJSON ki
  actual categories ke saath map kar rahe hain.
*/

const categoryMap: Record<string, string[]> = {
  fashion: [
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-dresses",
    "womens-shoes",
    "womens-watches",
    "tops",
  ],

  accessories: [
    "womens-bags",
    "womens-jewellery",
    "sunglasses",
  ],

  beauty: [
    "beauty",
    "skin-care",
    "fragrances",
  ],

  lifestyle: [
    "home-decoration",
    "furniture",
    "kitchen-accessories",
    "groceries",
  ],
};

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { category } = await params;

  const categories = categoryMap[category];

  /*
    Agar category exist nahi karti
  */

  if (!categories) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FCFAF5]">

        <div className="text-center">

          <h1 className="text-3xl font-bold text-[#354231]">
            Category not found
          </h1>

          <p className="mt-3 text-[#7A8176]">
            Sorry, this category doesn't exist.
          </p>

        </div>

      </main>
    );
  }

  /*
    Har sub-category se products fetch karenge.
    limit=0 ka matlab available products ki complete list.
  */

  const responses = await Promise.all(
    categories.map(async (item) => {
      const response = await fetch(
        `https://dummyjson.com/products/category/${item}?limit=0`,
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        return { products: [] };
      }

      return response.json();
    })
  );

  /*
    Sab categories ke products ko
    ek single array mein combine kar rahe hain.
  */

  const products: Product[] = responses.flatMap(
    (data) => data.products || []
  );

  /*
    Duplicate products remove karna
  */

  const uniqueProducts = Array.from(
    new Map(products.map((product) => [product.id, product])).values()
  );

  const categoryName =
    category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <main className="min-h-screen bg-[#FCFAF5] px-6 py-16 sm:px-10 lg:px-16">

      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            Shop category
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#354231] sm:text-5xl">
            {categoryName}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#7A8176]">
            Explore our carefully selected{" "}
            {categoryName.toLowerCase()} collection and discover
            products you'll love.
          </p>

        </div>


        {/* ================= PRODUCT COUNT ================= */}

        <div className="mt-12 flex items-center justify-between border-b border-[#EAE6DD] pb-6">

          <p className="text-sm font-medium text-[#687064]">

            Showing{" "}

            <span className="font-bold text-[#354231]">
              {uniqueProducts.length}
            </span>{" "}

            products

          </p>

        </div>


        {/* ================= PRODUCTS GRID ================= */}

        {uniqueProducts.length > 0 ? (

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {uniqueProducts.map((product) => (

              <ProductCard
                key={product.id}
                id={product.id}
                name={product.title}
                category={product.category}
                price={product.price}
                oldPrice={Math.round(
                  product.price /
                    (1 - product.discountPercentage / 100)
                )}
                rating={product.rating}
                image={product.thumbnail}
              />

            ))}

          </div>

        ) : (

          /* ================= NO PRODUCTS ================= */

          <div className="flex min-h-[300px] items-center justify-center">

            <div className="text-center">

              <div className="text-5xl">
                🛍️
              </div>

              <h2 className="mt-4 text-2xl font-bold text-[#354231]">
                No products found
              </h2>

              <p className="mt-2 text-[#7A8176]">
                We couldn't find products in this category.
              </p>

            </div>

          </div>

        )}

      </div>

    </main>
  );
}