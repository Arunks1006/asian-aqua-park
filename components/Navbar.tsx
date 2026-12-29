"use client";

import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { COMPANY } from "@/lib/data";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/industrial-solutions", label: "Industrial & ETP" },
  { href: "/kangen-water", label: "Kangen Water®" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 nav-aqua-glass border-b border-[#d9e8ea]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="Asian Aqua Park Home"
          >
            <SiteImage
              src="/images/home/logo-asian-aqua-park.png"
              alt="Asian Aqua Park Since 2003"
              width={185}
              height={58}
              loading="eager"
              sizes="130px"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Center Clean Nav Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    active
                      ? "text-[#007c8c] font-semibold"
                      : "text-[#4a636a] hover:text-[#16343b]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] rounded-full bg-[#007c8c]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Minimal Aqua Actions */}
          <div className="flex items-center gap-3">
            <a
              href={COMPANY.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#16343b] hover:text-[#007c8c] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#007c8c]" />
              <span>{COMPANY.phone}</span>
            </a>
            <Link
              href="/contact"
              className="btn-aqua hidden sm:inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-white"
            >
              Get Quote
            </Link>

            {/* Mobile Controls */}
            <a
              href={COMPANY.phoneHref}
              aria-label={`Call ${COMPANY.phone}`}
              className="btn-aqua sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-full text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d9e8ea] bg-white text-[#16343b]"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-[#d9e8ea] bg-[#f7fbfb] px-4 py-4 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname === "/"
                  ? "bg-[#e6f3f3] text-[#007c8c] font-semibold"
                  : "text-[#4a636a]"
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#e6f3f3] text-[#007c8c] font-semibold"
                      : "text-[#4a636a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#d9e8ea]">
            <a
              href={COMPANY.phoneHref}
              className="btn-aqua flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {COMPANY.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
