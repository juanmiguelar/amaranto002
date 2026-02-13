"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/servicios", label: "Servicios" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            {/* Brand logo image */}
            <Image
              src="/logo.webp"
              alt="Amaranto logo"
              width={36}
              height={36}
              className="rounded-full"
              priority
            />
            <span className="font-heading font-bold text-xl text-primary tracking-tight">
              Amaranto
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-primary font-medium transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contacto"
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full font-bold text-sm transition-colors shadow-sm shadow-orange-200"
            >
              Agendar Cita
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden p-2 rounded-lg hover:bg-orange-50 text-gray-700 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-20 px-6 md:hidden animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4 text-lg font-medium text-gray-800">
            {/* Mobile menu brand logo */}
            <div className="flex items-center gap-3 mb-2">
              <Image
                src="/logo.webp"
                alt="Amaranto logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-heading font-bold text-xl text-primary">
                Amaranto
              </span>
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 border-b border-gray-100 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contacto"
              className="mt-4 bg-primary text-white py-3 rounded-xl text-center font-bold shadow-md shadow-orange-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Agendar Cita
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
