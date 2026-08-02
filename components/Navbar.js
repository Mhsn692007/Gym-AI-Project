"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/trainers", label: "Trainers" },
  { href: "/membership", label: "Membership" },
  { href: "/ai-planner", label: "AI Planner" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gym-black/90 backdrop-blur-md border-b border-gym-gray-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <svg
                className="w-7 h-7"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="10" width="5" height="12" rx="1.5" fill="#B91C1C" />
                <rect x="7" y="13" width="4" height="6" rx="1" fill="#B91C1C" />
                <rect x="11" y="15" width="10" height="2" rx="0.5" fill="white" />
                <rect x="21" y="13" width="4" height="6" rx="1" fill="#B91C1C" />
                <rect x="25" y="10" width="5" height="12" rx="1.5" fill="#B91C1C" />
              </svg>
              <span className="text-2xl font-black tracking-tight">
                <span className="text-gym-red">IRON</span>
                <span className="text-white">FORGE</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-gym-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden p-2 text-gym-white/70 hover:text-white"
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-[min(380px,85vw)] z-50 bg-neutral-800/30 backdrop-blur-2xl border-l border-white/10 shadow-2xl rounded-l-2xl transition-transform duration-300 ease-in-out ${
          isOpen
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-white/10">
          <span className="text-lg font-black tracking-tight">
            <span className="text-gym-red">IRON</span>
            <span className="text-white">FORGE</span>
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-gym-white/70 hover:text-white"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="px-4 py-4 overflow-y-auto max-h-[calc(100vh-4rem)]">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-gym-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
