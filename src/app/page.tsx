"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Shield,
  Banknote,
  Truck,
  CheckCircle,
  Smartphone,
  Tablet,
  Watch,
  Laptop,
  Gamepad2,
  Heart,
  Phone,
  Sparkles,
  Zap,
  Search,
  Package,
  Circle,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
  ScaleOnHover,
} from "@/components/AnimatedSection";
import SearchBar from "@/components/SearchBar";
import DeviceImage from "@/components/DeviceImage";
import { brands, devices, getMaxPrice, getDevicesByCategory } from "@/data/products";

const popularDeviceSlugs = [
  "iphone-16-pro-max",
  "iphone-15-pro-max",
  "samsung-galaxy-s24-ultra",
  "google-pixel-9-pro-xl",
  "iphone-16-pro",
  "samsung-galaxy-z-fold-5",
  "ps5-disc",
  "xbox-series-x",
];

const heroDevices = [
  { slug: "iphone-16-pro-max", name: "iPhone 16 Pro Max", category: "phones", price: 820 },
  { slug: "samsung-galaxy-s24-ultra", name: "Galaxy S24 Ultra", category: "phones", price: 780 },
  { slug: "ps5-disc", name: "PS5 Disc Edition", category: "consoles", price: 480 },
  { slug: "apple-watch-ultra-2", name: "Apple Watch Ultra 2", category: "watches", price: 420 },
];

const categories = [
  { key: "phones", label: "Phones", icon: <Smartphone className="w-5 h-5" />, img: "/device_img/mobile.png" },
  { key: "tablets", label: "Tablets", icon: <Tablet className="w-5 h-5" />, img: "/device_img/table.png" },
  { key: "watches", label: "Watches", icon: <Watch className="w-5 h-5" />, img: "/device_img/watch.png" },
  { key: "laptops", label: "Laptops", icon: <Laptop className="w-5 h-5" />, img: "/device_img/lap.png" },
  { key: "consoles", label: "Consoles", icon: <Gamepad2 className="w-5 h-5" />, img: "/device_img/console.png" },
];

export default function HomePage() {
  const popular = devices.filter((d) => popularDeviceSlugs.includes(d.slug));
  // const featuredDevice = heroDevices[0]; 

  return (
    <>
      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#FCFAF8] font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left — Copy */}
            <div className="text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tighter text-[#1A1A1A]"
              >
                Turn Old Tech
                <br />
                Into{" "}
                <span className="relative inline-block text-[#8B5E3C]">
                  Instant Cash
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-6 text-lg sm:text-xl text-[#6B6B6B] max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium tracking-tight"
              >
                Top prices for phones, tablets, laptops, smartwatches & gaming consoles.
                <span className="text-[#8B5E3C] font-bold block mt-2">
                  Free postage. Same-day quotes.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-10 max-w-lg mx-auto lg:mx-0 relative z-20 shadow-[0_8px_30px_-6px_rgba(139,94,60,0.1)] rounded-full"
              >
                <SearchBar />
              </motion.div>

              {/* Trust Markers */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.75 }}
                className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm font-semibold text-[#8B5E3C]/80 uppercase tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#8B5E3C]" /> Free Postage
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#8B5E3C]" /> Same-Day Quotes
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#8B5E3C]" /> Paid Within 24 hrs
                </span>
              </motion.div>
            </div>

            {/* Right — Single Featured Mobile Device */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:flex justify-center items-center relative"
            >
              <div>
                <img src="/device_img/mobile.png" alt="mobile" className="drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BRAND LOGO MARQUEE
      ══════════════════════════════════════ */}
      <section className="py-10 bg-white border-y border-[#F4EDE4] overflow-hidden">
        <div className="flex animate-marquee opacity-70 hover:opacity-100 transition-opacity duration-300">
          {[...brands, ...brands].map((brand, i) => (
            <Link
              key={`${brand.slug}-${i}`}
              href={`/sell/${brand.slug}`}
              className="flex items-center gap-20 justify-center px-12 shrink-0 transition-all duration-300 grayscale hover:grayscale-0"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={100}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          POPULAR DEVICES
      ══════════════════════════════════════ */}
      <section className="py-20 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tighter">
                  Top Prices Today
                </h2>
                <p className="mt-3 text-[#6B6B6B] text-sm font-medium tracking-tight">
                  Sell these devices for the best price — instantly.
                </p>
              </div>
              <Link
                href="/sell"
                className="hidden sm:inline-flex items-center gap-2 text-xs font-bold text-[#8B5E3C] bg-[#8B5E3C]/10 hover:bg-[#8B5E3C]/20 px-5 py-2.5 rounded-full transition-colors tracking-wide uppercase"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
            {popular.map((device) => (
              <StaggerItem key={device.slug}>
                <ScaleOnHover>
                  <Link
                    href={`/sell/${device.brand}/${device.slug}`}
                    className="group block bg-white border border-[#F4EDE4] rounded-[24px] p-5 hover:border-[#8B5E3C]/30 hover:shadow-[0_8px_30px_-6px_rgba(139,94,60,0.08)] transition-all duration-300"
                  >
                    {/* Image Container */}
                    <div className="w-full h-48 relative mb-5 flex items-center justify-center p-2">
                      <DeviceImage
                        slug={device.slug}
                        name={device.name}
                        category={device.category}
                        size="fill"
                        className="object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
                      />
                    </div>

                    {/* Device Info */}
                    <h3 className="text-base font-bold text-[#1A1A1A] group-hover:text-[#8B5E3C] transition-colors line-clamp-1 mb-1 tracking-tight">
                      {device.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#A3A3A3] uppercase tracking-wider mb-5">
                      {device.brand} &bull; {device.category}
                    </p>

                    {/* Price & Action */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#F4EDE4]">
                      <span className="text-lg font-black text-[#8B5E3C]">
                        &pound;{getMaxPrice(device)}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#FCFAF8] flex items-center justify-center group-hover:bg-[#8B5E3C] transition-colors">
                        <ArrowRight className="w-4 h-4 text-[#8B5E3C] group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </Link>
                </ScaleOnHover>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Mobile Fallback Button */}
          <div className="text-center mt-10 sm:hidden">
            <Link
              href="/sell"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-[#8B5E3C] hover:bg-[#724D31] text-white font-bold rounded-xl transition-colors text-sm shadow-lg shadow-[#8B5E3C]/20"
            >
              View all devices <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CATEGORY TILES
      ══════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#8B5E3C]/10 text-[#8B5E3C] text-[11px] font-bold rounded-full mb-5 uppercase tracking-widest">
              <Package className="w-3.5 h-3.5" /> What We Buy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1A1A] tracking-tighter">
              We Buy <span className="text-[#8B5E3C]">All Tech</span>
            </h2>
            <p className="mt-5 text-[#6B6B6B] font-medium max-w-xl mx-auto text-lg leading-relaxed">
              From the latest iPhones to old gaming consoles — get the best price for every device.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-stretch">
            {categories.map((cat) => {
              const count = getDevicesByCategory(cat.key).length;
              return (
                <StaggerItem key={cat.key}>
                  <ScaleOnHover>
                    <Link
                      href={`/sell?cat=${cat.key}`}
                      className="group flex flex-col justify-between items-center rounded-3xl p-8 text-center h-full min-h-[220px] bg-[#FCFAF8] border border-transparent hover:border-[#8B5E3C]/20 hover:shadow-[0_8px_30px_-6px_rgba(139,94,60,0.08)] transition-all duration-300"
                    >
                      <div className="h-20 flex items-center justify-center mb-4">
                        <Image
                          src={cat.img}
                          alt={cat.label}
                          width={80}
                          height={80}
                          className="object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <h3 className="font-bold text-[#1A1A1A] group-hover:text-[#8B5E3C] transition-colors text-lg tracking-tight">
                        {cat.label}
                      </h3>
                      <p className="text-xs font-semibold text-[#A3A3A3] mt-2 uppercase tracking-wider">
                        {count} devices
                      </p>
                    </Link>
                  </ScaleOnHover>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ══════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════ */}
      <section className="py-24 bg-[#FCFAF8] relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-[#F4EDE4]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#8B5E3C]/10 text-[#8B5E3C] text-[11px] font-bold rounded-full mb-5 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Simple Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1A1A] tracking-tighter">
              Sell in <span className="text-[#8B5E3C]">4 Easy Steps</span>
            </h2>
          </AnimatedSection>

          {/* Premium monochrome/bronze palette for steps */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Search className="w-6 h-6" />, color: "bg-[#2B2B2B]", step: "01", title: "Get a Quote", desc: "Search for your device and receive an instant price based on model and condition." },
              { icon: <Phone className="w-6 h-6" />, color: "bg-[#5C5C5C]", step: "02", title: "Submit Details", desc: "Fill in your details. We’ll call to confirm everything and answer any questions." },
              { icon: <Package className="w-6 h-6" />, color: "bg-[#8B5E3C]", step: "03", title: "Post for Free", desc: "Use our freepost label to send your device safely. Fully tracked and insured." },
              { icon: <Banknote className="w-6 h-6" />, color: "bg-[#A67B5B]", step: "04", title: "Get Paid!", desc: "Payment goes straight to your bank within 24 hours of us verifying your device." },
            ].map((s) => (
              <StaggerItem key={s.step}>
                <div className="relative bg-white rounded-[24px] p-8 border border-[#F4EDE4] hover:border-[#8B5E3C]/30 transition-colors h-full group shadow-sm">
                  <span className="absolute top-6 right-6 text-6xl font-black text-[#F4EDE4] select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:text-[#E8DACB]">{s.step}</span>
                  <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-md`}>
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-black text-[#1A1A1A] mb-3 tracking-tight">{s.title}</h3>
                  <p className="text-sm font-medium text-[#6B6B6B] leading-relaxed">{s.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.3} className="text-center mt-12">
            <Link href="/how-it-works" className="inline-flex items-center gap-2 text-xs font-bold text-[#8B5E3C] hover:text-white transition-colors bg-[#8B5E3C]/10 hover:bg-[#8B5E3C] px-8 py-3.5 rounded-full uppercase tracking-wider">
              See the full process <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BROWSE BY BRAND
      ══════════════════════════════════════ */}
      <section className="py-24 bg-white text-[#1A1A1A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter mb-4">
              Browse by Brand
            </h2>
            <p className="text-[#6B6B6B] font-medium text-lg tracking-tight">We buy from every major manufacturer.</p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {brands.map((brand) => {
              const count = devices.filter((d) => d.brand === brand.slug).length;
              return (
                <StaggerItem key={brand.slug}>
                  <ScaleOnHover>
                    <Link
                      href={`/sell/${brand.slug}`}
                      className="group block border border-[#F4EDE4] hover:border-[#8B5E3C]/30 hover:bg-[#FCFAF8] rounded-[24px] p-6 text-center transition-all duration-300"
                    >
                      <div className="h-12 flex items-center justify-center mx-auto mb-4">
                        <Image
                          src={brand.logo}
                          alt={brand.name}
                          width={100}
                          height={40}
                          className="max-h-10 w-auto object-contain ransition-all duration-300"
                        />
                      </div>
                      <h3 className="font-bold text-sm text-[#1A1A1A] tracking-tight">
                        {brand.name}
                      </h3>
                      <p className="text-[11px] font-bold text-[#A3A3A3] mt-1 uppercase tracking-wider">{count} devices</p>
                    </Link>
                  </ScaleOnHover>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS
      ══════════════════════════════════════ */}
      <section className="relative py-16 bg-[#8B5E3C] overflow-hidden text-white">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            {[
              { value: "50,000+", label: "Devices Recycled" },
              { value: "£2M+", label: "Paid to Customers" },
              { value: "4.8 / 5", label: "Customer Rating" },
              { value: "24 hrs", label: "Avg. Payment Time" },
            ].map((stat, idx) => (
              <StaggerItem key={stat.label}>
                <div className={`p-4 ${idx % 2 === 0 ? "border-l border-white/10 md:border-none" : ""}`}>
                  <div className="text-4xl sm:text-5xl font-black mb-2 tracking-tighter drop-shadow-sm">{stat.value}</div>
                  <div className="text-[11px] font-bold text-white/70 uppercase tracking-[0.2em]">{stat.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHY CHOOSE US
      ══════════════════════════════════════ */}
      <section className="py-24 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#8B5E3C]/10 text-[#8B5E3C] text-[11px] font-bold rounded-full mb-5 uppercase tracking-widest">
              <Shield className="w-3.5 h-3.5" /> Why Cash4AnyPhone
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1A1A] tracking-tighter">
              The Smarter Way to Sell
            </h2>
          </AnimatedSection>

          {/* Premium muted color palette for trust cards */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Banknote className="w-5 h-5" />,
                color: "bg-[#8B5E3C]", 
                title: "Best Prices Guaranteed",
                desc: "Competitive, transparent pricing based on real market values. No hidden fees, ever."
              },
              {
                icon: <Shield className="w-5 h-5" />,
                color: "bg-[#2B2B2B]", 
                title: "Secure & Trusted",
                desc: "Your data is safe. We factory reset every device and handle your details with care."
              },
              {
                icon: <Phone className="w-5 h-5" />,
                color: "bg-[#A67B5B]", 
                title: "Personal Service",
                desc: "Real people, not bots. We call you directly to confirm and guide you through everything."
              },
              {
                icon: <Truck className="w-5 h-5" />,
                color: "bg-[#5C5C5C]", 
                title: "Free Postage",
                desc: "We provide a fully tracked freepost label. Send safely, at no cost to you."
              },
              {
                icon: <Zap className="w-5 h-5" />,
                color: "bg-[#7A5134]", 
                title: "Fast Payment",
                desc: "Payment hits your bank within 24 hours of us verifying your device."
              },
              {
                icon: <Heart className="w-5 h-5" />,
                color: "bg-[#4A4A4A]", 
                title: "Eco-Friendly",
                desc: "We responsibly recycle and refurbish devices, keeping e-waste out of landfills."
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="bg-white rounded-[24px] p-8 border border-[#F4EDE4] hover:border-[#8B5E3C]/30 hover:shadow-[0_8px_30px_-6px_rgba(139,94,60,0.06)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                  <div className={`w-12 h-12 ${item.color} rounded-[14px] flex items-center justify-center text-white mb-6 shadow-sm`}>
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-black text-[#1A1A1A] mb-2.5 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════ */}
      <section className="relative py-24 sm:py-32 bg-white overflow-hidden border-t border-[#F4EDE4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <AnimatedSection>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-[1.05]">
              Ready to Turn Your<br className="hidden sm:block" /> Old Tech Into Cash?
            </h2>
            <p className="mt-6 text-lg sm:text-xl text-[#6B6B6B] font-medium max-w-2xl mx-auto tracking-tight">
              Join thousands of happy customers. Get a quote in seconds — no obligation, no hassle.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sell"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto bg-[#8B5E3C] text-white font-extrabold rounded-full text-lg hover:bg-[#724D31] hover:scale-105 transition-all duration-300 shadow-[0_8px_30px_-6px_rgba(139,94,60,0.4)]"
              >
                Get Your Free Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto bg-white border-2 border-[#E8DACB] text-[#1A1A1A] font-bold rounded-full text-lg hover:bg-[#FCFAF8] hover:border-[#8B5E3C]/50 transition-all duration-300"
              >
                How It Works
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[13px] font-bold uppercase tracking-wider text-[#A3A3A3]">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8B5E3C]" /> Free postage
              </span>
              <Circle className="hidden sm:block w-1.5 h-1.5 fill-[#8B5E3C] opacity-30" />
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8B5E3C]" /> No obligation
              </span>
              <Circle className="hidden sm:block w-1.5 h-1.5 fill-[#8B5E3C] opacity-30" />
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8B5E3C]" /> Paid within 24 hrs
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}