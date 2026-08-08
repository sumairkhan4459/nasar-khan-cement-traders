import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <section className="bg-blue-900 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="font-semibold text-yellow-400">GET IN TOUCH</p>

          <h1 className="mt-3 text-4xl font-extrabold md:text-6xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Have a question about our products or need construction materials?
            Contact NASAR KHAN CEMENT TRADERS today.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">

          {/* Location */}
          <a
            href="https://maps.app.goo.gl/kbNpFBWK5L7dokZY7"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-5xl">📍</div>

            <h2 className="mt-5 text-2xl font-bold text-blue-900">
              Visit Us
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Thukkuguda, Maheswaram Mandal,
              <br />
              Rangareddy District,
              <br />
              Telangana – 501359
            </p>

            <p className="mt-5 font-semibold text-blue-700">
              Open in Google Maps →
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:9948004459"
            className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-5xl">📞</div>

            <h2 className="mt-5 text-2xl font-bold text-blue-900">
              Call Us
            </h2>

            <p className="mt-4 text-xl font-bold text-gray-800">
              9948004459
            </p>

            <p className="mt-5 font-semibold text-blue-700">
              Tap to Call →
            </p>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/919948004459"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-5xl">💬</div>

            <h2 className="mt-5 text-2xl font-bold text-blue-900">
              WhatsApp
            </h2>

            <p className="mt-4 text-gray-600">
              Send us a message on WhatsApp for product enquiries.
            </p>

            <p className="mt-5 font-semibold text-green-600">
              Message Us →
            </p>
          </a>
        </div>
      </section>

      {/* Business Information */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-semibold text-blue-700">NASAR KHAN CEMENT TRADERS</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-900 md:text-4xl">
            We Are Here to Help
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
            Whether you are building a new home, working on a construction
            project or renovating your property, contact us for information
            about product availability and current prices.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-gray-50 p-6">
              <div className="text-3xl">🧱</div>
              <h3 className="mt-3 font-bold text-blue-900">
                Construction Materials
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Cement and other essential building materials.
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-6">
              <div className="text-3xl">⚡</div>
              <h3 className="mt-3 font-bold text-blue-900">
                Electrical Products
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Wires, switches, bulbs and electrical accessories.
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-6">
              <div className="text-3xl">🔧</div>
              <h3 className="mt-3 font-bold text-blue-900">
                Plumbing & Hardware
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Pipes, fittings, hardware and construction tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-blue-900 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Need a Product?
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Call us or send a WhatsApp message to check availability and
            current prices.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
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