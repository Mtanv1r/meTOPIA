"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";

const navLinks = [
  { name: "হোম", href: "/#home" },
  { name: "দক্ষতা", href: "/#skills" },
  { name: "কাজসমূহ", href: "/#work" },
  { name: "সেবাসমূহ", href: "/#services" },
  { name: "অভিজ্ঞতা", href: "/#testimonial" },
  { name: "লক্ষ্য ও উদ্দেশ্য", href: "/#motive" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header className="pointer-events-none fixed left-0 top-4 z-40 w-full px-4 sm:top-6">
      <div className="mx-auto max-w-5xl">
        {/* Main bar */}
        <motion.nav
          className="pointer-events-auto flex items-center justify-between gap-4 rounded-full border border-white/10 bg-black/60 py-3 pl-6 pr-3 shadow-lg shadow-purple-900/20 backdrop-blur-xl"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Logo */}
          <Link
            href="/#home"
            onClick={closeMenu}
            className="text-xl font-bold text-white"
          >
            Logo<span className="text-purple-500">.</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block whitespace-nowrap rounded-full px-3 py-2 text-sm text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {/* Desktop contact button */}
            <motion.a
              href="/#contact"
              className="hidden whitespace-nowrap rounded-full bg-purple-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500 sm:block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              যোগাযোগ করুন
            </motion.a>

            {/* Hamburger button */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/10 transition-colors hover:bg-white/20 lg:hidden"
            >
              <span
                className={`block h-0.5 w-5 bg-white transition-all duration-300 ${
                  isOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition-all duration-300 ${
                  isOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </motion.nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="pointer-events-auto mt-3 max-h-[75vh] overflow-y-auto rounded-3xl border border-white/10 bg-black/80 p-4 shadow-xl shadow-purple-900/30 backdrop-blur-xl lg:hidden"
              initial={{ y: -20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-xl px-4 py-3 text-center text-white/80 transition-colors hover:bg-purple-600/30 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <motion.a
                href="/#contact"
                onClick={closeMenu}
                className="mt-3 block rounded-full bg-purple-600 px-5 py-3 text-center font-semibold text-white sm:hidden"
                whileTap={{ scale: 0.95 }}
              >
                যোগাযোগ করুন
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;

