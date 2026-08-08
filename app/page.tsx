import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-blue-900 px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-lg font-semibold text-yellow-400">
            WELCOME TO
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            NASAR KHAN CEMENT TRADERS
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white md:text-xl">
            Your Trusted Partner for Cement, Paints, Electrical, Plumbing &
            Construction Materials
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="tel:9948004459"
              className="rounded-lg bg-yellow-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
            >
              📞 Call Now
            </a>

            <a
              href="https://wa.me/919948004459"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-8 py-4 font-bold text-white transition hover:bg-green-400"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl text-center">
          <p className="font-semibold text-blue-700">WHAT WE PROVIDE</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
            Quality Construction Materials
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Everything you need for construction, renovation and maintenance,
            available at competitive prices.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-gray-200 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl">🧱</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Cement
              </h3>
              <p className="mt-2 text-gray-600">
                Quality cement for strong and durable construction.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl">🎨</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Paints
              </h3>
              <p className="mt-2 text-gray-600">
                Paints and supplies for homes, shops and buildings.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl">💡</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Electrical
              </h3>
              <p className="mt-2 text-gray-600">
                Electrical products and essential building supplies.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl">🔧</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Plumbing & Hardware
              </h3>
              <p className="mt-2 text-gray-600">
                Plumbing, hardware, tools and construction essentials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-semibold text-blue-700">ABOUT US</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
            Your Trusted Local Building Material Supplier
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            NASAR KHAN CEMENT TRADERS is a trusted supplier of construction
            materials, cement, paints, electrical items, plumbing products,
            hardware, safety equipment and tools. We provide quality products
            at competitive prices for builders, contractors and homeowners.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-semibold text-blue-700">WHY CHOOSE US</p>

            <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
              Reliable Products. Honest Service.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-blue-900 p-8 text-center text-white">
              <div className="text-4xl">⭐</div>
              <h3 className="mt-4 text-xl font-bold">Quality Products</h3>
              <p className="mt-3 text-blue-100">
                We focus on supplying dependable products for your construction
                needs.
              </p>
            </div>

            <div className="rounded-xl bg-blue-900 p-8 text-center text-white">
              <div className="text-4xl">💰</div>
              <h3 className="mt-4 text-xl font-bold">Competitive Prices</h3>
              <p className="mt-3 text-blue-100">
                Get the materials you need at competitive local prices.
              </p>
            </div>

            <div className="rounded-xl bg-blue-900 p-8 text-center text-white">
              <div className="text-4xl">🤝</div>
              <h3 className="mt-4 text-xl font-bold">Trusted Service</h3>
              <p className="mt-3 text-blue-100">
                Friendly service for builders, contractors and homeowners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section className="bg-blue-900 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Need Construction Materials?
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Contact NASAR KHAN CEMENT TRADERS today for your material
            requirements.
          </p>

          <a
  href="https://maps.app.goo.gl/kbNpFBWK5L7dokZY7"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-6 block text-lg font-semibold text-white transition hover:text-yellow-400"
>
  📍 Thukkuguda, Maheswaram Mandal,
  <br />
  Rangareddy District, Telangana – 501359
  <br />
  <span className="mt-2 inline-block text-sm font-semibold text-yellow-400">
    Open in Google Maps →
  </span>
</a>

<a
  href="tel:9948004459"
  className="mt-3 block text-xl font-bold text-white transition hover:text-yellow-400"
>
  📞 9948004459
</a>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="tel:9948004459"
              className="rounded-lg bg-yellow-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
            >
              Call Us
            </a>

            <a
              href="https://wa.me/919948004459"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-8 py-4 font-bold text-white transition hover:bg-green-400"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 px-6 py-6 text-center text-gray-400">
        <p>
          © {new Date().getFullYear()} NASAR KHAN CEMENT TRADERS. All rights
          reserved.
        </p>
      </footer>
    </main>
  );
}