export default function Navbar() {
  return (
    <nav className="bg-blue-900 px-6 py-4 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        
        {/* Logo */}
        <a href="/" className="leading-tight">
          <div className="text-lg font-extrabold">
            NASAR KHAN
          </div>
          <div className="text-sm font-semibold text-yellow-400">
            CEMENT TRADERS
          </div>
        </a>

        {/* Menu */}
        <ul className="hidden gap-8 font-medium md:flex">
          <li>
            <a
              href="/"
              className="transition hover:text-yellow-400"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="/products"
              className="transition hover:text-yellow-400"
            >
              Products
            </a>
          </li>

          <li>
            <a
              href="/about"
              className="transition hover:text-yellow-400"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="/contact"
              className="transition hover:text-yellow-400"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Phone */}
        <a
          href="tel:9948004459"
          className="rounded-lg bg-yellow-400 px-4 py-2 font-bold text-black transition hover:bg-yellow-300"
        >
          📞 Call
        </a>
      </div>
    </nav>
  );
}