import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#0F2D45] px-5 py-10 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-8 md:flex-row md:items-center">

          <div>
            <Link
              href="/"
              className="font-serif text-2xl font-semibold tracking-tight"
            >
              Salaam Ridwat<span className="text-[#D6A84B]">.</span>
            </Link>

            <p className="mt-2 text-[10px] uppercase tracking-[0.17em] text-white/55">
              Thoughtful websites, built around you.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-4 text-[12px] text-white/75">
            <Link href="/services" className="transition hover:text-[#E5C47C]">
              Services
            </Link>

            <Link href="/work" className="transition hover:text-[#E5C47C]">
              My Work
            </Link>

            <Link href="/about" className="transition hover:text-[#E5C47C]">
              About
            </Link>

            <Link href="/contact" className="transition hover:text-[#E5C47C]">
              Contact
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 text-[10px] text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Salaam Ridwat. All rights reserved.</p>

          <a
            href="#top"
            className="transition hover:text-[#E5C47C]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}