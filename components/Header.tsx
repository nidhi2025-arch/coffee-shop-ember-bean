"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#brews", label: "Brews" },
  { href: "#story", label: "Story" },
  { href: "#menu", label: "Menu" },
  { href: "#visit", label: "Visit" },
  { href: "#reviews", label: "Reviews" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell pt-4 sm:pt-6">
        <div className="glass-panel flex items-center justify-between px-4 py-3 sm:px-5">
          <Link href="#home" className="font-primary text-2xl text-[#f7f1ea]">
            Ember & Bean<span className="text-[#d6a376]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e7ddd1] transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="#visit" className="btn-primary hidden sm:inline-flex">
              Book a Table
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#f7f1ea] transition hover:bg-white/[0.1] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <HiOutlineX className="text-xl" /> : <HiOutlineMenuAlt3 className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`fixed inset-x-0 top-0 z-40 lg:hidden transition-transform duration-300 ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="section-shell pt-4 sm:pt-6">
          <div className="glass-panel px-5 py-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-primary text-2xl text-[#f7f1ea]">Ember & Bean.</p>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#f7f1ea]"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
              >
                <HiOutlineX className="text-xl" />
              </button>
            </div>

            <nav className="grid gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#f7f1ea] transition hover:bg-white/[0.08]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="#visit"
              onClick={() => setOpen(false)}
              className="btn-primary mt-5 w-full"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
