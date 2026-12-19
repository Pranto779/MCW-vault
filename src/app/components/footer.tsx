import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "All Products", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const categories = [
  { name: "Email Accounts", href: "/category/email" },
  { name: "Business Manager", href: "/category/bm" },
  { name: "Facebook Accounts", href: "/category/facebook" },
  { name: "Instagram Accounts", href: "/category/instagram" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080b16] text-gray-400">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-indigo-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-14 pb-7">

        {/* Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-extrabold tracking-wide text-white">
                MCW <span className="text-violet-500">VAULT</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Your trusted digital marketplace. Discover quality digital
              products with a simple, smooth and convenient experience.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://t.me/mahde3k39"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 hover:bg-sky-500 hover:text-white"
                aria-label="Telegram"
              >
                T
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                aria-label="Facebook"
              >
                f
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500 hover:bg-pink-600 hover:text-white"
                aria-label="Instagram"
              >
                ◎
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 hover:text-violet-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Categories
            </h3>

            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={category.href}
                    className="inline-flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 hover:text-violet-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Need Help?
            </h3>

            <p className="mb-5 text-sm leading-7">
              Have questions or need assistance? Feel free to contact our
              support team.
            </p>

            <a
              href="https://t.me/mahde3k39"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-600/40"
            >
              Contact Support
              <span aria-hidden="true">↗</span>
            </a>

            <p className="mt-4 text-xs text-gray-500">
              Available through Telegram
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">
            © MCW Vault. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Your Trusted Digital Marketplace.
          </p>

          <Link
            href="/"
            className="text-xs font-medium text-gray-400 transition hover:text-violet-400"
          >
            Back to Home ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}