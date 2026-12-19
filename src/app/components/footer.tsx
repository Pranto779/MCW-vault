import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080b16]">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-black tracking-wider text-white">
            MCW <span className="text-violet-500">VAULT</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            Your trusted digital marketplace. Discover quality digital
            products at affordable prices with a simple and convenient
            shopping experience.
          </p>
        </div>

        <div className="my-10 h-px bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">
            © 2026 MCW Vault. All rights reserved.
          </p>

          <div className="flex flex-col items-center gap-2 sm:items-end">
            <Link
              href="/"
              className="text-xs font-medium text-gray-400 transition hover:text-violet-400"
            >
              Your Trusted Digital Marketplace
            </Link>

            <Link
              href="/developer"
              className="text-xs font-semibold text-gray-400 transition hover:text-violet-400"
            >
              Developed with ❤️ by{" "}
              <span className="text-violet-400">Pranto Ray</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}