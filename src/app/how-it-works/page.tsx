import Link from "next/link";
import {
  Search,
  ClipboardCheck,
  PhoneCall,
  Camera,
  CreditCard,
  Truck,
  ShieldCheck,
  Banknote,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="bg-[#FCFAF8] min-h-screen">
      {/* ══════════════════════════════════════
          HERO HEADER
      ══════════════════════════════════════ */}
      <section className="relative bg-[#1A1A1A] text-white py-16 lg:py-24 border-b border-[#8B5E3C]/20 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-[#8B5E3C]/15 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 rounded-full bg-[#8B5E3C]/10 blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tighter">
            How It <span className="text-[#8B5E3C]">Works</span>
          </h1>
          <p className="text-[#A3A3A3] text-lg sm:text-xl font-medium max-w-2xl mx-auto tracking-tight leading-relaxed">
            Selling your device with Cash4AnyPhone is simple, safe, and fast. Here&apos;s how the
            process works from start to finish.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STEPS TIMELINE
      ══════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="space-y-12 sm:space-y-16">
            {[
              {
                step: 1,
                icon: <Search className="w-6 h-6" />,
                title: "Find Your Device & Get a Quote",
                desc: "Search for your phone, tablet, smartwatch, or laptop using our search bar or browse by brand. Select your device model, storage capacity, and condition to receive an instant quote.",
                highlights: [
                  "Instant quotes for all major brands",
                  "Three condition levels: Excellent, Good, Faulty",
                  "No obligation - just see how much your device is worth",
                ],
              },
              {
                step: 2,
                icon: <ClipboardCheck className="w-6 h-6" />,
                title: "Submit Your Details",
                desc: "Once you're happy with the quote, fill in your contact details and submit your selling request. This includes your name, email, phone number, and postcode.",
                highlights: [
                  "Quick and easy form - takes less than a minute",
                  "Your details are kept secure and private",
                  "No bank details required at this stage",
                ],
              },
              {
                step: 3,
                icon: <PhoneCall className="w-6 h-6" />,
                title: "We Call You to Confirm",
                desc: "Our friendly team will call you to confirm your device details, answer any questions, and walk you through the next steps. This is where we verify the device specifics.",
                highlights: [
                  "Personal phone call from our team",
                  "Confirm device condition and any issues",
                  "We'll answer all your questions",
                ],
              },
              {
                step: 4,
                icon: <Camera className="w-6 h-6" />,
                title: "Share Photos of Your Device",
                desc: "We'll ask you to send a few photos of your device so we can verify its condition before you post it. This helps ensure an accurate quote and avoids surprises.",
                highlights: [
                  "Simple photo requirements - front, back, and screen",
                  "Send via email or WhatsApp",
                  "Helps us give you the most accurate price",
                ],
              },
              {
                step: 5,
                icon: <CreditCard className="w-6 h-6" />,
                title: "Provide Your Bank Details",
                desc: "Once everything is confirmed, we'll securely collect your bank details so we can pay you once we receive and verify your device.",
                highlights: [
                  "Bank details collected securely over the phone",
                  "We support all major UK banks",
                  "Payment sent directly to your account",
                ],
              },
              {
                step: 6,
                icon: <Truck className="w-6 h-6" />,
                title: "Post Your Device to Us",
                desc: "We'll provide you with our postal address. Simply package your device securely and send it to us. We recommend using a tracked delivery service for your peace of mind.",
                highlights: [
                  "Post to our secure UK address",
                  "We recommend tracked/signed delivery",
                  "Package securely with bubble wrap or padding",
                ],
              },
              {
                step: 7,
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "We Receive & Verify Your Device",
                desc: "Once we receive your device, our expert team will inspect it to verify the condition matches what was described. This usually takes less than 24 hours.",
                highlights: [
                  "Professional inspection by our team",
                  "Quick turnaround - usually same day",
                  "If condition differs, we'll contact you with an updated offer",
                ],
              },
              {
                step: 8,
                icon: <Banknote className="w-6 h-6" />,
                title: "Get Paid!",
                desc: "Once verified, we process payment directly to your bank account. Most payments arrive within 24 hours. It's that simple!",
                highlights: [
                  "Fast bank transfer - usually within 24 hours",
                  "Secure payment processing",
                  "Email confirmation sent with payment details",
                ],
              },
            ].map((item, index) => (
              <div key={item.step} className="group relative flex gap-6 sm:gap-8 bg-white border border-transparent hover:border-[#F4EDE4] hover:bg-[#FCFAF8] p-6 sm:p-8 rounded-[32px] transition-all duration-300 hover:shadow-sm">
                
                {/* Connecting Line (hidden on last element) */}
                {index !== 7 && (
                  <div className="hidden sm:block absolute left-[4.5rem] top-28 bottom-[-4rem] w-px bg-[#F4EDE4] z-0" />
                )}

                <div className="shrink-0 relative z-10">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-sm border border-[#8B5E3C]/10">
                    {item.icon}
                  </div>
                </div>
                
                <div>
                  <div className="text-[11px] font-black text-[#A3A3A3] mb-2 uppercase tracking-[0.2em] group-hover:text-[#8B5E3C] transition-colors">
                    Step {item.step}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1A1A1A] mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#6B6B6B] font-medium leading-relaxed mb-6">
                    {item.desc}
                  </p>
                  <ul className="space-y-2.5">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm font-medium text-[#6B6B6B]">
                        <CheckCircle className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ SECTION
      ══════════════════════════════════════ */}
      <section className="py-24 bg-[#FCFAF8] border-y border-[#F4EDE4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tighter">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid gap-4">
            {[
              {
                q: "How long does the whole process take?",
                a: "From submitting your request to receiving payment, the typical turnaround is 3-5 business days, depending on how quickly you post your device.",
              },
              {
                q: "Do you accept network-locked phones?",
                a: "Yes! We accept phones locked to any UK network at full value - no penalty.",
              },
              {
                q: "What if my device is in worse condition than I described?",
                a: "If our inspection reveals a different condition, we'll contact you with an updated offer. If you don't accept the new price, we'll return your device free of charge.",
              },
              {
                q: "Is my personal data safe?",
                a: "Absolutely. We recommend performing a factory reset before sending your device. Our team also wipes all data from every device we receive as part of our standard process.",
              },
              {
                q: "Do you accept devices with cracked screens?",
                a: "Yes! Devices with cracked screens fall under our 'Faulty' condition category and we'll still pay you for them.",
              },
              {
                q: "How do I get paid?",
                a: "We pay directly to your UK bank account via bank transfer. Most payments arrive within 24 hours of verification.",
              },
            ].map((faq) => (
              <div key={faq.q} className="bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-8 hover:border-[#8B5E3C]/30 hover:shadow-[0_8px_30px_-6px_rgba(139,94,60,0.06)] transition-all duration-300">
                <h3 className="font-bold text-lg text-[#1A1A1A] mb-3 tracking-tight">{faq.q}</h3>
                <p className="text-[#6B6B6B] font-medium leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CALL TO ACTION
      ══════════════════════════════════════ */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl font-black text-[#1A1A1A] mb-6 tracking-tighter">
            Ready to get started?
          </h2>
          <p className="text-lg text-[#6B6B6B] font-medium mb-10 max-w-xl mx-auto tracking-tight">
            Find your device and get an instant, no-obligation quote in seconds.
          </p>
          <Link
            href="/sell"
            className="group inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#8B5E3C] text-white font-extrabold rounded-full text-lg hover:bg-[#724D31] hover:scale-105 transition-all duration-300 shadow-[0_8px_30px_-6px_rgba(139,94,60,0.4)]"
          >
            Sell My Device 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}