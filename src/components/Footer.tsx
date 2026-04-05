import Link from "next/link";
import { Phone, Mail, MapPin, Smartphone, Tablet, Watch, Laptop, Gamepad2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white mt-auto border-t border-[#8B5E3C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-6 group">
              {/* <div className="w-10 h-10 bg-gradient-to-br from-[#A67B5B] to-[#8B5E3C] rounded-xl flex items-center justify-center shadow-lg shadow-[#8B5E3C]/20 group-hover:shadow-[#8B5E3C]/40 transition-all">
                <Phone className="w-5 h-5 text-white" />
              </div> */}
              <span className="text-xl font-black tracking-tighter">
                <span className="text-white">Cash4</span>
                <span className="text-[#8B5E3C]">AnyPhone</span>
              </span>
            </div>
            <p className="text-sm text-[#A3A3A3] leading-relaxed font-medium">
              The UK&apos;s trusted device recycling service. Get the best price for your old phones, tablets, watches,
              laptops &amp; consoles.
            </p>
          </div>

          {/* Sell by Category */}
          <div>
            <h3 className="font-bold text-[11px] uppercase tracking-[0.15em] text-[#6B6B6B] mb-6">Sell by Category</h3>
            <ul className="space-y-3.5">
              {[
                { href: "/sell?cat=phones", label: "Sell Phones", icon: <Smartphone className="w-4 h-4" /> },
                { href: "/sell?cat=tablets", label: "Sell Tablets", icon: <Tablet className="w-4 h-4" /> },
                { href: "/sell?cat=watches", label: "Sell Smartwatches", icon: <Watch className="w-4 h-4" /> },
                { href: "/sell?cat=laptops", label: "Sell Laptops", icon: <Laptop className="w-4 h-4" /> },
                { href: "/sell?cat=consoles", label: "Sell Consoles", icon: <Gamepad2 className="w-4 h-4" /> },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex items-center gap-3 text-sm font-medium text-[#A3A3A3] hover:text-white transition-colors">
                    <span className="text-[#8B5E3C] group-hover:scale-110 transition-transform">{link.icon}</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-[11px] uppercase tracking-[0.15em] text-[#6B6B6B] mb-6">Quick Links</h3>
            <ul className="space-y-3.5">
              {[
                { href: "/sell", label: "All Devices" },
                { href: "/how-it-works", label: "How It Works" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm font-medium text-[#A3A3A3] hover:text-[#8B5E3C] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-[11px] uppercase tracking-[0.15em] text-[#6B6B6B] mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3.5 group cursor-pointer">
                <div className="bg-white/5 p-2 rounded-lg text-[#8B5E3C] group-hover:bg-[#8B5E3C] group-hover:text-white transition-colors">
                  <Mail className="w-4 h-4 shrink-0" />
                </div>
                <span className="text-sm font-medium text-[#A3A3A3] mt-1.5 group-hover:text-white transition-colors">hello@cash4anyphone.co.uk</span>
              </li>
              <li className="flex items-start gap-3.5 group cursor-pointer">
                <div className="bg-white/5 p-2 rounded-lg text-[#8B5E3C] group-hover:bg-[#8B5E3C] group-hover:text-white transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />
                </div>
                <span className="text-sm font-medium text-[#A3A3A3] mt-1.5 group-hover:text-white transition-colors">0800 123 4567</span>
              </li>
              <li className="flex items-start gap-3.5 group cursor-pointer">
                <div className="bg-white/5 p-2 rounded-lg text-[#8B5E3C] group-hover:bg-[#8B5E3C] group-hover:text-white transition-colors">
                  <MapPin className="w-4 h-4 shrink-0" />
                </div>
                <span className="text-sm font-medium text-[#A3A3A3] mt-1.5 group-hover:text-white transition-colors">United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-wide text-[#6B6B6B]">
            &copy; {new Date().getFullYear()} Cash4AnyPhone. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs font-bold tracking-wide text-[#6B6B6B] hover:text-[#8B5E3C] transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs font-bold tracking-wide text-[#6B6B6B] hover:text-[#8B5E3C] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}