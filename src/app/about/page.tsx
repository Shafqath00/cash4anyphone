import Link from "next/link";
import { ArrowRight, Recycle, Users, Award, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-secondary to-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">About Cash4AnyPhone</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            We&apos;re on a mission to make device recycling easy, fair, and environmentally responsible.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-secondary mb-4">Our Story</h2>
            <p className="text-muted leading-relaxed mb-4">
              Cash4AnyPhone was born from a simple idea: everyone deserves a fair price for their
              old devices, and the process of selling them shouldn&apos;t be complicated.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Based in the United Kingdom, we&apos;ve built a service that puts customers first.
              Unlike automated services that feel impersonal, we believe in speaking directly with
              our customers to ensure a smooth, transparent experience from start to finish.
            </p>
            <p className="text-muted leading-relaxed">
              Whether you have the latest flagship phone or an older model gathering dust in a
              drawer, we&apos;ll give you a competitive price and make the selling process as
              painless as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-secondary text-center mb-10">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Award className="w-7 h-7" />,
                title: "Fair Pricing",
                desc: "We offer competitive, transparent prices based on real market values. No hidden fees, no surprises.",
              },
              {
                icon: <Users className="w-7 h-7" />,
                title: "Personal Service",
                desc: "Every customer gets a personal call from our team. We're real people, not bots.",
              },
              {
                icon: <Recycle className="w-7 h-7" />,
                title: "Eco-Friendly",
                desc: "We responsibly recycle and refurbish devices, keeping electronics out of landfills.",
              },
              {
                icon: <Heart className="w-7 h-7" />,
                title: "Trust & Transparency",
                desc: "Clear communication at every step. If conditions change, you always have the final say.",
              },
            ].map((value) => (
              <div key={value.title} className="bg-white border border-border rounded-2xl p-6 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 text-primary rounded-2xl mb-4">
                  {value.icon}
                </div>
                <h3 className="font-semibold text-secondary mb-2">{value.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: "50,000+", label: "Devices Recycled" },
              { value: "\u00a32M+", label: "Paid Out" },
              { value: "4.8/5", label: "Customer Rating" },
              { value: "UK Based", label: "100% British" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-extrabold">{stat.value}</div>
                <div className="text-sm text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-secondary mb-4">
            Ready to sell your device?
          </h2>
          <p className="text-muted mb-8">
            Join thousands of happy customers who&apos;ve turned their old devices into cash.
          </p>
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-xl text-lg hover:bg-primary-dark transition-colors"
          >
            Get a Quote Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
