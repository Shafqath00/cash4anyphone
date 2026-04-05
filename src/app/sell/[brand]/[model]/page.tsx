"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ArrowRight,
  Phone,
  User,
  Mail,
  MapPin,
  MessageSquare,
  Lock,
  Package,
  Banknote,
  Star
} from "lucide-react";
import { getDeviceBySlug, getBrandBySlug } from "@/data/products";
import { notFound } from "next/navigation";
import DeviceImage from "@/components/DeviceImage";

type Condition = "excellent" | "good" | "faulty";

const conditionInfo: Record<Condition, { icon: React.ReactNode; color: string; bgColor: string; label: string; description: string }> = {
  excellent: {
    icon: <CheckCircle className="w-5 h-5" />,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50/50 border-emerald-500 shadow-sm",
    label: "Excellent",
    description: "Fully functional with minimal cosmetic wear. No cracks, dents, or screen damage. Battery in good health.",
  },
  good: {
    icon: <AlertTriangle className="w-5 h-5" />,
    color: "text-amber-600",
    bgColor: "bg-amber-50/50 border-amber-500 shadow-sm",
    label: "Good",
    description: "Fully functional but with visible signs of use. May have scratches, minor dents, or reduced battery life.",
  },
  faulty: {
    icon: <XCircle className="w-5 h-5" />,
    color: "text-rose-600",
    bgColor: "bg-rose-50/50 border-rose-500 shadow-sm",
    label: "Faulty",
    description: "Has significant issues: cracked screen, water damage, won't turn on, broken buttons, or other major faults.",
  },
};

export default function DeviceDetailPage() {
  const params = useParams();
  const modelSlug = params.model as string;
  const brandSlug = params.brand as string;

  const device = getDeviceBySlug(modelSlug);
  const brand = getBrandBySlug(brandSlug);

  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedCondition, setSelectedCondition] = useState<Condition | null>(null);
  const [step, setStep] = useState<"select" | "form" | "success">("select");

  // Form state
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    postcode: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  if (!device || !brand) {
    notFound();
  }

  const variant = device.variants[selectedVariant];
  const price = selectedCondition ? variant.prices[selectedCondition] : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          device: device!.name,
          variant: variant.storage,
          condition: selectedCondition,
          quotedPrice: price,
          ...form,
        }),
      });

      if (res.ok) {
        setStep("success");
      }
    } catch {
      // Silently handle - in production you'd show an error
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#FCFAF8] min-h-screen pb-24">
      {/* ══════════════════════════════════════
          HERO HEADER
      ══════════════════════════════════════ */}
      <section className="relative bg-[#1A1A1A] text-white py-12 lg:py-16 border-b border-[#8B5E3C]/20 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-[#8B5E3C]/15 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A3A3A3] mb-6">
            <Link href="/sell" className="hover:text-white transition-colors">
              Sell My Device
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href={`/sell/${brand.slug}`} className="hover:text-white transition-colors">
              {brand.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#8B5E3C]">{device.name}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter">
            Sell Your <span className="text-[#8B5E3C]">{device.name}</span>
          </h1>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════ */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {step === "success" ? (
          /* Success state */
          <div className="max-w-xl mx-auto text-center py-16 bg-white border border-[#F4EDE4] rounded-[32px] p-8 sm:p-12 shadow-sm">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-black text-[#1A1A1A] mb-3 tracking-tight">Request Submitted!</h2>
            <p className="text-[#6B6B6B] mb-2 font-medium">
              Thank you for choosing Cash4AnyPhone. We&apos;ve received your request to sell your{" "}
              <strong className="text-[#1A1A1A]">{device.name} ({variant.storage})</strong>.
            </p>
            <p className="text-[#A3A3A3] mb-10 text-sm">
              Our team will call you shortly to confirm the details and guide you through the next steps.
            </p>

            <div className="bg-[#FCFAF8] border border-[#F4EDE4] rounded-2xl p-6 mb-10 text-left">
              <h3 className="font-bold text-[#1A1A1A] text-sm uppercase tracking-wider mb-4">Your Quote Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6B6B6B] font-medium">Device</span>
                  <span className="font-bold text-[#1A1A1A]">{device.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6B6B] font-medium">Storage</span>
                  <span className="font-bold text-[#1A1A1A]">{variant.storage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6B6B] font-medium">Condition</span>
                  <span className="font-bold text-[#1A1A1A] capitalize">{selectedCondition}</span>
                </div>
                <div className="flex justify-between border-t border-[#F4EDE4] pt-3 mt-3">
                  <span className="text-[#6B6B6B] font-medium pt-1">Quoted Price</span>
                  <span className="text-2xl font-black text-[#8B5E3C]">&pound;{price}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/sell"
                className="px-8 py-4 bg-[#8B5E3C] text-white font-bold rounded-full hover:bg-[#724D31] transition-colors shadow-md shadow-[#8B5E3C]/20"
              >
                Sell Another Device
              </Link>
              <Link
                href="/"
                className="px-8 py-4 bg-white text-[#1A1A1A] font-bold rounded-full border-2 border-[#F4EDE4] hover:bg-[#FCFAF8] hover:border-[#8B5E3C]/30 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            
            {/* Left: Device info & selection */}
            <div className="lg:col-span-3 space-y-6 lg:space-y-8">
              
              {/* Device Card */}
              <div className="bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 relative shrink-0 bg-[#FCFAF8] border border-[#F4EDE4] rounded-2xl p-4 flex items-center justify-center">
                    <DeviceImage slug={device.slug} name={device.name} category={device.category} size="fill" className="object-contain drop-shadow-md" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] tracking-tight">{device.name}</h2>
                    <p className="text-[11px] font-bold text-[#A3A3A3] uppercase tracking-widest mt-2">
                      {brand.name} &bull; {device.category}
                    </p>
                  </div>
                </div>
              </div>

              {/* Storage Variant Selector */}
              <div className="bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-black text-[#1A1A1A] mb-5 tracking-tight">Select Storage / Variant</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {device.variants.map((v, i) => (
                    <button
                      key={v.storage}
                      onClick={() => setSelectedVariant(i)}
                      className={`px-4 py-3.5 rounded-xl border-2 text-sm font-bold transition-all duration-300 ${
                        selectedVariant === i
                          ? "border-[#8B5E3C] bg-[#8B5E3C]/5 text-[#8B5E3C] shadow-sm"
                          : "border-[#F4EDE4] bg-white text-[#6B6B6B] hover:border-[#8B5E3C]/30 hover:bg-[#FCFAF8]"
                      }`}
                    >
                      {v.storage}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition Selector */}
              <div className="bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-black text-[#1A1A1A] mb-5 tracking-tight">What condition is your device in?</h3>
                <div className="space-y-4">
                  {(Object.keys(conditionInfo) as Condition[]).map((cond) => {
                    const info = conditionInfo[cond];
                    const condPrice = variant.prices[cond];
                    return (
                      <button
                        key={cond}
                        onClick={() => setSelectedCondition(cond)}
                        className={`w-full text-left p-5 sm:p-6 rounded-[20px] border-2 transition-all duration-300 group ${
                          selectedCondition === cond
                            ? info.bgColor
                            : "border-[#F4EDE4] bg-white hover:border-[#8B5E3C]/30 hover:bg-[#FCFAF8]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className={`mt-0.5 p-2 rounded-xl bg-white shadow-sm border border-[#F4EDE4] ${selectedCondition === cond ? info.color : "text-[#A3A3A3] group-hover:text-[#8B5E3C]"} transition-colors`}>
                              {info.icon}
                            </div>
                            <div>
                              <p className={`font-bold text-base ${selectedCondition === cond ? "text-[#1A1A1A]" : "text-[#1A1A1A]"} tracking-tight`}>
                                {info.label}
                              </p>
                              <p className={`text-sm mt-1.5 leading-relaxed font-medium ${selectedCondition === cond ? "text-[#6B6B6B]" : "text-[#A3A3A3]"}`}>
                                {info.description}
                              </p>
                            </div>
                          </div>
                          <span className={`text-xl font-black whitespace-nowrap mt-1 ${selectedCondition === cond ? "text-[#8B5E3C]" : "text-[#1A1A1A]"}`}>
                            &pound;{condPrice}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lead Form */}
              {selectedCondition && step === "select" && (
                <div className="bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4">
                  <h3 className="text-xl font-black text-[#1A1A1A] mb-1 tracking-tight">Your Details</h3>
                  <p className="text-sm text-[#A3A3A3] font-medium mb-8">
                    Fill in your details and we&apos;ll call you to confirm the sale.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A3A3A3]" />
                          <input
                            type="text"
                            required
                            placeholder="John Smith"
                            value={form.fullName}
                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A3A3A3]" />
                          <input
                            type="email"
                            required
                            placeholder="john@example.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A3A3A3]" />
                          <input
                            type="tel"
                            required
                            placeholder="07700 900000"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                          Postcode *
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A3A3A3]" />
                          <input
                            type="text"
                            required
                            placeholder="SW1A 1AA"
                            value={form.postcode}
                            onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                        Additional Notes (optional)
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-[#A3A3A3]" />
                        <textarea
                          rows={3}
                          placeholder="Any details about your device's condition, accessories included, etc."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all resize-none"
                        />
                      </div>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 px-8 py-4 mt-2 bg-[#8B5E3C] text-white font-bold rounded-full hover:bg-[#724D31] transition-all shadow-md shadow-[#8B5E3C]/20 disabled:opacity-60 hover:scale-[1.02]"
                    >
                      {submitting ? "Submitting..." : "Submit My Request"}
                      {!submitting && <ArrowRight className="w-5 h-5" />}
                    </button>
                    
                    <p className="text-[11px] font-bold text-[#A3A3A3] uppercase tracking-wider text-center mt-4">
                      By submitting, you agree to our terms. We&apos;ll call you to confirm details.
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* Right: Price summary sidebar */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-black text-[#1A1A1A] mb-6 tracking-tight">Your Quote</h3>
                
                <div className="space-y-4 text-sm font-medium">
                  <div className="flex justify-between items-center">
                    <span className="text-[#A3A3A3]">Device</span>
                    <span className="font-bold text-[#1A1A1A] text-right">{device.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#A3A3A3]">Storage</span>
                    <span className="font-bold text-[#1A1A1A]">{variant.storage}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#A3A3A3]">Condition</span>
                    <span className={`font-bold capitalize ${selectedCondition ? "text-[#1A1A1A]" : "text-[#A3A3A3] italic"}`}>
                      {selectedCondition || "Select condition"}
                    </span>
                  </div>
                  <div className="border-t border-[#F4EDE4] pt-5 mt-5">
                    <div className="flex justify-between items-end">
                      <span className="text-[#1A1A1A] font-bold pb-1">Your Price</span>
                      {price ? (
                        <span className="text-4xl font-black text-[#8B5E3C] tracking-tighter">&pound;{price}</span>
                      ) : (
                        <span className="text-sm font-bold text-[#A3A3A3] pb-1">Pending</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* What happens next */}
                <div className="mt-8 pt-8 border-t border-[#F4EDE4]">
                  <h4 className="text-[11px] font-bold text-[#A3A3A3] uppercase tracking-widest mb-4">What happens next?</h4>
                  <ol className="space-y-4">
                    {[
                      "Submit your details securely",
                      "We call you to confirm device state",
                      "You post the device to us (freepost)",
                      "We verify & pay you within 24 hours",
                    ].map((step, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-medium text-[#6B6B6B]">
                        <span className="w-6 h-6 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-full flex items-center justify-center shrink-0 text-xs font-black">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Trust badges */}
                <div className="mt-8 pt-6 border-t border-[#F4EDE4] grid grid-cols-2 gap-4">
                  {[
                    { icon: <Lock className="w-4 h-4 text-[#8B5E3C]" />, text: "Secure & Safe" },
                    { icon: <Package className="w-4 h-4 text-[#8B5E3C]" />, text: "Free Postage" },
                    { icon: <Banknote className="w-4 h-4 text-[#8B5E3C]" />, text: "Fast Payment" },
                    { icon: <Star className="w-4 h-4 text-[#8B5E3C] fill-[#8B5E3C]" />, text: "4.8/5 Rating" },
                  ].map((badge) => (
                    <div
                      key={badge.text}
                      className="flex items-center gap-2 text-xs font-bold text-[#6B6B6B]"
                    >
                      <span className="flex items-center justify-center">{badge.icon}</span>
                      {badge.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}