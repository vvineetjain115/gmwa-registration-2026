export default function Home() {
  return (
    <main className="bg-white text-gray-900">

      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-100 px-6">

        {/* Background Blur */}
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange-300/20 blur-3xl"></div>
        <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl"></div>

        {/* Logo */}
        <img
          src="/logo.png"
          alt="GMWA Logo"
          className="mb-8 h-36 w-36 object-contain drop-shadow-xl"
        />

        <p className="rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-orange-600">
          27th Edition
        </p>

        <h1 className="mt-8 text-center text-6xl font-black leading-tight md:text-8xl">
          Garments Fair
        </h1>

        <h2 className="mt-2 text-center text-4xl font-bold text-orange-500 md:text-6xl">
          Hyderabad
        </h2>

        <p className="mt-8 max-w-3xl text-center text-xl text-gray-600">
          Connecting Manufacturers, Wholesalers, Retailers and Fashion
          Businesses under one roof.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl">
            <p className="text-sm text-gray-500">Date</p>
            <p className="font-bold">4 • 5 • 6 August 2026</p>
          </div>

          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl">
            <p className="text-sm text-gray-500">Venue</p>
            <p className="font-bold">
              Classic Gardens, Secunderabad
            </p>
          </div>

        </div>

        <button className="mt-12 rounded-2xl bg-orange-500 px-10 py-5 text-xl font-bold text-white shadow-2xl transition duration-300 hover:-translate-y-1 hover:bg-orange-600">
          Register Now →
        </button>

      </section>

      {/* Statistics */}

      <section className="bg-white py-24">

        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">

          <div className="rounded-3xl border p-8 text-center shadow-lg">
            <h2 className="text-5xl font-black text-orange-500">400+</h2>
            <p className="mt-3 text-gray-600">Brands</p>
          </div>

          <div className="rounded-3xl border p-8 text-center shadow-lg">
            <h2 className="text-5xl font-black text-orange-500">200+</h2>
            <p className="mt-3 text-gray-600">Manufacturers</p>
          </div>

          <div className="rounded-3xl border p-8 text-center shadow-lg">
            <h2 className="text-5xl font-black text-orange-500">10K+</h2>
            <p className="mt-3 text-gray-600">Visitors</p>
          </div>

          <div className="rounded-3xl border p-8 text-center shadow-lg">
            <h2 className="text-5xl font-black text-orange-500">3</h2>
            <p className="mt-3 text-gray-600">Days</p>
          </div>

        </div>

      </section>

      {/* About */}

      <section className="bg-gray-50 py-24">

        <div className="mx-auto max-w-5xl px-6">

          <h2 className="text-center text-5xl font-black">
            Why Attend?
          </h2>

          <p className="mt-8 text-center text-xl leading-9 text-gray-600">
            Experience Hyderabad's premier garments exhibition featuring
            manufacturers, wholesalers, retailers, distributors and fashion
            businesses from across India. Network, discover new products and
            build valuable business relationships.
          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-orange-500 py-24 text-white">

        <div className="mx-auto max-w-5xl text-center">

          <h2 className="text-5xl font-black">
            Ready to Join?
          </h2>

          <p className="mt-6 text-xl opacity-90">
            Register today and secure your place at the 27th Garments Fair Hyderabad.
          </p>

          <button className="mt-10 rounded-2xl bg-white px-10 py-5 text-xl font-bold text-orange-600 shadow-xl transition hover:scale-105">
            Register Now
          </button>

        </div>

      </section>

    </main>
  );
}