"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  Smartphone,
  Tablet,
  Watch,
  Laptop,
  Gamepad2,
} from "lucide-react";
import SearchBar from "./SearchBar";

const sellCategories = [
  { href: "/sell?cat=phones", label: "Phones", icon: <Smartphone className="w-4 h-4" />, desc: "iPhones, Samsung, Google & more" },
  { href: "/sell?cat=tablets", label: "Tablets", icon: <Tablet className="w-4 h-4" />, desc: "iPads, Galaxy Tabs & more" },
  { href: "/sell?cat=watches", label: "Smartwatches", icon: <Watch className="w-4 h-4" />, desc: "Apple Watch, Galaxy Watch" },
  { href: "/sell?cat=laptops", label: "Laptops", icon: <Laptop className="w-4 h-4" />, desc: "MacBooks & more" },
  { href: "/sell?cat=consoles", label: "Games Consoles", icon: <Gamepad2 className="w-4 h-4" />, desc: "PlayStation, Xbox, Nintendo" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#F4EDE4]"
          : "bg-white border-b border-[#F4EDE4]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            {/* <div className="w-10 h-10 bg-gradient-to-br from-[#A67B5B] to-[#8B5E3C] rounded-xl flex items-center justify-center shadow-md shadow-[#8B5E3C]/20 group-hover:shadow-lg group-hover:shadow-[#8B5E3C]/30 transition-all">
              <Phone className="w-5 h-5 text-white" />
            </div> */}
            <span className="text-xl font-black tracking-tighter">
              <span className="text-[#1A1A1A]">Cash4</span>
              <span className="text-[#8B5E3C]">AnyPhone</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Sell dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                onMouseEnter={() => setDropdownOpen(true)}
                className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                  dropdownOpen
                    ? "text-[#8B5E3C] bg-[#8B5E3C]/10"
                    : "text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5"
                }`}
              >
                Sell My Device
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {dropdownOpen && (
                <div
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-80 bg-white rounded-2xl shadow-xl shadow-black/5 border border-[#F4EDE4] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2"
                >
                  <div className="p-2">
                    <Link
                      href="/sell"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#FCFAF8] to-[#F4EDE4] hover:from-[#F4EDE4] hover:to-[#E8DACB] transition-colors mb-1"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-[#A67B5B] to-[#8B5E3C] rounded-xl flex items-center justify-center shadow-sm">
                        <Search className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1A1A1A]">All Devices</p>
                        <p className="text-xs font-medium text-[#8B5E3C]">Browse everything we buy</p>
                      </div>
                    </Link>
                    <div className="h-px bg-[#F4EDE4] my-2" />
                    {sellCategories.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#FCFAF8] transition-colors group/item"
                      >
                        <div className="w-8 h-8 bg-[#F4EDE4] group-hover/item:bg-[#8B5E3C]/10 text-[#6B6B6B] group-hover/item:text-[#8B5E3C] rounded-lg flex items-center justify-center transition-colors">
                          {cat.icon}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#1A1A1A] group-hover/item:text-[#8B5E3C] transition-colors">{cat.label}</p>
                          <p className="text-xs font-medium text-[#A3A3A3]">{cat.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/how-it-works" className="px-4 py-2 rounded-xl text-sm font-bold text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5 transition-colors">
              How It Works
            </Link>
            <Link href="/about" className="px-4 py-2 rounded-xl text-sm font-bold text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5 transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="px-4 py-2 rounded-xl text-sm font-bold text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 rounded-xl text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button> */}
            <Link
              href="/sell"
              className="hidden sm:inline-flex items-center px-6 py-2.5 bg-[#8B5E3C] text-white text-sm font-bold rounded-xl hover:bg-[#724D31] transition-all shadow-md shadow-[#8B5E3C]/20 hover:shadow-lg hover:shadow-[#8B5E3C]/30 hover:-translate-y-0.5"
            >
              Get a Quote
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 rounded-xl text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4 animate-in fade-in slide-in-from-top-2">
            <SearchBar onSelect={() => setSearchOpen(false)} />
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F4EDE4] bg-white animate-in fade-in slide-in-from-top-2 shadow-xl">
          <div className="px-4 py-3 space-y-1">
            <p className="px-3 py-2 text-xs font-black text-[#A3A3A3] uppercase tracking-widest">Sell by Category</p>
            {sellCategories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5 transition-colors"
              >
                <div className="w-8 h-8 bg-[#FCFAF8] text-[#8B5E3C] border border-[#F4EDE4] rounded-lg flex items-center justify-center">
                  {cat.icon}
                </div>
                {cat.label}
              </Link>
            ))}
            <div className="h-px bg-[#F4EDE4] my-2" />
            {[
              { href: "/sell", label: "All Devices" },
              { href: "/how-it-works", label: "How It Works" },
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-bold text-[#6B6B6B] hover:text-[#8B5E3C] hover:bg-[#8B5E3C]/5 rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/sell"
              onClick={() => setMobileOpen(false)}
              className="block mt-4 px-5 py-3.5 bg-[#8B5E3C] text-white text-sm font-bold rounded-xl text-center shadow-lg shadow-[#8B5E3C]/20"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}