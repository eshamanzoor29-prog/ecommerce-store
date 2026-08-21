
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FCFAF5]">

      {/* ================= HERO ================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* Left Content */}

            <div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
                About ShopEase
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#354231] sm:text-5xl lg:text-6xl">
                Shopping made
                <span className="block text-[#C8795A]">
                  simple & enjoyable.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-[#7A8176]">
                Welcome to ShopEase — a modern online shopping experience
                created to make discovering and buying products simple,
                smooth, and enjoyable.
              </p>

              <p className="mt-4 max-w-xl leading-7 text-[#7A8176]">
                From everyday essentials to lifestyle products, we bring
                everything together in one beautiful and easy-to-use
                shopping experience.
              </p>

              {/* CTA */}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-full bg-[#354231] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#5F7358]"
                >
                  Explore Products →
                </Link>

                <Link
                  href="/wishlist"
                  className="inline-flex items-center justify-center rounded-full border border-[#DDD8CC] bg-white px-7 py-4 text-sm font-bold text-[#354231] transition hover:bg-[#F5F3ED]"
                >
                  ♡ My Wishlist
                </Link>

              </div>

            </div>


            {/* Right Visual */}

            <div className="relative">

              <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-[#E8EFE5]" />

              <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-[#F1DDD4]" />

              <div className="relative rounded-[2rem] border border-[#EAE6DD] bg-white p-6 shadow-xl">

                <div className="rounded-[1.5rem] bg-[#F5F3ED] p-10">

                  <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-[2rem] bg-[#29212d] text-6xl shadow-lg">
                    🛍️
                  </div>

                  <div className="mt-8 text-center">

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
                      ShopEase
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-[#354231]">
                      — by Esha ✨
                    </h2>

                    <p className="mt-3 text-sm text-[#7A8176]">
                      Your little corner for effortless shopping.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ================= STATS ================= */}

      <section className="border-y border-[#EAE6DD] bg-white px-6 py-12 sm:px-10 lg:px-16">

        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">

          <div className="text-center">

            <p className="text-4xl font-bold text-[#354231]">
              100+
            </p>

            <p className="mt-2 text-sm text-[#7A8176]">
              Products
            </p>

          </div>

          <div className="text-center">

            <p className="text-4xl font-bold text-[#354231]">
              25+
            </p>

            <p className="mt-2 text-sm text-[#7A8176]">
              Categories
            </p>

          </div>

          <div className="text-center">

            <p className="text-4xl font-bold text-[#354231]">
              100%
            </p>

            <p className="mt-2 text-sm text-[#7A8176]">
              Customer Focused
            </p>

          </div>

        </div>

      </section>


      {/* ================= OUR STORY ================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16">

        <div className="mx-auto max-w-6xl">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            {/* Story Card */}

            <div className="rounded-[2rem] border border-[#EAE6DD] bg-white p-8 shadow-sm sm:p-10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8EFE5] text-2xl">
                ✨
              </div>

              <h2 className="mt-6 text-3xl font-bold text-[#354231]">
                Our Story
              </h2>

              <p className="mt-5 leading-8 text-[#7A8176]">
                ShopEase was created with one simple idea: online shopping
                should feel effortless.
              </p>

              <p className="mt-4 leading-8 text-[#7A8176]">
                Instead of making customers search through complicated
                interfaces, we wanted to create a clean, modern, and
                comfortable shopping experience where products are easy
                to discover and purchasing feels simple.
              </p>

            </div>


            {/* Mission */}

            <div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
                What We Believe
              </p>

              <h2 className="mt-4 text-3xl font-bold text-[#354231] sm:text-4xl">
                More than just
                <span className="text-[#C8795A]">
                  {" "}shopping.
                </span>
              </h2>

              <p className="mt-5 leading-8 text-[#7A8176]">
                We believe a good online store should be easy to navigate,
                visually appealing, and enjoyable to use from the first
                click to checkout.
              </p>

              <div className="mt-8 space-y-5">

                {/* Value 1 */}

                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1DDD4]">
                    🛒
                  </div>

                  <div>

                    <h3 className="font-bold text-[#354231]">
                      Easy Shopping
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#7A8176]">
                      A simple experience designed around you.
                    </p>

                  </div>

                </div>


                {/* Value 2 */}

                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5]">
                    💚
                  </div>

                  <div>

                    <h3 className="font-bold text-[#354231]">
                      Customer First
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#7A8176]">
                      Every feature is designed with the customer in mind.
                    </p>

                  </div>

                </div>


                {/* Value 3 */}

                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F3ED]">
                    ✨
                  </div>

                  <div>

                    <h3 className="font-bold text-[#354231]">
                      Modern Experience
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#7A8176]">
                      Clean design, smooth navigation, and effortless
                      browsing.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= WHY SHOPENASE ================= */}

      <section className="bg-[#354231] px-6 py-20 sm:px-10 lg:px-16">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
              Why ShopEase
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Everything you need,
              <span className="text-[#E6B29D]">
                {" "}in one place.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#D8DDD5]">
              We focus on creating an experience that feels simple,
              reliable, and enjoyable.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {/* Card 1 */}

            <div className="rounded-3xl bg-white/10 p-7 backdrop-blur-sm">

              <div className="text-3xl">
                🔎
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                Easy Discovery
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#D8DDD5]">
                Find products quickly with search, categories, and
                organized collections.
              </p>

            </div>


            {/* Card 2 */}

            <div className="rounded-3xl bg-white/10 p-7 backdrop-blur-sm">

              <div className="text-3xl">
                ❤️
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                Wishlist
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#D8DDD5]">
                Save your favorite products and come back to them
                whenever you want.
              </p>

            </div>


            {/* Card 3 */}

            <div className="rounded-3xl bg-white/10 p-7 backdrop-blur-sm">

              <div className="text-3xl">
                🔒
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                Smooth Checkout
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#D8DDD5]">
                A straightforward checkout experience from cart to
                order confirmation.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16">

        <div className="mx-auto max-w-4xl rounded-[2rem] border border-[#EAE6DD] bg-white px-6 py-14 text-center shadow-sm sm:px-12">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C8795A]">
            Ready to Shop?
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#354231] sm:text-4xl">
            Find something you'll love. 💚
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#7A8176]">
            Explore our collection and discover your next favorite
            product.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-flex rounded-full bg-[#354231] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#5F7358]"
          >
            Start Shopping →
          </Link>

        </div>

      </section>

    </main>
  );
}

