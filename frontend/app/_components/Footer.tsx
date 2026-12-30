import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/products" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My account", href: "/account" },
      { label: "My orders", href: "/account/orders" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

function Footer() {
  return (
    <footer className="border-t-4 border-gold-200 bg-gray-900 text-gray-400">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 md:grid-cols-5">
        <div className="col-span-2">
          <Link href="/" className="text-xl font-bold text-gold-200">
            Gold Laptop
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6">
            Laptops and accessories for work, study and gaming.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-3 text-sm font-semibold text-white">
              {column.title}
            </h2>
            <ul className="space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-gray-800 px-4 py-4 text-center text-xs">
        © {new Date().getFullYear()} Gold Laptop. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
