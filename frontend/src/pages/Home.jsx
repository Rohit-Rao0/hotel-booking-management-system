export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-dark text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-24 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-5xl font-bold leading-[1.2] tracking-wide mb-6">
              Experience Luxury <br />
              <span className="text-primary">Beyond Comfort</span>
            </h1>

            <p className="text-gray-300 text-lg mb-8 max-w-xl">
              Book premium hotels at the best prices. Discover comfort,
              elegance and world-class service in top destinations.
            </p>

            <div className="flex gap-4">
              <a
                href="/hotels"
               className="border border-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-black transition"
              >
                Explore Hotels
              </a>

              <a
                href="/about"
                className="border border-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-black transition"
              >
                Learn More
              </a>
            </div>

            {/* TRUST TEXT */}
            <p className="text-sm text-gray-400 mt-5">
              ✔ 500+ Happy Guests • ✔ Best Price Guarantee • ✔ 24/7 Support
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&q=80"
              alt="Hotel"
              className="rounded-2xl shadow-2xl brightness-90"
            />

            {/* PRICE OVERLAY */}
            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-5 py-3 rounded-lg">
              <p className="text-xs text-gray-300">Starting From</p>
              <p className="text-xl font-bold text-primary">₹2,499 / night</p>
            </div>
          </div>

        </div>
      </section>


      {/* WHY CHOOSE US */}
      <section className="py-24 bg-slate-50 text-slate-900">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-semibold mb-12">Why Choose HotelLux</h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
              <h3 className="text-xl font-semibold">Easy Booking</h3>
              <p className="mt-3 text-gray-600">
                Book hotels in just a few clicks with our simple interface.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
              <h3 className="text-xl font-semibold">Best Prices</h3>
              <p className="mt-3 text-gray-600">
                Guaranteed best prices for all our premium hotels.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
              <h3 className="text-xl font-semibold">24/7 Support</h3>
              <p className="mt-3 text-gray-600">
                Our team is always ready to help you anytime.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* CTA SECTION */}
      <section className="bg-primary py-20 text-center text-black">
        <h2 className="text-4xl font-bold">
          Your Perfect Stay Awaits
        </h2>

        <p className="m-4 text-lg">
          Discover hotels tailored to your comfort and budget.
        </p>

        <a
          href="/hotels"
           className=" mt-4 text-white  border border-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-black transition"
        >
          Browse Hotels
        </a>
      </section>

    </div>
  );
}
