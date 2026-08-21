import CategoryCard from "@/components/CategoryCard/CategoryCard";

export default function Home() {
  return (
    <main className="bg-[#fffdf9]">

      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden">

        {/* Decorative shapes */}

        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#f6e9ff] blur-3xl" />

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#ffe8dc] blur-3xl" />


        <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6 py-16 sm:px-10 lg:px-16">

          <div className="grid w-full items-center gap-16 lg:grid-cols-2">


            {/* ================= LEFT CONTENT ================= */}

            <div className="max-w-2xl">

              {/* Badge */}

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#eadcf3] bg-white px-4 py-2 shadow-sm">

                <span className="h-2 w-2 rounded-full bg-[#C8795A]" />

                <span className="text-sm font-medium text-[#6b5575]">
                  New season is here
                </span>

              </div>


              {/* Heading */}

              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-[#29212d] sm:text-6xl lg:text-7xl">

                Find pieces

                <br />

                <span className="text-[#C8795A]">
                  you’ll love.
                </span>

              </h1>


              {/* Description */}

              <p className="mt-7 max-w-xl text-lg leading-8 text-[#756b78]">

                Discover beautifully curated fashion, accessories and
                everyday essentials made to match your style.

              </p>


              {/* Buttons */}

              <div className="mt-9 flex flex-wrap items-center gap-4">

                <a
                  href="/products"
                  className="rounded-full bg-[#354231] px-8 py-4 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#5F7358]"
                >
                  Shop Collection
                </a>


                <a
                  href="#categories"
                  className="rounded-full border border-[#ded5df] bg-white px-8 py-4 text-sm font-semibold text-[#4d4250] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C8795A] hover:text-[#C8795A]"
                >
                  Explore Categories
                </a>

              </div>


              {/* Stats */}

              <div className="mt-12 flex flex-wrap gap-8 border-t border-[#eee7ef] pt-7">

                <div>

                  <p className="text-2xl font-bold text-[#29212d]">
                    10K+
                  </p>

                  <p className="mt-1 text-sm text-[#8b818d]">
                    Happy customers
                  </p>

                </div>


                <div>

                  <p className="text-2xl font-bold text-[#29212d]">
                    500+
                  </p>

                  <p className="mt-1 text-sm text-[#8b818d]">
                    Curated products
                  </p>

                </div>


                <div>

                  <p className="text-2xl font-bold text-[#29212d]">
                    4.9/5
                  </p>

                  <p className="mt-1 text-sm text-[#8b818d]">
                    Customer rating
                  </p>

                </div>

              </div>

            </div>


            {/* ================= RIGHT VISUAL ================= */}

            <div className="relative mx-auto flex h-[430px] w-full max-w-[500px] items-center justify-center">

              <div className="absolute h-[340px] w-[340px] rounded-full bg-[#f4e7ff]" />

              <div className="absolute right-5 top-5 h-24 w-24 rounded-full bg-[#ffdcca]" />

              <div className="absolute bottom-8 left-5 h-16 w-16 rounded-full bg-[#e8d7ff]" />


              <div className="relative flex h-[360px] w-[300px] items-center justify-center rounded-[150px] bg-gradient-to-br from-[#faf2ff] to-[#ffece3] shadow-2xl shadow-[#b78ac8]/20">

                <div className="text-center">

                  <div className="text-8xl">
                    🛍️
                  </div>

                  <p className="mt-5 text-sm font-semibold tracking-widest text-[#7b657f]">
                    SHOP • STYLE • REPEAT
                  </p>

                </div>

              </div>


              {/* Floating Card */}

              <div className="absolute bottom-12 right-0 rounded-2xl border border-white bg-white/95 px-5 py-4 shadow-xl backdrop-blur">

                <p className="text-xs text-[#938895]">
                  Trending now
                </p>

                <p className="mt-1 font-semibold text-[#302632]">
                  New arrivals ✨
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CATEGORIES SECTION ================= */}

      <section
        id="categories"
        className="bg-white px-6 py-24 sm:px-10 lg:px-16"
      >

        <div className="mx-auto max-w-7xl">


          {/* Heading */}

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
                Shop by category
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#354231] sm:text-4xl">
                Find your everyday favorites
              </h2>

              <p className="mt-3 max-w-xl text-[#7A8176]">
                Explore our carefully selected categories and discover
                something made for your style.
              </p>

            </div>


            <a
              href="/products"
              className="w-fit text-sm font-semibold text-[#5F7358] transition hover:text-[#354231]"
            >
              View all products →
            </a>

          </div>


          {/* Category Cards */}

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">


            <CategoryCard
              title="Fashion"
              description="Modern pieces designed for your everyday style."
              emoji="👗"
              href="/categories/fashion"
            />


            <CategoryCard
              title="Accessories"
              description="Complete your look with the perfect details."
              emoji="👜"
              href="/categories/accessories"
            />


            <CategoryCard
              title="Beauty"
              description="Discover products made for your self-care routine."
              emoji="✨"
              href="/categories/beauty"
            />


            <CategoryCard
              title="Lifestyle"
              description="Beautiful essentials for your everyday life."
              emoji="🏠"
              href="/categories/lifestyle"
            />

          </div>

        </div>

      </section>


      {/* ================= BOTTOM CTA ================= */}

      <section className="bg-[#354231] px-6 py-20 sm:px-10 lg:px-16">

        <div className="mx-auto max-w-5xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            ShopEase
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Find something you’ll love.
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#D8DED4]">
            Browse our collection and discover products selected
            especially for your everyday style.
          </p>

          <a
            href="/products"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold text-[#354231] transition duration-300 hover:-translate-y-1 hover:bg-[#F5F3ED]"
          >
            Explore Products
          </a>

        </div>

      </section>

    </main>
  );
}