import Navbar from "../components/Navbar";

const categories = [
  {
    name: "Cement",
    icon: "🧱",
    description: "Strong and reliable cement for all types of construction.",
    brands: ["Maha Cement"],
    products: [
      "OPC Cement",
      "PPC Cement",
      "Construction Cement",
    ],
  },
  {
    name: "Paints",
    icon: "🎨",
    description: "Quality paints and finishing products for homes and buildings.",
    brands: ["Asian Paints", "Kamdhenu Paints"],
    products: [
      "Interior Paints",
      "Exterior Paints",
      "Wall Primers",
      "Wall Putty",
      "Waterproofing Products",
      "Enamel Paints",
    ],
  },
  {
    name: "Electrical",
    icon: "💡",
    description: "Electrical products and accessories from trusted brands.",
    brands: ["Finolex", "Anchor Penta", "Havells", "Surya"],
    products: [
      "Electrical Wires",
      "House Wires",
      "Switches",
      "Sockets",
      "MCBs",
      "LED Bulbs",
      "LED Lights",
      "Electrical Accessories",
    ],
  },
  {
    name: "Plumbing",
    icon: "🔧",
    description: "Reliable plumbing pipes, fittings and accessories.",
    brands: ["Ashirvad"],
    products: [
      "PVC Pipes",
      "CPVC Pipes",
      "UPVC Pipes",
      "Pipe Fittings",
      "Water Supply Pipes",
      "Plumbing Accessories",
    ],
  },
  {
    name: "Hardware & Tools",
    icon: "🛠️",
    description: "Essential hardware and tools for construction and maintenance.",
    brands: ["Quality Hardware Products"],
    products: [
      "Nuts & Bolts",
      "Screws",
      "Nails",
      "Hinges",
      "Locks",
      "Hand Tools",
      "Construction Tools",
      "Safety Products",
    ],
  },
];

export default function Products() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page Header */}
      <section className="bg-blue-900 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-5xl">
          <p className="font-semibold text-yellow-400">
            OUR PRODUCTS
          </p>

          <h1 className="mt-3 text-4xl font-extrabold md:text-6xl">
            Construction Materials & More
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Explore quality construction, painting, electrical, plumbing and
            hardware products from trusted brands.
          </p>
        </div>
      </section>

      {/* Category Quick Links */}
      <section className="border-b bg-white px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <a
              key={category.name}
              href={`#${category.name
                .toLowerCase()
                .replace(/ & /g, "-")
                .replace(/ /g, "-")}`}
              className="rounded-full border border-blue-200 px-5 py-2 font-semibold text-blue-900 transition hover:bg-blue-900 hover:text-white"
            >
              {category.icon} {category.name}
            </a>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl space-y-16">
          {categories.map((category) => (
            <div
              key={category.name}
              id={category.name
                .toLowerCase()
                .replace(/ & /g, "-")
                .replace(/ /g, "-")}
              className="scroll-mt-24"
            >
              {/* Category Heading */}
              <div className="mb-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-4xl">
                    {category.icon}
                  </div>

                  <div>
                    <p className="font-semibold text-blue-700">
                      CATEGORY
                    </p>

                    <h2 className="text-3xl font-bold text-blue-900 md:text-4xl">
                      {category.name}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-gray-600">
                  {category.description}
                </p>
              </div>

              {/* Brand + Products */}
              <div className="grid gap-6 md:grid-cols-2">
                {category.brands.map((brand) => (
                  <div
                    key={brand}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                          Trusted Brand
                        </p>

                        <h3 className="mt-1 text-2xl font-bold text-gray-900">
                          {brand}
                        </h3>
                      </div>

                      <div className="text-4xl">
                        {category.icon}
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="font-semibold text-gray-800">
                        Available Products
                      </p>

                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {category.products.map((product) => (
                          <div
                            key={product}
                            className="rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-700"
                          >
                            ✓ {product}
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/919948004459?text=${encodeURIComponent(
                        `Hello, I would like to enquire about ${brand} products at Nasar Khan Cement Traders.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 block rounded-lg bg-green-500 px-5 py-3 text-center font-bold text-white transition hover:bg-green-400"
                    >
                      💬 Enquire on WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-900 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Looking for a Specific Product?
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Contact us and ask about availability, brands and current prices.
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