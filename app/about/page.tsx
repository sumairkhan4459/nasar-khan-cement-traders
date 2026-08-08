import Navbar from "../components/Navbar";

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Page Header */}
      <section className="bg-blue-900 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-5xl">
          <p className="font-semibold text-yellow-400">ABOUT US</p>

          <h1 className="mt-3 text-4xl font-extrabold md:text-6xl">
            NASAR KHAN CEMENT TRADERS
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Your trusted local partner for construction materials, electrical
            products, paints, plumbing supplies and hardware.
          </p>
        </div>
      </section>

      {/* About Business */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-semibold text-blue-700">WHO WE ARE</p>

            <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
              Your Trusted Construction Material Supplier
            </h2>

            <p className="mt-6 leading-8 text-gray-700">
              NASAR KHAN CEMENT TRADERS is a local supplier of construction and
              building materials serving customers in Thukkuguda, Maheswaram
              Mandal, Rangareddy District, Telangana.
            </p>

            <p className="mt-4 leading-8 text-gray-700">
              We provide a wide range of products for builders, contractors,
              homeowners and other customers involved in construction,
              renovation and maintenance.
            </p>

            <p className="mt-4 leading-8 text-gray-700">
              Our product range includes cement, paints, electrical materials,
              plumbing products, hardware, tools and other construction
              essentials.
            </p>
          </div>

          <div className="rounded-2xl bg-blue-900 p-8 text-white shadow-lg">
            <div className="text-5xl">🏗️</div>

            <h3 className="mt-5 text-2xl font-bold">
              Everything You Need for Construction
            </h3>

            <p className="mt-4 leading-7 text-blue-100">
              From cement and paints to electrical, plumbing and hardware
              products, we aim to make it easier for customers to find the
              materials they need in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-semibold text-blue-700">WHAT WE OFFER</p>

            <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
              Our Main Product Categories
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="text-4xl">🧱</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Cement
              </h3>
              <p className="mt-2 text-gray-600">
                Quality cement for strong and durable construction.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="text-4xl">🎨</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Paints
              </h3>
              <p className="mt-2 text-gray-600">
                Paints, primers, putty and related products.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="text-4xl">💡</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Electrical
              </h3>
              <p className="mt-2 text-gray-600">
                Wires, switches, bulbs and electrical accessories.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="text-4xl">🔧</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Plumbing & Hardware
              </h3>
              <p className="mt-2 text-gray-600">
                Pipes, fittings, hardware, tools and accessories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-semibold text-blue-700">WHY US</p>

            <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
              Why Choose Nasar Khan Cement Traders?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 p-8 text-center">
              <div className="text-4xl">⭐</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Quality Products
              </h3>
              <p className="mt-3 text-gray-600">
                We focus on supplying reliable products from recognized
                brands.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-8 text-center">
              <div className="text-4xl">💰</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Competitive Prices
              </h3>
              <p className="mt-3 text-gray-600">
                We aim to offer competitive prices for construction materials.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-8 text-center">
              <div className="text-4xl">🤝</div>
              <h3 className="mt-4 text-xl font-bold text-blue-900">
                Customer Service
              </h3>
              <p className="mt-3 text-gray-600">
                We are here to help customers find the right materials for
                their needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-semibold text-blue-700">FIND US</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
            Visit Our Shop
          </h2>

          <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
            <div className="text-5xl">📍</div>

            <a
  href="https://maps.app.goo.gl/kbNpFBWK5L7dokZY7"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-5 block text-lg font-semibold text-gray-900 transition hover:text-blue-700"
>
  📍 Thukkuguda, Maheswaram Mandal,
  <br />
  Rangareddy District, Telangana – 501359
  <br />
  <span className="mt-2 inline-block text-sm font-semibold text-blue-700">
    Open in Google Maps →
  </span>
</a>

            <a
  href="tel:9948004459"
  className="mt-4 block text-xl font-bold text-blue-900 transition hover:text-blue-700"
>
  📞 9948004459
</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-900 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Need Construction Materials?
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Contact us for product availability and current prices.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="tel:9948004459"
              className="rounded-lg bg-yellow-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
            >
              📞 Call Us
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